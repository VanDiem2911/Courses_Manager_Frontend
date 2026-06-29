import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

export default function RegistrationForm({ course, onSubmit, onCancel }) {
  const { user } = useAuth();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
  });
  const [errors, setErrors] = useState({});
  const [prefilled, setPrefilled] = useState(false);

  // Tự động điền dữ liệu từ tài khoản người dùng khi mở form
  useEffect(() => {
    if (!user) return;

    // Điền sẵn từ thông tin user (tên, email, SĐT, ngày sinh)
    const base = {
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
      dateOfBirth: user.dateOfBirth || '',
    };
    setForm(base);
    setPrefilled(true);
  }, [user]);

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

    if (form.dateOfBirth) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(form.dateOfBirth)) {
        errs.dateOfBirth = 'Ngày sinh không đúng định dạng (YYYY-MM-DD)';
      } else {
        const dob = new Date(form.dateOfBirth);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (dob > today) {
          errs.dateOfBirth = 'Ngày sinh không thể ở tương lai';
        }
      }
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit({ ...form, courseId: course.id });
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-primary-light rounded-lg p-3 mb-2">
        <p className="text-sm text-primary font-medium flex items-center gap-2">
          <img src="/images/curriculum.png" alt="" className="h-4 w-4 object-contain" />
          {course.name}
        </p>
      </div>

      {prefilled && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-xs text-green-700">
          <img src="/images/student.png" alt="" className="h-4 w-4 object-contain" />
          <span>Đã tự động điền thông tin từ tài khoản của bạn.</span>
        </div>
      )}

      <div>
        <label className="label">Họ và tên *</label>
        <input
          className="input-field"
          value={form.fullName}
          onChange={set('fullName')}
          placeholder="Nhập họ và tên"
        />
        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
      </div>

      <div>
        <label className="label">Email *</label>
        <input
          type="email"
          className={`input-field ${user ? 'bg-gray-50' : ''}`}
          value={form.email}
          onChange={set('email')}
          placeholder="Nhập email"
          readOnly={!!user}
          title={user ? 'Email lấy từ tài khoản của bạn' : ''}
        />
        {user && <p className="text-xs text-gray-400 mt-1">Email từ tài khoản, không thể thay đổi</p>}
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="label">Số điện thoại *</label>
        <input
          className="input-field"
          value={form.phone}
          onChange={set('phone')}
          placeholder="Nhập số điện thoại"
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      <div>
        <label className="label">Ngày sinh</label>
        <input
          type="date"
          className="input-field"
          value={form.dateOfBirth}
          onChange={set('dateOfBirth')}
        />
        {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">Hủy</button>
        <button type="submit" className="btn-primary">Đăng ký</button>
      </div>
    </form>
  );
}
