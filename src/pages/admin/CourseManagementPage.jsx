import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import courseApi from '../../api/courseApi';
import CourseForm from '../../components/courses/CourseForm';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CourseManagementPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [deleteId, setDeleteId] = useState(null);

  const fetchCourses = () => {
    courseApi.getAll()
      .then((res) => setCourses(res.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleSubmit = async (data) => {
    try {
      if (modal.data) {
        await courseApi.update(modal.data.id, data);
        toast.success('Cập nhật khóa học thành công');
      } else {
        await courseApi.create(data);
        toast.success('Thêm khóa học thành công');
      }
      setModal({ open: false, data: null });
      fetchCourses();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async () => {
    try {
      await courseApi.delete(deleteId);
      toast.success('Xóa khóa học thành công');
      setDeleteId(null);
      fetchCourses();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể xóa khóa học');
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý khóa học</h1>
        <button onClick={() => setModal({ open: true, data: null })} className="btn-primary">
          + Thêm khóa học
        </button>
      </div>

      <div className="card">
        {loading ? <Loading /> : courses.length === 0 ? (
          <EmptyState message="Chưa có khóa học nào" iconSrc="/images/curriculum.png" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-500">
                  <th className="pb-3 pr-4 font-medium">Địa điểm</th>
                  <th className="pb-3 pr-4 font-medium">Tên khóa học</th>
                  <th className="pb-3 pr-4 font-medium">Giảng viên</th>
                  <th className="pb-3 pr-4 font-medium">Học phí</th>
                  <th className="pb-3 pr-4 font-medium">Sĩ số</th>
                  <th className="pb-3 pr-4 font-medium">Trạng thái</th>
                  <th className="pb-3 font-medium">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {courses.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="py-3 pr-4 text-gray-600 max-w-xs">
                      <div className="line-clamp-2">{c.location || '65 Nguyễn Bảo, Phường Vũng Tàu, Thành phố Hồ Chí Minh'}</div>
                    </td>
                    <td className="py-3 pr-4 font-medium text-gray-800 max-w-xs">
                      <div className="line-clamp-2">{c.name}</div>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{c.teacherName || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{formatCurrency(c.tuitionFee)}</td>
                    <td className="py-3 pr-4 text-gray-600">{c.registeredCount}/{c.maxStudents}</td>
                    <td className="py-3 pr-4"><Badge status={c.status} /></td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setModal({ open: true, data: c })}
                          className="text-primary hover:underline text-xs font-medium"
                        >Sửa</button>
                        <button
                          onClick={() => setDeleteId(c.id)}
                          className="text-red-500 hover:underline text-xs font-medium"
                        >Xóa</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        isOpen={modal.open}
        onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Sửa khóa học' : 'Thêm khóa học'}
      >
        <CourseForm
          initialData={modal.data}
          onSubmit={handleSubmit}
          onCancel={() => setModal({ open: false, data: null })}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xác nhận xóa"
        message="Bạn có chắc muốn xóa khóa học này? Hành động này không thể hoàn tác."
      />
    </div>
  );
}
