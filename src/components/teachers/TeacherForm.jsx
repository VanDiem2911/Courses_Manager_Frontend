import { useState } from 'react';

export default function TeacherForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '',
    description: '',
    ...initialData,
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Họ tên không được rỗng';
    if (!form.email.trim()) errs.email = 'Email không được rỗng';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Email không đúng định dạng';
    if (!form.phone.trim()) errs.phone = 'Số điện thoại không được rỗng';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit(form);
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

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
