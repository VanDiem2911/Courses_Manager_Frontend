import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import teacherApi from '../../api/teacherApi';
import { COURSE_STATUS, COURSE_STATUS_LABEL } from '../../utils/constants';

export default function CourseForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    teacherId: '',
    schedule: '',
    location: '',
    images: [],
    startDate: '',
    endDate: '',
    tuitionFee: '',
    maxStudents: '',
    status: COURSE_STATUS.OPEN,
    ...initialData,
  });
  const [teachers, setTeachers] = useState([]);
  const [errors, setErrors] = useState({});
  const [uploadingIdx, setUploadingIdx] = useState(null);

  const FIXED_SCHEDULES = [
    'Thứ 2 - 4 - 6, 18:00 - 20:00',
    'Thứ 2 - 4 - 6, 19:30 - 21:30',
    'Thứ 3 - 5 - 7, 18:00 - 20:00',
    'Thứ 3 - 5 - 7, 19:30 - 21:30',
    'Thứ 7 - Chủ nhật, 08:00 - 10:00',
    'Thứ 7 - Chủ nhật, 09:30 - 11:30',
    'Thứ 7 - Chủ nhật, 14:00 - 16:00',
    'Thứ 7 - Chủ nhật, 18:00 - 20:00',
  ];

  const isInitialScheduleCustom = initialData?.schedule && !FIXED_SCHEDULES.includes(initialData.schedule);

  const [scheduleSelectValue, setScheduleSelectValue] = useState(() => {
    if (!initialData?.schedule) return '';
    return isInitialScheduleCustom ? 'other' : initialData.schedule;
  });

  const [customScheduleValue, setCustomScheduleValue] = useState(() => {
    return isInitialScheduleCustom ? initialData.schedule : '';
  });

  const handleScheduleSelectChange = (e) => {
    const value = e.target.value;
    setScheduleSelectValue(value);
    setErrors((errs) => ({ ...errs, schedule: undefined }));

    if (value === 'other') {
      setForm((f) => ({ ...f, schedule: customScheduleValue }));
    } else {
      setForm((f) => ({ ...f, schedule: value }));
    }
  };

  const handleCustomScheduleChange = (e) => {
    const value = e.target.value;
    setCustomScheduleValue(value);
    setForm((f) => ({ ...f, schedule: value }));
    setErrors((errs) => ({ ...errs, schedule: undefined }));
  };

  useEffect(() => {
    teacherApi.getAll().then((res) => setTeachers(res.data.data || []));
  }, []);

  // Khởi tạo có sẵn ít nhất một dòng trống nếu mảng ảnh rỗng
  useEffect(() => {
    if (!form.images || form.images.length === 0) {
      setForm((f) => ({ ...f, images: [''] }));
    }
  }, []);

  const handleImageUploadAtIdx = async (e, idx) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Vui lòng chỉ chọn tệp hình ảnh');
      return;
    }

    setUploadingIdx(idx);
    const formData = new FormData();
    formData.append('file', file);
    
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dxz4b8zsp';
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default';
    const folder = import.meta.env.VITE_CLOUDINARY_FOLDER || '';
    
    formData.append('upload_preset', uploadPreset);
    if (folder) {
      formData.append('folder', folder);
    }

    try {
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        formData
      );
      const url = res.data.secure_url;
      setForm((f) => {
        const updatedImages = [...(f.images || [])];
        updatedImages[idx] = url;
        return { ...f, images: updatedImages };
      });
      toast.success('Tải ảnh lên thành công!');
    } catch (err) {
      console.error(err);
      toast.error('Tải ảnh thất bại. Vui lòng thử lại.');
    } finally {
      setUploadingIdx(null);
    }
  };

  const handleAddImageLine = () => {
    setForm((f) => ({
      ...f,
      images: [...(f.images || []), ''],
    }));
  };

  const handleRemoveImageIdx = (idxToRemove) => {
    setForm((f) => {
      const filtered = (f.images || []).filter((_, idx) => idx !== idxToRemove);
      // Giữ lại ít nhất một dòng trống nếu danh sách bị xóa sạch
      return {
        ...f,
        images: filtered.length === 0 ? [''] : filtered,
      };
    });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Tên khóa học không được rỗng';
    if (form.tuitionFee === '' || isNaN(form.tuitionFee) || Number(form.tuitionFee) < 0)
      errs.tuitionFee = 'Học phí phải >= 0';
    if (!form.maxStudents || Number(form.maxStudents) < 1)
      errs.maxStudents = 'Số lượng phải > 0';
    if (!form.schedule) errs.schedule = 'Vui lòng chọn lịch học';
    
    if (!initialData?.id) {
      if (!form.startDate) {
        errs.startDate = 'Vui lòng chọn ngày bắt đầu';
      } else {
        const sDate = new Date(form.startDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (sDate <= today) {
          errs.startDate = 'Ngày bắt đầu phải sau ngày hiện tại';
        }
      }
    }

    if (form.startDate && form.endDate && form.startDate > form.endDate)
      errs.endDate = 'Ngày kết thúc phải sau ngày bắt đầu';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    onSubmit({
      ...form,
      // Lọc bỏ những dòng ảnh trống chưa upload trước khi gửi lên server
      images: (form.images || []).filter((url) => url && url.trim() !== ''),
      tuitionFee: Number(form.tuitionFee),
      maxStudents: Number(form.maxStudents),
    });
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pr-1">
      <div>
        <label className="label">Tên khóa học *</label>
        <input className="input-field" value={form.name} onChange={set('name')} placeholder="Tên khóa học" />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="label">Mô tả</label>
        <textarea className="input-field" rows={3} value={form.description} onChange={set('description')} placeholder="Mô tả khóa học" />
      </div>

      <div>
        <label className="label">Giảng viên</label>
        <select className="input-field" value={form.teacherId} onChange={set('teacherId')}>
          <option value="">-- Chọn giảng viên --</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>{t.fullName}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">Lịch học *</label>
        <select className="input-field" value={scheduleSelectValue} onChange={handleScheduleSelectChange}>
          <option value="">-- Chọn lịch học --</option>
          <option value="Thứ 2 - 4 - 6, 18:00 - 20:00">Thứ 2 - 4 - 6, 18:00 - 20:00</option>
          <option value="Thứ 2 - 4 - 6, 19:30 - 21:30">Thứ 2 - 4 - 6, 19:30 - 21:30</option>
          <option value="Thứ 3 - 5 - 7, 18:00 - 20:00">Thứ 3 - 5 - 7, 18:00 - 20:00</option>
          <option value="Thứ 3 - 5 - 7, 19:30 - 21:30">Thứ 3 - 5 - 7, 19:30 - 21:30</option>
          <option value="Thứ 7 - Chủ nhật, 08:00 - 10:00">Thứ 7 - Chủ nhật, 08:00 - 10:00</option>
          <option value="Thứ 7 - Chủ nhật, 09:30 - 11:30">Thứ 7 - Chủ nhật, 09:30 - 11:30</option>
          <option value="Thứ 7 - Chủ nhật, 14:00 - 16:00">Thứ 7 - Chủ nhật, 14:00 - 16:00</option>
          <option value="Thứ 7 - Chủ nhật, 18:00 - 20:00">Thứ 7 - Chủ nhật, 18:00 - 20:00</option>
          <option value="other">Khác (Tự chọn ngày & giờ)</option>
        </select>
        {errors.schedule && <p className="text-red-500 text-xs mt-1">{errors.schedule}</p>}
      </div>

      {scheduleSelectValue === 'other' && (
        <div className="mt-2 bg-gray-50 p-3 rounded-lg border border-dashed border-gray-300">
          <label className="label text-xs">Nhập ngày & khung giờ tự chọn *</label>
          <input
            className="input-field"
            value={customScheduleValue}
            onChange={handleCustomScheduleChange}
            placeholder="VD: Thứ 2 đến Thứ 6, 09:00 - 11:00"
          />
        </div>
      )}

      <div>
        <label className="label">Địa điểm học</label>
        <input
          className="input-field"
          value={form.location || ''}
          onChange={set('location')}
          placeholder="VD: 65 Nguyễn Bảo, Phường Vũng Tàu, Thành phố Hồ Chí Minh"
        />
      </div>

      {/* Quản lý Album hình ảnh động (Mỗi ảnh một dòng) */}
      <div className="space-y-2">
        <label className="label font-semibold block">Album hình ảnh khóa học</label>
        
        <div className="space-y-2">
          {form.images && form.images.map((url, idx) => (
            <div key={idx} className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[10px] font-bold text-gray-400 w-10 shrink-0">Ảnh #{idx + 1}</span>
              
              {url ? (
                // Dòng ảnh đã upload xong
                <div className="flex-1 flex items-center gap-2 min-w-0">
                  <img src={url} alt="Course Preview" className="w-10 h-10 object-cover rounded border bg-white shrink-0" />
                  <input
                    type="text"
                    className="input-field text-[11px] py-1.5 flex-1 bg-gray-100 cursor-text select-all"
                    value={url}
                    readOnly
                    title={url}
                  />
                </div>
              ) : (
                // Dòng trống chưa upload ảnh
                <div className="flex-1 flex items-center gap-2">
                  <label className={`btn-secondary text-[11px] py-1.5 px-3 cursor-pointer flex items-center gap-1.5 shrink-0 ${uploadingIdx === idx ? 'opacity-50 cursor-wait' : ''}`}>
                    <img src="/images/curriculum.png" alt="" className="h-3.5 w-3.5 object-contain" />
                    <span>{uploadingIdx === idx ? 'Đang tải lên...' : 'Chọn ảnh'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUploadAtIdx(e, idx)}
                      disabled={uploadingIdx !== null}
                    />
                  </label>
                  <span className="text-[11px] text-gray-400 italic">Chưa tải ảnh lên</span>
                </div>
              )}

              {/* Nút xóa dòng ảnh này */}
              <button
                type="button"
                onClick={() => handleRemoveImageIdx(idx)}
                className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1 transition-colors"
                title="Xóa dòng này"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Nút dấu cộng (+) để thêm dòng ảnh mới */}
        <div className="pt-1">
          <button
            type="button"
            onClick={handleAddImageLine}
            className="w-full btn-secondary text-xs py-2 px-3 flex items-center justify-center gap-1 border-dashed border-2 border-gray-300 hover:border-primary text-gray-600 hover:text-primary bg-white transition-all rounded-xl"
          >
            <span className="font-bold text-base leading-none">+</span>
            <span>Thêm dòng ảnh mới</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Ngày bắt đầu</label>
          <input type="date" className="input-field" value={form.startDate || ''} onChange={set('startDate')} />
          {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
        </div>
        <div>
          <label className="label">Ngày kết thúc</label>
          <input type="date" className="input-field" value={form.endDate || ''} onChange={set('endDate')} />
          {errors.endDate && <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">
            Học phí (VNĐ) *{' '}
            {initialData?.registeredCount > 0 && (
              <span className="text-[10px] text-red-500 font-normal block mt-0.5">
                (Đã có học viên đăng ký, không thể sửa học phí)
              </span>
            )}
          </label>
          <input
            type="number"
            min="0"
            className={`input-field ${initialData?.registeredCount > 0 ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : ''}`}
            value={form.tuitionFee}
            onChange={set('tuitionFee')}
            placeholder="0"
            disabled={initialData?.registeredCount > 0}
          />
          {errors.tuitionFee && <p className="text-red-500 text-xs mt-1">{errors.tuitionFee}</p>}
        </div>
        <div>
          <label className="label">Số lượng tối đa *</label>
          <input type="number" min="1" className="input-field" value={form.maxStudents} onChange={set('maxStudents')} placeholder="30" />
          {errors.maxStudents && <p className="text-red-500 text-xs mt-1">{errors.maxStudents}</p>}
        </div>
      </div>

      <div>
        <label className="label">Trạng thái</label>
        <select className="input-field" value={form.status} onChange={set('status')}>
          {Object.entries(COURSE_STATUS_LABEL).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">Hủy</button>
        <button type="submit" className="btn-primary">Lưu</button>
      </div>
    </form>
  );
}
