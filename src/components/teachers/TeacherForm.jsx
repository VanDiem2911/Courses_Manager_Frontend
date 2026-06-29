import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function TeacherForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    imageUrl: '',
    specialization: '',
    experience: '',
    description: '',
    ...initialData,
  });
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Họ tên không được rỗng';
    
    if (!form.email.trim()) {
      errs.email = 'Email không được rỗng';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email.trim())) {
      errs.email = 'Email không đúng định dạng';
    }
    
    if (!form.phone.trim()) {
      errs.phone = 'Số điện thoại không được rỗng';
    } else if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(form.phone.trim())) {
      errs.phone = 'Số điện thoại không đúng định dạng (10 số, bắt đầu bằng 03, 05, 07, 08, 09)';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit(form);
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Vui lòng chỉ chọn tệp hình ảnh');
      return;
    }

    setUploading(true);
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
      setForm((f) => ({ ...f, imageUrl: res.data.secure_url }));
      toast.success('Tải ảnh giảng viên lên thành công!');
    } catch (err) {
      console.error(err);
      toast.error('Tải ảnh thất bại. Vui lòng thử lại.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Họ và tên *</label>
        <input className="input-field" value={form.fullName} onChange={set('fullName')} />
        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
      </div>
      <div>
        <label className="label">Email *</label>
        <input type="email" className="input-field" value={form.email} onChange={set('email')} />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>
      <div>
        <label className="label">Số điện thoại *</label>
        <input className="input-field" value={form.phone} onChange={set('phone')} />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>
      <div>
        <label className="label">Ảnh giảng viên</label>
        <input
          className="input-field"
          value={form.imageUrl || ''}
          onChange={set('imageUrl')}
          placeholder="Dán URL ảnh giảng viên"
        />
        <label className={`mt-2 inline-flex btn-secondary text-sm ${uploading ? 'opacity-60 cursor-wait' : 'cursor-pointer'}`}>
          {uploading ? 'Đang tải ảnh...' : 'Chọn ảnh tải lên Cloudinary'}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
            disabled={uploading}
          />
        </label>
        {form.imageUrl && (
          <img
            src={form.imageUrl}
            alt="Ảnh giảng viên"
            className="mt-3 h-24 w-24 rounded-full object-cover border"
          />
        )}
      </div>
      <div>
        <label className="label">Chuyên môn</label>
        <input className="input-field" value={form.specialization || ''} onChange={set('specialization')} />
      </div>
      <div>
        <label className="label">Kinh nghiệm</label>
        <input className="input-field" value={form.experience || ''} onChange={set('experience')} placeholder="VD: 5 năm" />
      </div>
      <div>
        <label className="label">Mô tả</label>
        <textarea className="input-field" rows={3} value={form.description || ''} onChange={set('description')} />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">Hủy</button>
        <button type="submit" className="btn-primary">Lưu</button>
      </div>
    </form>
  );
}
