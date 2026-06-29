import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import courseApi from '../api/courseApi';
import registrationApi from '../api/registrationApi';
import Modal from '../components/common/Modal';
import RegistrationForm from '../components/registrations/RegistrationForm';
import Loading from '../components/common/Loading';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate } from '../utils/formatDate';
import { useAuth } from '../contexts/AuthContext';
import { ROLES } from '../utils/constants';

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&auto=format&fit=crop&q=60',
];

export default function CourseDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showRegModal, setShowRegModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    courseApi.getById(id)
      .then((res) => setCourse(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  const handleRegisterClick = () => {
    if (!user) {
      navigate('/login', { state: { from: `/courses/${id}` } });
      return;
    }
    if (user.role !== ROLES.STUDENT) {
      toast.error('Chỉ học viên mới có thể đăng ký khóa học');
      return;
    }
    setShowRegModal(true);
  };

  const handleRegister = async (data) => {
    setSubmitting(true);
    try {
      await registrationApi.register(data);
      toast.success('Đăng ký khóa học thành công!');
      setShowRegModal(false);
      courseApi.getById(id).then((res) => setCourse(res.data.data));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Đăng ký thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;
  if (!course) return <div className="text-center py-12 text-gray-500">Không tìm thấy khóa học</div>;

  const available = course.maxStudents - course.registeredCount;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Nút quay lại */}
      <div className="mb-4">
        <Link to="/courses" className="text-primary hover:underline text-sm flex items-center gap-1">
          ← Quay lại danh sách khóa học
        </Link>
      </div>

      {/* Main Container - Card nền vàng ngà mềm mại theo yêu cầu */}
      <div className="bg-[#FAF6F0] border border-[#EAE3D2] p-6 sm:p-8 rounded-3xl shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Cột Trái (6/12): Thông tin chi tiết */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Header: Title + Icon */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white border rounded-xl flex items-center justify-center shadow-sm shrink-0">
                  <img src="/images/curriculum.png" alt="" className="h-6 w-6 object-contain" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight leading-tight">
                    {course.name}
                  </h1>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mt-0.5">
                    KHÓA HỌC TRUNG TÂM TN • ĐÀO TẠO THỰC CHIẾN
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line bg-white/40 p-4 rounded-xl border border-[#F0EAE0]">
              {course.description || 'Chưa có mô tả chi tiết cho khóa học này. Vui lòng liên hệ bộ phận tuyển sinh để nhận đề cương học tập.'}
            </p>

            {/* Pill Badge nổi bật chứa Lịch học */}
            <div className="bg-red-50 text-primary border border-red-100 rounded-full py-1.5 px-4 text-xs font-semibold w-fit flex items-center gap-1.5 shadow-sm">
              <img src="/images/time.png" alt="" className="h-4 w-4 object-contain" />
              <span>Lịch học: {course.schedule || 'Thứ 2 - 4 - 6, 18:00 - 20:00'}</span>
            </div>
            <div className="bg-white text-gray-700 border border-[#EAE3D2] rounded-full py-1.5 px-4 text-xs font-semibold w-fit flex items-center gap-1.5 shadow-sm">
              <img src="/images/pin.png" alt="" className="h-4 w-4 object-contain" />
              <span>Địa điểm học: {course.location || '65 Nguyễn Bảo, Phường Vũng Tàu, Thành phố Hồ Chí Minh'}</span>
            </div>

            {/* Gạch đầu dòng nổi bật chia thành 2 cột */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-gray-600 border-t border-[#EAE3D2] pt-5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                <span>Giảng viên: <strong className="text-gray-800 font-semibold">{course.teacherName || 'Chưa phân công'}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                <span>Sĩ số tối đa: <strong className="text-gray-800 font-semibold">{course.maxStudents} học viên</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                <span>Ngày bắt đầu: <strong className="text-gray-800 font-semibold">{formatDate(course.startDate)}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                <span>Ngày kết thúc: <strong className="text-gray-800 font-semibold">{formatDate(course.endDate)}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                <span>Hỗ trợ thực hành: <strong className="text-gray-800 font-semibold">24/7 trực tuyến</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                <span>Còn lại: <strong className="text-gray-800 font-semibold">{available} chỗ trống</strong></span>
              </div>
            </div>

            {/* Footer của block trái: Học phí + Nút đăng ký */}
            <div className="border-t border-[#EAE3D2] pt-5 flex flex-wrap justify-between items-center gap-4">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Học phí khóa học</span>
                <div className="text-2xl font-black text-primary mt-0.5">
                  {formatCurrency(course.tuitionFee)} <span className="text-xs font-normal text-gray-500">/ trọn khóa</span>
                </div>
              </div>

              {(!user || user.role === ROLES.STUDENT) && (
                <button
                  onClick={handleRegisterClick}
                  disabled={course.status !== 'OPEN' || submitting}
                  className={`px-8 py-3 rounded-full font-bold transition-all duration-200 transform active:scale-95 shadow-md ${
                    course.status === 'OPEN'
                      ? 'bg-primary hover:bg-primary-dark text-white shadow-red-200 hover:shadow-lg'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
                  }`}
                >
                  {course.status === 'OPEN' ? 'Đăng ký ngay' : 'Hết chỗ đăng ký'}
                </button>
              )}
            </div>

          </div>

          {/* Cột Phải (5/12): Hình ảnh + Thumbnails tương tác */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Ảnh hiển thị lớn */}
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#EAE3D2] bg-white shadow-sm transition-all duration-300">
              <img
                src={(course.images && course.images.length > 0 ? course.images : DEFAULT_IMAGES)[activeImgIndex] || DEFAULT_IMAGES[0]}
                alt={course.name}
                className="w-full h-full object-cover select-none hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Danh sách ảnh nhỏ thumbnails */}
            <div className="flex gap-2 justify-center sm:justify-start">
              {(course.images && course.images.length > 0 ? course.images : DEFAULT_IMAGES).map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 hover:scale-110 active:scale-95 ${
                    activeImgIndex === idx
                      ? 'border-primary scale-105 shadow-sm'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Modal Đăng ký */}
      <Modal isOpen={showRegModal} onClose={() => setShowRegModal(false)} title="Đăng ký khóa học">
        <RegistrationForm course={course} onSubmit={handleRegister} onCancel={() => setShowRegModal(false)} />
      </Modal>
    </div>
  );
}
