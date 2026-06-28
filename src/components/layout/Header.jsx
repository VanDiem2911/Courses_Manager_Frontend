import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { ROLES } from '../../utils/constants';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsMenuOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-1.5 shrink-0">
            <div className="h-7 px-2.5 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-extrabold text-xs tracking-wider">DUDI</span>
            </div>
            <span className="font-semibold text-lg text-primary tracking-wide">software</span>
          </Link>

          {/* Navigation Menu (Màn hình máy tính: hiện, di động: ẩn) */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-primary transition-colors font-medium text-sm">Trang chủ</Link>
            <Link to="/courses" className="text-gray-600 hover:text-primary transition-colors font-medium text-sm">Khóa học</Link>
            <Link to="/news" className="text-gray-600 hover:text-primary transition-colors font-medium text-sm">Tin tức</Link>
            <Link to="/contact" className="text-gray-600 hover:text-primary transition-colors font-medium text-sm">Liên hệ</Link>
            {user?.role === ROLES.STUDENT && (
              <Link to="/student/my-courses" className="text-gray-600 hover:text-primary transition-colors font-medium text-sm">
                Khóa học của tôi
              </Link>
            )}
            {user?.role === ROLES.TEACHER && (
              <Link to="/teacher/my-courses" className="text-gray-600 hover:text-primary transition-colors font-medium text-sm">
                Khóa học tôi dạy
              </Link>
            )}
            {user?.role === ROLES.ADMIN && (
              <Link to="/admin" className="text-gray-600 hover:text-primary transition-colors font-medium text-sm">
                Quản trị
              </Link>
            )}
          </nav>

          {/* Cột phải: Avatar/Nút Đăng nhập (Màn hình lớn) */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors"
                >
                  <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm">
                    {user.fullName?.charAt(0)?.toUpperCase()}
                  </div>
                  <span className="font-semibold text-sm">{user.fullName}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm px-3.5 py-1.5 rounded-lg"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm px-3.5 py-1.5 rounded-lg">Đăng nhập</Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-1.5 rounded-lg">Đăng ký</Link>
              </div>
            )}
          </div>

          {/* Nút Mobile Hamburger (Chỉ hiển thị trên di động) */}
          <div className="flex items-center md:hidden gap-2">
            {!user && (
              <Link
                to="/login"
                className="btn-secondary text-xs px-2.5 py-1.5 rounded-md"
              >
                Đăng nhập
              </Link>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-1.5 rounded-lg text-gray-500 hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary transition-all"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Dropdown Menu trên Mobile (Trượt xuống khi Hamburger mở) */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1.5 shadow-inner">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors">Trang chủ</Link>
          <Link to="/courses" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors">Khóa học</Link>
          <Link to="/news" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors">Tin tức</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors">Liên hệ</Link>
          
          {user?.role === ROLES.STUDENT && (
            <Link to="/student/my-courses" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors border-t border-gray-50 pt-2">
              Khóa học của tôi
            </Link>
          )}
          {user?.role === ROLES.TEACHER && (
            <Link to="/teacher/my-courses" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors border-t border-gray-50 pt-2">
              Khóa học tôi dạy
            </Link>
          )}
          {user?.role === ROLES.ADMIN && (
            <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors border-t border-gray-50 pt-2">
              Quản trị
            </Link>
          )}
          
          {user && (
            <div className="border-t border-gray-100 pt-3 mt-2 space-y-2">
              <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-700 hover:bg-red-50 hover:text-primary font-semibold text-sm transition-colors">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                  {user.fullName?.charAt(0)?.toUpperCase()}
                </div>
                <span>Thông tin cá nhân</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-xl text-red-500 hover:bg-red-50 font-bold text-sm transition-colors"
              >
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
