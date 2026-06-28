import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import teacherApi from '../../api/teacherApi';
import TeacherForm from '../../components/teachers/TeacherForm';
import TeacherTable from '../../components/teachers/TeacherTable';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';

export default function TeacherManagementPage() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [modal, setModal] = useState({ open: false, data: null });
  const [deleteId, setDeleteId] = useState(null);

  const fetchTeachers = (kw) => {
    const req = kw ? teacherApi.search(kw) : teacherApi.getAll();
    req.then((res) => setTeachers(res.data.data || [])).finally(() => setLoading(false));
  };

  useEffect(() => { fetchTeachers(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchTeachers(keyword);
  };

  const handleSubmit = async (data) => {
    try {
      if (modal.data) {
        await teacherApi.update(modal.data.id, data);
        toast.success('Cập nhật giảng viên thành công');
      } else {
        await teacherApi.create(data);
        toast.success('Thêm giảng viên thành công');
      }
      setModal({ open: false, data: null });
      fetchTeachers(keyword);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async () => {
    try {
      await teacherApi.delete(deleteId);
      toast.success('Xóa giảng viên thành công');
      setDeleteId(null);
      fetchTeachers(keyword);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý giảng viên</h1>
        <button onClick={() => setModal({ open: true, data: null })} className="btn-primary">
          + Thêm giảng viên
        </button>
      </div>

      <form onSubmit={handleSearch} className="card mb-4 flex gap-3">
        <input
          className="input-field flex-1"
          placeholder="🔍 Tìm tên, email..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit" className="btn-primary px-6">Tìm</button>
      </form>

      <div className="card">
        {loading ? <Loading /> : (
          <TeacherTable
            teachers={teachers}
            onEdit={(t) => setModal({ open: true, data: t })}
            onDelete={(id) => setDeleteId(id)}
          />
        )}
      </div>

      <Modal
        isOpen={modal.open}
        onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Sửa giảng viên' : 'Thêm giảng viên'}
      >
        <TeacherForm
          initialData={modal.data}
          onSubmit={handleSubmit}
          onCancel={() => setModal({ open: false, data: null })}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xóa giảng viên"
        message="Bạn có chắc muốn xóa giảng viên này?"
      />
    </div>
  );
}
