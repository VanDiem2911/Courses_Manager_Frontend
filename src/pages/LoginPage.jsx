import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import authApi from '../api/authApi';
import { useAuth } from '../contexts/AuthContext';
import { ROLES } from '../utils/constants';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from;

  const validate = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = 'Email không được rỗng';
    if (!form.password) errs.password = 'Mật khẩu không được rỗng';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await authApi.login(form);
      const { token, ...userData } = res.data.data;
      login(token, userData);
      toast.success('Đăng nhập thành công!');

      if (from) {
        navigate(from);
      } else if (userData.role === ROLES.ADMIN) {
        navigate('/admin');
      } else if (userData.role === ROLES.TEACHER) {
        navigate('/teacher/my-courses');
      } else {
        navigate('/courses');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Email hoặc mật khẩu không đúng');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleQuickLogin = (role) => {
    let email = '';
    const password = '123456';
    if (role === 'admin') email = 'admin@gmail.com';
    else if (role === 'teacher') email = 'teacher@gmail.com';
    else if (role === 'student') email = 'student@gmail.com';
    
    setForm({ email, password });
    setErrors({});
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="card w-full max-w-md">
        <div className="text-center mb-8">
          <div className="h-10 px-4 bg-primary rounded flex items-center justify-center mx-auto mb-3 w-fit">
            <span className="text-white font-extrabold text-sm tracking-wider">TN</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Đăng nhập</h1>
          <p className="text-gray-500 text-sm mt-1">Trung Tâm TN - Hệ thống quản lý khóa học</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="email@example.com"
              value={form.email}
              onChange={set('email')}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="label">Mật khẩu</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••"
              value={form.password}
              onChange={set('password')}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-2.5 mt-2 disabled:opacity-60"
          >
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-primary font-medium hover:underline">
            Đăng ký ngay
          </Link>
        </p>

        {/* Điền nhanh tài khoản test */}
        <div className="mt-6 border-t pt-4">
          <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">
            Điền nhanh tài khoản demo
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('student')}
              className="text-xs py-2 px-1 border border-gray-200 hover:border-primary hover:bg-red-50/20 text-gray-600 hover:text-primary rounded-xl font-bold transition-all hover:scale-105 active:scale-95 flex flex-col items-center justify-center gap-1 shadow-sm cursor-pointer"
            >
              <img src="/images/student.png" alt="" className="h-5 w-5 object-contain" />
              <span>Học viên</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('teacher')}
              className="text-xs py-2 px-1 border border-gray-200 hover:border-primary hover:bg-red-50/20 text-gray-600 hover:text-primary rounded-xl font-bold transition-all hover:scale-105 active:scale-95 flex flex-col items-center justify-center gap-1 shadow-sm cursor-pointer"
            >
              <img src="/images/lecture.png" alt="" className="h-5 w-5 object-contain" />
              <span>Giảng viên</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              className="text-xs py-2 px-1 border border-gray-200 hover:border-primary hover:bg-red-50/20 text-gray-600 hover:text-primary rounded-xl font-bold transition-all hover:scale-105 active:scale-95 flex flex-col items-center justify-center gap-1 shadow-sm cursor-pointer"
            >
              <img src="/images/administrator.png" alt="" className="h-5 w-5 object-contain" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
