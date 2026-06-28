import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import userApi from '../../api/userApi';
import UserForm from '../../components/users/UserForm';
import UserTable from '../../components/users/UserTable';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';

export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [deleteId, setDeleteId] = useState(null);

  const fetchUsers = () => {
    userApi.getAll().then((res) => setUsers(res.data.data || [])).finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSubmit = async (data) => {
    try {
      if (modal.data) {
        await userApi.update(modal.data.id, data);
        toast.success('Cập nhật người dùng thành công');
      } else {
        await userApi.create(data);
        toast.success('Tạo người dùng thành công');
      }
      setModal({ open: false, data: null });
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  const handleToggle = async (id) => {
    try {
      await userApi.toggleStatus(id);
      toast.success('Cập nhật trạng thái thành công');
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async () => {
    try {
      await userApi.delete(deleteId);
      toast.success('Xóa người dùng thành công');
      setDeleteId(null);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý người dùng</h1>
        <button onClick={() => setModal({ open: true, data: null })} className="btn-primary">
          + Tạo người dùng
        </button>
      </div>

      <div className="card">
        {loading ? <Loading /> : (
          <UserTable
            users={users}
            onEdit={(u) => setModal({ open: true, data: u })}
            onDelete={(id) => setDeleteId(id)}
            onToggle={handleToggle}
          />
        )}
      </div>

      <Modal
        isOpen={modal.open}
        onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Sửa người dùng' : 'Tạo người dùng'}
      >
        <UserForm
          initialData={modal.data}
          isEdit={!!modal.data}
          onSubmit={handleSubmit}
          onCancel={() => setModal({ open: false, data: null })}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xóa người dùng"
        message="Bạn có chắc muốn xóa người dùng này?"
      />
    </div>
  );
}
