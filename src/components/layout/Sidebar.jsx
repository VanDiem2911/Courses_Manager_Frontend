import { NavLink } from 'react-router-dom';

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

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen hidden lg:block">
      <div className="p-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Menu quản trị</p>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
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
  );
}
