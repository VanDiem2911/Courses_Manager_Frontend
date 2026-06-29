import { useState } from 'react';
import { ROLES } from '../../utils/constants';

export default function UserForm({ initialData, onSubmit, onCancel, isEdit }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    role: ROLES.STUDENT,
    enabled: true,
    ...initialData,
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Họ tên không được rỗng';
    
    if (!form.email.trim()) {
      errs.email = 'Email không được rỗng';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email.trim())) {
      errs.email = 'Email không đúng định dạng';
    }
    
    if (!isEdit && (!form.password || form.password.length < 6))
      errs.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    if (isEdit && form.password && form.password.length < 6)
      errs.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    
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
    const payload = { ...form };
    if (isEdit && !payload.password) delete payload.password;
    onSubmit(payload);
  };

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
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
        <label className="label">{isEdit ? 'Mật khẩu mới (để trống nếu không đổi)' : 'Mật khẩu *'}</label>
        <input type="password" className="input-field" value={form.password || ''} onChange={set('password')} />
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
      </div>
      <div>
        <label className="label">Số điện thoại *</label>
        <input className="input-field" value={form.phone} onChange={set('phone')} />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>
      <div>
        <label className="label">Role</label>
        <select
          className="input-field"
          value={form.role}
          onChange={set('role')}
          disabled={isEdit && initialData?.role === ROLES.ADMIN}
        >
          {Object.values(ROLES).map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="enabled"
          checked={form.enabled}
          onChange={set('enabled')}
          className="w-4 h-4 accent-primary"
        />
        <label htmlFor="enabled" className="text-sm text-gray-700">Kích hoạt tài khoản</label>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">Hủy</button>
        <button type="submit" className="btn-primary">Lưu</button>
      </div>
    </form>
  );
}
