import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import teacherApi from '../api/teacherApi';
import Loading from '../components/common/Loading';

const DEFAULT_TEACHER_IMAGE = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=60';

export default function TeacherDetailPage() {
  const { id } = useParams();
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    teacherApi.getById(id)
      .then((res) => setTeacher(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;

  if (!teacher) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center text-gray-500">
        Không tìm thấy thông tin giảng viên.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/" className="text-primary hover:underline text-sm">
        ← Quay lại trang chủ
      </Link>

      <div className="mt-6 bg-white border rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-sky-50 px-6 py-8 sm:px-10">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src={teacher.imageUrl || DEFAULT_TEACHER_IMAGE}
              alt={teacher.fullName}
              className="h-40 w-40 rounded-full object-cover border-4 border-white shadow-md"
            />
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-extrabold text-gray-800">{teacher.fullName}</h1>
              <p className="mt-2 text-primary font-semibold">
                {teacher.specialization || 'Giảng viên'}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {teacher.experience || 'Đang cập nhật kinh nghiệm'}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-lg font-bold text-gray-800 mb-3">Thông tin giảng viên</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {teacher.description || 'Thông tin chi tiết của giảng viên đang được cập nhật.'}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 space-y-3 text-sm">
            <h2 className="font-bold text-gray-800">Liên hệ</h2>
            <p className="text-gray-600">
              <span className="font-semibold text-gray-700">Email:</span> {teacher.email}
            </p>
            <p className="text-gray-600">
              <span className="font-semibold text-gray-700">Điện thoại:</span> {teacher.phone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
