import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import authApi from '../api/authApi';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();

  // Form 1: Thông tin cá nhân
  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth || '',
  });

  // Form 2: Đổi mật khẩu
  const [passwordForm, setPasswordForm] = useState({
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  // Sync state when user context is loaded/updated
  useEffect(() => {
    if (user) {
      setProfileForm({
        fullName: user.fullName || '',
        phone: user.phone || '',
        dateOfBirth: user.dateOfBirth || '',
      });
    }
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!profileForm.fullName.trim()) errs.fullName = 'Họ tên không được rỗng';
    
    if (!profileForm.phone.trim()) {
      errs.phone = 'Số điện thoại không được rỗng';
    } else if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(profileForm.phone.trim())) {
      errs.phone = 'Số điện thoại không đúng định dạng (10 số, bắt đầu bằng 03, 05, 07, 08, 09)';
    }

    if (profileForm.dateOfBirth) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(profileForm.dateOfBirth)) {
        errs.dateOfBirth = 'Ngày sinh không đúng định dạng (YYYY-MM-DD)';
      } else {
        const dob = new Date(profileForm.dateOfBirth);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (dob > today) {
          errs.dateOfBirth = 'Ngày sinh không thể ở tương lai';
        }
      }
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoadingProfile(true);
    try {
      const res = await authApi.updateProfile({
        fullName: profileForm.fullName,
        phone: profileForm.phone,
        dateOfBirth: profileForm.dateOfBirth || null,
      });
      updateUser(res.data.data);
      toast.success('Cập nhật thông tin cá nhân thành công!');
      setErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể cập nhật thông tin');
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!passwordForm.password) errs.password = 'Mật khẩu mới không được rỗng';
    else if (passwordForm.password.length < 6)
      errs.password = 'Mật khẩu mới phải có ít nhất 6 ký tự';
    
    if (passwordForm.password !== passwordForm.confirmPassword)
      errs.confirmPassword = 'Mật khẩu xác nhận không khớp';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoadingPassword(true);
    try {
      // Khi đổi mật khẩu, ta vẫn gửi thông tin cá nhân hiện tại kèm password mới
      await authApi.updateProfile({
        fullName: profileForm.fullName,
        phone: profileForm.phone,
        dateOfBirth: profileForm.dateOfBirth || null,
        password: passwordForm.password,
      });
      toast.success('Đổi mật khẩu thành công!');
      setPasswordForm({ password: '', confirmPassword: '' });
      setErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể đổi mật khẩu');
    } finally {
      setLoadingPassword(false);
    }
  };

  const handleProfileChange = (field) => (e) => {
    setProfileForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const handlePasswordChange = (field) => (e) => {
    setPasswordForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Thông tin cá nhân</h1>
        <p className="text-gray-500 text-sm mt-1">Quản lý và cập nhật thông tin tài khoản của bạn</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Cột trái: Card thông tin tổng quan */}
        <div className="md:col-span-1">
          <div className="card text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white text-3xl font-bold select-none mx-auto mb-4">
              {user?.fullName?.charAt(0)?.toUpperCase() || '?'}
            </div>
            <h2 className="font-semibold text-gray-800 text-lg line-clamp-1">{user?.fullName}</h2>
            <p className="text-gray-500 text-sm mb-3 break-all">{user?.email}</p>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              user?.role === 'ADMIN'   ? 'bg-purple-100 text-purple-700' :
              user?.role === 'TEACHER' ? 'bg-blue-100 text-blue-700' :
                                         'bg-green-100 text-green-700'
            }`}>
              {user?.role === 'ADMIN' ? 'Quản trị viên' :
               user?.role === 'TEACHER' ? 'Giảng viên' : 'Học viên'}
            </span>
          </div>
        </div>

        {/* Cột phải: Các biểu mẫu chỉnh sửa */}
        <div className="md:col-span-2 space-y-6">
          {/* Card 1: Chỉnh sửa thông tin cá nhân */}
          <div className="card">
            <h3 className="text-base font-semibold text-gray-800 border-b pb-3 mb-4">
              Thông tin cá nhân
            </h3>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="label">Email</label>
                <input
                  className="input-field bg-gray-50 text-gray-500 cursor-not-allowed"
                  value={user?.email || ''}
                  readOnly
                  title="Email không thể thay đổi"
                />
              </div>

              <div>
                <label className="label">Họ và tên *</label>
                <input
                  className="input-field"
                  value={profileForm.fullName}
                  onChange={handleProfileChange('fullName')}
                  placeholder="Nhập họ và tên"
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="label">Số điện thoại *</label>
                <input
                  className="input-field"
                  value={profileForm.phone}
                  onChange={handleProfileChange('phone')}
                  placeholder="Nhập số điện thoại"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="label">Ngày sinh</label>
                <input
                  type="date"
                  className="input-field"
                  value={profileForm.dateOfBirth}
                  onChange={handleProfileChange('dateOfBirth')}
                />
                {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loadingProfile}
                  className="btn-primary px-6 disabled:opacity-60 text-sm"
                >
                  {loadingProfile ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>
              </div>
            </form>
          </div>

          {/* Card 2: Đổi mật khẩu (Form riêng biệt) */}
          <div className="card">
            <h3 className="text-base font-semibold text-gray-800 border-b pb-3 mb-4">
              Đổi mật khẩu
            </h3>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="label">Mật khẩu mới</label>
                <input
                  type="password"
                  className="input-field"
                  value={passwordForm.password}
                  onChange={handlePasswordChange('password')}
                  placeholder="Nhập mật khẩu mới (ít nhất 6 ký tự)"
                />
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="label">Xác nhận mật khẩu mới</label>
                <input
                  type="password"
                  className="input-field"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange('confirmPassword')}
                  placeholder="Nhập lại mật khẩu mới"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loadingPassword}
                  className="btn-secondary px-6 border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-60 text-sm"
                >
                  {loadingPassword ? 'Đang cập nhật...' : 'Đổi mật khẩu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
