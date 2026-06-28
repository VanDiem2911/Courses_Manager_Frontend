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
    ]).then(([courses, teachers, students, registrations, users]) => {
      setStats({
        courses: courses.data.data?.length || 0,
        teachers: teachers.data.data?.length || 0,
        students: students.data.data?.length || 0,
        registrations: registrations.data.data?.length || 0,
        users: users.data.data?.length || 0,
      });
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  const cards = [
    { label: 'Khóa học', value: stats.courses, iconSrc: '/images/lecture.png', color: 'bg-blue-50' },
    { label: 'Giảng viên', value: stats.teachers, iconSrc: '/images/dashboard.png', color: 'bg-purple-50' },
    { label: 'Học viên', value: stats.students, iconSrc: '/images/student.png', color: 'bg-green-50' },
    { label: 'Lượt đăng ký', value: stats.registrations, iconSrc: '/images/edit.png', color: 'bg-orange-50' },
    { label: 'Người dùng', value: stats.users, iconSrc: '/images/multiple-users-silhouette.png', color: 'bg-gray-50' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="card">
            <div className={`w-11 h-11 rounded-lg ${card.color} flex items-center justify-center mb-3`}>
              <img src={card.iconSrc} alt="" className="h-6 w-6 object-contain" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{card.value}</div>
            <div className="text-sm text-gray-500">{card.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
