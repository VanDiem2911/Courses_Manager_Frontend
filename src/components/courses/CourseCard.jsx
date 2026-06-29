import { Link, useNavigate } from 'react-router-dom';
import Badge from '../common/Badge';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import { useAuth } from '../../contexts/AuthContext';
import { ROLES } from '../../utils/constants';

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=300&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&auto=format&fit=crop&q=60',
];

export default function CourseCard({ course, index = 0 }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isEven = index % 2 === 0;
  const available = course.maxStudents - course.registeredCount;

  const handleRegister = () => {
    if (!user) {
      navigate('/login', { state: { from: `/courses/${course.id}` } });
      return;
    }
    navigate(`/courses/${course.id}`);
  };

  const courseImages = [...(course.images || [])];
  while (courseImages.length < 6) {
    courseImages.push(DEFAULT_IMAGES[courseImages.length % DEFAULT_IMAGES.length]);
  }
  const displayImages = courseImages.slice(0, 6);

  const words = course.name.split(' ');
  const midPoint = Math.ceil(words.length / 2);
  const part1 = words.slice(0, midPoint).join(' ');
  const part2 = words.slice(midPoint).join(' ');

  const details = [
    { iconSrc: '/images/lecture.png', label: 'Giảng viên', value: course.teacherName || 'Chưa phân công' },
    { iconSrc: '/images/time.png', label: 'Lịch học', value: course.schedule || 'Thứ 2 - 4 - 6, 18:00 - 20:00' },
    { iconSrc: '/images/pin.png', label: 'Địa điểm', value: course.location || '65 Nguyễn Bảo, Phường Vũng Tàu, Thành phố Hồ Chí Minh' },
    { iconSrc: '/images/calendar.png', label: 'Thời gian', value: `${formatDate(course.startDate)} - ${formatDate(course.endDate)}` },
    { iconSrc: '/images/student.png', label: 'Sĩ số lớp', value: `Còn ${available} / ${course.maxStudents} chỗ trống` },
  ];

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className={`lg:col-span-6 grid grid-cols-3 gap-2 shrink-0 ${isEven ? 'lg:order-first' : 'lg:order-last'}`}>
          {displayImages.map((imgUrl, idx) => (
            <div key={idx} className="aspect-square rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
              <img
                src={imgUrl}
                alt={`Ảnh khóa học ${idx + 1}`}
                className="w-full h-full object-cover select-none hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-last' : 'lg:order-first'}`}>
          <div className="flex items-center gap-2">
            <span className="w-6 h-0.5 bg-primary"></span>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              Khóa học Trung Tâm TN
            </span>
            <Badge status={course.status} />
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-800 leading-tight">
            {part1} <br />
            <span className="text-primary italic font-semibold">{part2}</span>
          </h3>

          <div className="space-y-2 text-sm text-gray-600 font-medium">
            {details.map((detail) => (
              <div key={detail.label} className="flex items-center gap-2.5">
                <img src={detail.iconSrc} alt="" className="h-4 w-4 object-contain shrink-0" />
                <span>{detail.label}: <strong className="text-gray-800 font-bold">{detail.value}</strong></span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 border-t pt-4">
            <span className="text-gray-400 text-sm font-semibold">Học phí</span>
            <span className="w-8 h-0.5 bg-gray-200"></span>
            <span className="text-xl sm:text-2xl font-black text-primary">
              {formatCurrency(course.tuitionFee)}
              <span className="text-xs font-normal text-gray-400"> / trọn khóa</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to={`/courses/${course.id}`}
              className="px-6 py-2.5 rounded-full border-2 border-primary text-primary hover:bg-red-50 font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Xem chi tiết
            </Link>

            {(!user || user.role === ROLES.STUDENT) && (
              <button
                onClick={handleRegister}
                disabled={course.status !== 'OPEN'}
                className={`px-8 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm transition-all duration-200 active:scale-95 ${
                  course.status === 'OPEN'
                    ? 'bg-primary hover:bg-primary-dark text-white shadow-red-100 hover:shadow'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                }`}
              >
                Đăng ký ngay
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
