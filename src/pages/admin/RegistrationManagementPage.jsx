import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import registrationApi from '../../api/registrationApi';
import courseApi from '../../api/courseApi';
import RegistrationTable from '../../components/registrations/RegistrationTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';

export default function RegistrationManagementPage() {
  const [registrations, setRegistrations] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCourse, setFilterCourse] = useState('');
  const [cancelId, setCancelId] = useState(null);

  useEffect(() => {
    Promise.all([registrationApi.getAll(), courseApi.getAll()]).then(([r, c]) => {
      setRegistrations(r.data.data || []);
      setCourses(c.data.data || []);
    }).finally(() => setLoading(false));
  }, []);

  const handleCancel = async () => {
    try {
      await registrationApi.cancel(cancelId);
      toast.success('Hủy đăng ký thành công');
      setCancelId(null);
      const res = await registrationApi.getAll();
      setRegistrations(res.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
      setCancelId(null);
    }
  };

  const filtered = filterCourse
    ? registrations.filter((r) => r.courseId === filterCourse)
    : registrations;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Quản lý đăng ký</h1>

      <div className="card mb-4">
        <select
          className="input-field max-w-xs"
          value={filterCourse}
          onChange={(e) => setFilterCourse(e.target.value)}
        >
          <option value="">Tất cả khóa học</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="card">
        {loading ? <Loading /> : (
          <RegistrationTable
            registrations={filtered}
            onCancel={(id) => setCancelId(id)}
            showCancelBtn
          />
        )}
      </div>

      <ConfirmDialog
        isOpen={!!cancelId}
        onClose={() => setCancelId(null)}
        onConfirm={handleCancel}
        title="Hủy đăng ký"
        message="Bạn có chắc muốn hủy đăng ký này?"
      />
    </div>
  );
}
