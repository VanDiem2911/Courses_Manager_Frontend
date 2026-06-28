import { useState } from 'react';

export default function StudentForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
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
        <label className="label">Ngày sinh</label>
        <input type="date" className="input-field" value={form.dateOfBirth || ''} onChange={set('dateOfBirth')} />
      </div>
      <div>
        <label className="label">Địa chỉ</label>
        <input className="input-field" value={form.address || ''} onChange={set('address')} />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">Hủy</button>
        <button type="submit" className="btn-primary">Lưu</button>
      </div>
    </form>
  );
}
