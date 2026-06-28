import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function NewsForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    summary: '',
    content: '',
    imageUrl: '',
    author: '',
    ...initialData,
  });
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Tiêu đề không được rỗng';
    if (!form.summary.trim()) errs.summary = 'Tóm tắt ngắn không được rỗng';
    if (!form.content.trim()) errs.content = 'Nội dung bài viết không được rỗng';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
  };

  const set = (field) => (e) => {
    setForm((current) => ({ ...current, [field]: e.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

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
      setForm((current) => ({ ...current, imageUrl: res.data.secure_url }));
      toast.success('Tải ảnh tin tức lên Cloudinary thành công!');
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
        <label className="label">Tiêu đề tin tức *</label>
        <input
          className="input-field"
          value={form.title}
          onChange={set('title')}
          placeholder="Nhập tiêu đề tin tức"
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="label">Ảnh tin tức</label>
        <input
          className="input-field"
          value={form.imageUrl || ''}
          onChange={set('imageUrl')}
          placeholder="Dán URL ảnh hoặc tải ảnh lên Cloudinary"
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
            alt="Ảnh tin tức"
            className="mt-3 h-40 w-full rounded-lg object-cover border"
          />
        )}
      </div>

      <div>
        <label className="label">Tóm tắt ngắn *</label>
        <textarea
          className="input-field"
          rows={3}
          value={form.summary}
          onChange={set('summary')}
          placeholder="Mô tả ngắn hiển thị ở trang tin tức"
        />
        {errors.summary && <p className="text-red-500 text-xs mt-1">{errors.summary}</p>}
      </div>

      <div>
        <label className="label">Nội dung chi tiết *</label>
        <textarea
          className="input-field"
          rows={8}
          value={form.content}
          onChange={set('content')}
          placeholder="Viết nội dung bài viết chi tiết tại đây..."
        />
        {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
      </div>

      <div>
        <label className="label">Tác giả (để trống sẽ hiển thị 'Ban quản trị')</label>
        <input
          className="input-field"
          value={form.author}
          onChange={set('author')}
          placeholder="Nhập tên tác giả hoặc bộ phận tuyển sinh"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">Hủy</button>
        <button type="submit" className="btn-primary">Lưu bài viết</button>
      </div>
    </form>
  );
}
