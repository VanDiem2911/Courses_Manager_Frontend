import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/admin', label: 'Dashboard', iconSrc: '/images/dashboard.png', end: true },
  { to: '/admin/courses', label: 'Quản lý khóa học', iconSrc: '/images/curriculum.png' },
  { to: '/admin/registrations', label: 'Quản lý đăng ký', iconSrc: '/images/edit.png' },
  { to: '/admin/students', label: 'Quản lý học viên', iconSrc: '/images/student.png' },
  { to: '/admin/teachers', label: 'Quản lý giảng viên', iconSrc: '/images/lecture.png' },
  { to: '/admin/users', label: 'Quản lý người dùng', iconSrc: '/images/multiple-users-silhouette.png' },
  { to: '/admin/news', label: 'Quản lý tin tức', iconSrc: '/images/news.png' },
  { to: '/admin/contacts', label: 'Quản lý liên hệ', iconSrc: '/images/contact-us.png' },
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
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                  ? 'bg-primary-light text-primary'
                  : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <img src={item.iconSrc} alt="" className="h-5 w-5 object-contain shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
