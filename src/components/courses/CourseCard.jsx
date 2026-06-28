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
  const isEven = index % 2 === 0;
  const navigate = useNavigate();
  const available = course.maxStudents - course.registeredCount;

  const handleRegister = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/courses/${course.id}`);
  };

  // Trộn ảnh của khóa học với ảnh mặc định để đảm bảo luôn đủ 6 ảnh hiển thị grid 3x2
  const courseImages = [...(course.images || [])];
  while (courseImages.length < 6) {
    courseImages.push(DEFAULT_IMAGES[courseImages.length % DEFAULT_IMAGES.length]);
  }
  const displayImages = courseImages.slice(0, 6);

  // Tách tên khóa học làm 2 dòng (dòng 1 bình thường, dòng 2 nghiêng màu đỏ) cho giống mockup
  const words = course.name.split(' ');
  const midPoint = Math.ceil(words.length / 2);
  const part1 = words.slice(0, midPoint).join(' ');
  const part2 = words.slice(midPoint).join(' ');

  return (
    <div className={`bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 ${isEven ? 'reveal-from-left' : 'reveal-from-right'}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Cột Trái (6/12): Lưới 6 hình ảnh bo tròn (3x2) */}
        <div className={`lg:col-span-6 grid grid-cols-3 gap-2 shrink-0 ${isEven ? 'lg:order-first' : 'lg:order-last'}`}>
          {displayImages.map((imgUrl, idx) => (
            <div key={idx} className="aspect-square rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
              <img
                src={imgUrl}
                alt={`Grid ${idx}`}
                className="w-full h-full object-cover select-none hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Cột Phải (6/12): Thông tin chi tiết khóa học */}
        <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-last' : 'lg:order-first'}`}>
          
          {/* Subtitle */}
          <div className="flex items-center gap-2">
            <span className="w-6 h-0.5 bg-primary"></span>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              KHÓA HỌC TRUNG TÂM TN
            </span>
            <Badge status={course.status} />
          </div>

          {/* Tiêu đề (2 dòng như mockup) */}
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-800 leading-tight">
            {part1} <br />
            <span className="text-primary italic font-semibold">{part2}</span>
          </h3>

          {/* Đặc điểm gạch đầu dòng */}
          <div className="space-y-2 text-sm text-gray-600 font-medium">
            <div className="flex items-center gap-2.5">
              <span className="text-primary text-base font-bold">✓</span>
              <span>Giảng viên: <strong className="text-gray-800 font-bold">{course.teacherName || 'Chưa phân công'}</strong></span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-primary text-base font-bold">✓</span>
              <span>Lịch học: <strong className="text-gray-800 font-bold">{course.schedule || 'Thứ 2 - 4 - 6, 18:00 - 20:00'}</strong></span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-primary text-base font-bold">✓</span>
              <span>Địa điểm: <strong className="text-gray-800 font-bold">{course.location || '232 Nguyễn Thị Minh Khai'}</strong></span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-primary text-base font-bold">✓</span>
              <span>Thời gian: {formatDate(course.startDate)} – {formatDate(course.endDate)}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-primary text-base font-bold">✓</span>
              <span>Sĩ số lớp: Còn <strong className="text-gray-800 font-bold">{available} / {course.maxStudents}</strong> chỗ trống</span>
            </div>
          </div>

          {/* Học phí */}
          <div className="flex items-center gap-3 border-t pt-4">
            <span className="text-gray-400 text-sm font-semibold">Học phí</span>
            <span className="w-8 h-0.5 bg-gray-200"></span>
            <span className="text-xl sm:text-2xl font-black text-primary">
              {formatCurrency(course.tuitionFee)}
              <span className="text-xs font-normal text-gray-400"> / trọn khóa</span>
            </span>
          </div>

          {/* Bộ nút bấm điều hướng */}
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
