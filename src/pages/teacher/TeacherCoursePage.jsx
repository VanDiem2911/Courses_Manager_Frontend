import { useState, useEffect } from 'react';
import courseApi from '../../api/courseApi';
import registrationApi from '../../api/registrationApi';
import Badge from '../../components/common/Badge';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import RegistrationTable from '../../components/registrations/RegistrationTable';
import { formatDate } from '../../utils/formatDate';

export default function TeacherCoursePage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loadingReg, setLoadingReg] = useState(false);

  useEffect(() => {
    courseApi.myTeachingCourses()
      .then((res) => setCourses(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
    setLoadingReg(true);
    registrationApi.getByCourse(course.id)
      .then((res) => setRegistrations(res.data.data || []))
      .finally(() => setLoadingReg(false));
  };

  const exportToCSV = () => {
    if (!selectedCourse || registrations.length === 0) return;

    const formatDateTimeLocal = (dateStr) => {
      if (!dateStr) return '';
      const d = new Date(dateStr);
      return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')} ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    };

    // Tạo tiêu đề lớp học và số học viên ở dòng đầu
    let csvContent = `Khóa học: ${selectedCourse.name},Số học viên: ${registrations.length}\n\n`;

    // Định nghĩa tiêu đề cột
    csvContent += 'Học viên,Email,Điện thoại,Ngày đăng ký,Trạng thái\n';

    // Đổ dữ liệu học viên
    registrations.forEach((reg) => {
      const statusLabel = reg.status === 'REGISTERED' ? 'Đã đăng ký' : reg.status === 'CANCELLED' ? 'Đã hủy' : reg.status;
      const row = [
        `"${reg.studentName.replace(/"/g, '""')}"`,
        `"${reg.studentEmail.replace(/"/g, '""')}"`,
        `"${(reg.studentPhone || '').replace(/"/g, '""')}"`,
        `"${formatDateTimeLocal(reg.registeredAt)}"`,
        `"${statusLabel}"`
      ].join(',');
      csvContent += row + '\n';
    });

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.setAttribute('href', url);
    const cleanFileName = `Danh_sach_lop_${selectedCourse.name.replace(/\s+/g, '_')}.csv`;
    link.setAttribute('download', cleanFileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Khóa học tôi dạy</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="font-semibold text-gray-700 mb-4">Danh sách khóa học</h2>
            {loading ? <Loading /> : courses.length === 0 ? (
              <EmptyState message="Chưa có khóa học nào" iconSrc="/images/curriculum.png" />
            ) : (
              <div className="space-y-2">
                {courses.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectCourse(c)}
                    className={`w-full text-left px-3 py-3 rounded-lg border transition-colors text-sm ${
                      selectedCourse?.id === c.id
                        ? 'border-primary bg-primary-light'
                        : 'border-gray-200 hover:border-primary hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium text-gray-800 mb-1 line-clamp-2">{c.name}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-xs">{formatDate(c.startDate)}</span>
                      <Badge status={c.status} />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{c.registeredCount}/{c.maxStudents} học viên</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="card">
            {!selectedCourse ? (
              <div className="text-center py-12 text-gray-500">
                <img src="/images/arrow.png" alt="" className="mx-auto mb-3 h-12 w-12 object-contain" />
                <p>Chọn một khóa học để xem danh sách học viên</p>
              </div>
            ) : loadingReg ? <Loading /> : (
              <>
                <div className="flex justify-between items-center mb-4 border-b pb-2">
                  <h2 className="font-semibold text-gray-700">
                    Học viên: {selectedCourse.name}
                  </h2>
                  {registrations.length > 0 && (
                    <button
                      onClick={exportToCSV}
                      className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5 shadow-sm rounded-lg"
                    >
                      <img src="/images/edit.png" alt="" className="h-3.5 w-3.5 object-contain" />
                      <span>Xuất file CSV</span>
                    </button>
                  )}
                </div>
                <RegistrationTable registrations={registrations} showCancelBtn={false} showCourseName={false} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
