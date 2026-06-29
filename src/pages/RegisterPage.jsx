import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import authApi from '../api/authApi';
import { useAuth } from '../contexts/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    dateOfBirth: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Họ tên không được rỗng';
    
    if (!form.email.trim()) {
      errs.email = 'Email không được rỗng';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email.trim())) {
      errs.email = 'Email không đúng định dạng';
    }
    
    if (!form.password || form.password.length < 6) errs.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await authApi.register({
        ...form,
        dateOfBirth: form.dateOfBirth || null,
      });
      const { token, ...userData } = res.data.data;
      login(token, userData);
      toast.success('Đăng ký thành công!');
      navigate('/courses');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm((current) => ({ ...current, [field]: e.target.value }));

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="card w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-3">
            <span className="text-white font-bold text-xl">TN</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Đăng ký tài khoản</h1>
          <p className="text-gray-500 text-sm mt-1">Đăng ký tài khoản học viên miễn phí</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Họ và tên</label>
            <input className="input-field" placeholder="Nhập họ và tên" value={form.fullName} onChange={set('fullName')} />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input-field" placeholder="email@example.com" value={form.email} onChange={set('email')} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="label">Mật khẩu</label>
            <input type="password" className="input-field" placeholder="Ít nhất 6 ký tự" value={form.password} onChange={set('password')} />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
          <div>
            <label className="label">Số điện thoại</label>
            <input className="input-field" placeholder="0912345678" value={form.phone} onChange={set('phone')} />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="label">Ngày sinh</label>
            <input type="date" className="input-field" value={form.dateOfBirth} onChange={set('dateOfBirth')} />
            {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
          </div>
          <p className="text-xs text-gray-500">Tài khoản mới sẽ được đăng ký với vai trò <strong>Học viên</strong>.</p>
          <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 disabled:opacity-60">
            {loading ? 'Đang đăng ký...' : 'Đăng ký'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Đã có tài khoản?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}
