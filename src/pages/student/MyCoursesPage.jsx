import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import registrationApi from '../../api/registrationApi';
import RegistrationTable from '../../components/registrations/RegistrationTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';

export default function MyCoursesPage() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelId, setCancelId] = useState(null);

  const fetchMyCourses = () => {
    registrationApi.myCourses()
      .then((res) => setRegistrations(res.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchMyCourses(); }, []);

  const handleCancel = async () => {
    try {
      await registrationApi.cancel(cancelId);
      toast.success('Hủy đăng ký thành công');
      setCancelId(null);
      fetchMyCourses();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
      setCancelId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Khóa học của tôi</h1>

      <div className="card">
        {loading ? <Loading /> : (
          <RegistrationTable
            registrations={registrations}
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
        message="Bạn có chắc muốn hủy đăng ký khóa học này?"
      />
    </div>
  );
}
