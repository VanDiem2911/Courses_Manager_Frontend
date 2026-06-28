import { useState, useEffect } from 'react';
import courseApi from '../../api/courseApi';
import teacherApi from '../../api/teacherApi';
import studentApi from '../../api/studentApi';
import registrationApi from '../../api/registrationApi';
import userApi from '../../api/userApi';
import Loading from '../../components/common/Loading';

export default function DashboardPage() {
  const [stats, setStats] = useState({ courses: 0, teachers: 0, students: 0, registrations: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      courseApi.getAll(),
      teacherApi.getAll(),
      studentApi.getAll(),
      registrationApi.getAll(),
      userApi.getAll(),
    ]).then(([c, t, s, r, u]) => {
      setStats({
        courses: c.data.data?.length || 0,
        teachers: t.data.data?.length || 0,
        students: s.data.data?.length || 0,
        registrations: r.data.data?.length || 0,
        users: u.data.data?.length || 0,
      });
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  const cards = [
    { label: 'Khóa học', value: stats.courses, icon: '📚', color: 'bg-blue-50 text-blue-600' },
    { label: 'Giảng viên', value: stats.teachers, icon: '👨‍🏫', color: 'bg-purple-50 text-purple-600' },
    { label: 'Học viên', value: stats.students, icon: '👤', color: 'bg-green-50 text-green-600' },
    { label: 'Lượt đăng ký', value: stats.registrations, icon: '📝', color: 'bg-orange-50 text-orange-600' },
    { label: 'Người dùng', value: stats.users, icon: '⚙️', color: 'bg-gray-50 text-gray-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="card">
            <div className={`w-10 h-10 rounded-lg ${c.color} flex items-center justify-center text-xl mb-3`}>
              {c.icon}
            </div>
            <div className="text-2xl font-bold text-gray-800">{c.value}</div>
            <div className="text-sm text-gray-500">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
