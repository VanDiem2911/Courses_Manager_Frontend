import { useState, useEffect } from 'react';
import courseApi from '../api/courseApi';
import CourseCard from '../components/courses/CourseCard';
import CourseSearch from '../components/courses/CourseSearch';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';

export default function CourseListPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = (params = {}) => {
    setLoading(true);
    const hasFilter = params.keyword || params.teacherId || params.status;
    const req = hasFilter
      ? courseApi.search(params)
      : courseApi.getAll();

    req
      .then((res) => setCourses(res.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCourses(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Danh sách khóa học</h1>
        <p className="text-gray-500 text-sm mt-1">Tìm kiếm và đăng ký khóa học phù hợp với bạn</p>
      </div>

      <CourseSearch onSearch={fetchCourses} />

      {loading ? (
        <Loading />
      ) : courses.length === 0 ? (
        <EmptyState message="Không tìm thấy khóa học nào" iconSrc="/images/curriculum.png" />
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
