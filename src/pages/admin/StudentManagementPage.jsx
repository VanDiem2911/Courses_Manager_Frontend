import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import studentApi from '../../api/studentApi';
import StudentForm from '../../components/students/StudentForm';
import StudentTable from '../../components/students/StudentTable';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';

export default function StudentManagementPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [modal, setModal] = useState({ open: false, data: null });
  const [deleteId, setDeleteId] = useState(null);

  const fetchStudents = (kw) => {
    const req = kw ? studentApi.search(kw) : studentApi.getAll();
    req.then((res) => setStudents(res.data.data || [])).finally(() => setLoading(false));
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchStudents(keyword);
  };

  const handleSubmit = async (data) => {
    try {
      if (modal.data) {
        await studentApi.update(modal.data.id, data);
        toast.success('Cập nhật học viên thành công');
      } else {
        await studentApi.create(data);
        toast.success('Thêm học viên thành công');
      }
      setModal({ open: false, data: null });
      fetchStudents(keyword);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async () => {
    try {
      await studentApi.delete(deleteId);
      toast.success('Xóa học viên thành công');
      setDeleteId(null);
      fetchStudents(keyword);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý học viên</h1>
        <button onClick={() => setModal({ open: true, data: null })} className="btn-primary">
          + Thêm học viên
        </button>
      </div>

      <form onSubmit={handleSearch} className="card mb-4 flex gap-3">
        <input
          className="input-field flex-1"
          placeholder="🔍 Tìm tên, email, số điện thoại..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit" className="btn-primary px-6">Tìm</button>
      </form>

      <div className="card">
        {loading ? <Loading /> : (
          <StudentTable
            students={students}
            onEdit={(s) => setModal({ open: true, data: s })}
            onDelete={(id) => setDeleteId(id)}
          />
        )}
      </div>

      <Modal
        isOpen={modal.open}
        onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Sửa học viên' : 'Thêm học viên'}
      >
        <StudentForm
          initialData={modal.data}
          onSubmit={handleSubmit}
          onCancel={() => setModal({ open: false, data: null })}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xóa học viên"
        message="Bạn có chắc muốn xóa học viên này?"
      />
    </div>
  );
}
