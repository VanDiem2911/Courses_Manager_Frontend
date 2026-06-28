import { useState } from 'react';

export default function NewsForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    summary: '',
    content: '',
    author: '',
    ...initialData,
  });
  const [errors, setErrors] = useState({});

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
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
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
