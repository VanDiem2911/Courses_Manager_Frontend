import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
  { to: '/admin/courses', label: 'Quản lý khóa học', icon: '📚' },
  { to: '/admin/registrations', label: 'Quản lý đăng ký', icon: '📝' },
  { to: '/admin/students', label: 'Quản lý học viên', icon: '👤' },
  { to: '/admin/teachers', label: 'Quản lý giảng viên', icon: '👨‍🏫' },
  { to: '/admin/users', label: 'Quản lý người dùng', icon: '⚙️' },
  { to: '/admin/news', label: 'Quản lý tin tức', icon: '📰' },
  { to: '/admin/contacts', label: 'Quản lý liên hệ', icon: '✉️' },
];

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      {/* Mobile Sidebar Trigger Bar (Chỉ hiện trên di động < lg) */}
      <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm sticky top-16 z-30">
        <span className="text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
          <span>⚙️</span> Trang quản trị
        </span>
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="btn-primary text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm"
        >
          <span>☰</span> Menu quản trị
        </button>
      </div>

      <div className="flex flex-1 relative">
        {/* Sidebar gốc (máy tính) */}
        <Sidebar />

        {/* Mobile Sidebar Drawer (Chỉ hiện khi isSidebarOpen === true trên mobile) */}
        {isSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Overlay mờ phía sau */}
            <div
              className="fixed inset-0 bg-black bg-opacity-40 transition-opacity"
              onClick={() => setIsSidebarOpen(false)}
            ></div>

            {/* Khối Sidebar Drawer trượt ra */}
            <aside className="relative w-64 bg-white min-h-screen shadow-xl flex flex-col z-10 border-r">
              <div className="p-5 flex justify-between items-center border-b">
                <span className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">Menu quản trị</span>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="text-gray-500 hover:text-red-500 font-bold text-lg p-1"
                >
                  ✕
                </button>
              </div>

              <div className="p-4 overflow-y-auto flex-1">
                <nav className="space-y-1">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setIsSidebarOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-primary-light text-primary'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`
                      }
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        )}

        {/* Nội dung chính */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
