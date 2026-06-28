import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import contactApi from '../../api/contactApi';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import { formatDateTime } from '../../utils/formatDate';

export default function ContactManagementPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchContacts = () => {
    contactApi.getAll()
      .then((res) => setContacts(res.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchContacts(); }, []);

  const handleOpenDetail = async (item) => {
    setSelectedContact(item);
    if (!item.read) {
      try {
        await contactApi.markAsRead(item.id);
        fetchContacts(); // Reload để cập nhật trạng thái "Đã đọc"
      } catch (err) {
        console.error('Không thể đánh dấu đã đọc', err);
      }
    }
  };

  const handleDelete = async () => {
    try {
      await contactApi.delete(deleteId);
      toast.success('Xóa tin nhắn liên hệ thành công');
      setDeleteId(null);
      fetchContacts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý liên hệ</h1>
      </div>

      <div className="card">
        {loading ? <Loading /> : contacts.length === 0 ? (
          <EmptyState message="Chưa nhận được tin nhắn liên hệ nào" iconSrc="/images/mail.png" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-500">
                  <th className="pb-3 pr-4 font-medium">Người gửi</th>
                  <th className="pb-3 pr-4 font-medium">Liên lạc</th>
                  <th className="pb-3 pr-4 font-medium">Tiêu đề</th>
                  <th className="pb-3 pr-4 font-medium">Ngày gửi</th>
                  <th className="pb-3 pr-4 font-medium">Trạng thái</th>
                  <th className="pb-3 font-medium">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {contacts.map((item) => (
                  <tr key={item.id} className={`hover:bg-gray-50 ${!item.read ? 'font-semibold text-gray-900 bg-red-50/30' : 'text-gray-600'}`}>
                    <td className="py-3 pr-4 font-medium text-gray-800">{item.fullName}</td>
                    <td className="py-3 pr-4 text-xs">
                      <div>📧 {item.email}</div>
                      <div className="mt-0.5 flex items-center gap-1">
                        <img src="/images/telephone-handle-silhouette.png" alt="" className="h-3 w-3 object-contain" />
                        {item.phone}
                      </div>
                    </td>
                    <td className="py-3 pr-4 max-w-xs truncate">{item.subject}</td>
                    <td className="py-3 pr-4 text-gray-500">{formatDateTime(item.createdAt)}</td>
                    <td className="py-3 pr-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        item.read ? 'bg-gray-100 text-gray-500' : 'bg-red-100 text-primary'
                      }`}>
                        {item.read ? 'Đã đọc' : 'Chưa đọc'}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2 font-normal">
                        <button
                          onClick={() => handleOpenDetail(item)}
                          className="text-primary hover:underline text-xs font-medium"
                        >Xem chi tiết</button>
                        <button
                          onClick={() => setDeleteId(item.id)}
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

      {/* Modal xem chi tiết liên hệ */}
      <Modal
        isOpen={!!selectedContact}
        onClose={() => setSelectedContact(null)}
        title="Chi tiết tin nhắn liên hệ"
      >
        {selectedContact && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-2 border-b pb-3">
              <div>
                <span className="text-gray-500">Người gửi:</span>
                <p className="font-semibold text-gray-800">{selectedContact.fullName}</p>
              </div>
              <div>
                <span className="text-gray-500">Ngày gửi:</span>
                <p className="font-semibold text-gray-800">{formatDateTime(selectedContact.createdAt)}</p>
              </div>
              <div className="mt-2">
                <span className="text-gray-500">Email:</span>
                <p className="font-semibold text-gray-800">{selectedContact.email}</p>
              </div>
              <div className="mt-2">
                <span className="text-gray-500">Số điện thoại:</span>
                <p className="font-semibold text-gray-800">{selectedContact.phone}</p>
              </div>
            </div>

            <div>
              <span className="text-gray-500">Tiêu đề:</span>
              <p className="font-bold text-gray-800 text-base mt-0.5">{selectedContact.subject}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border">
              <span className="text-gray-500 text-xs block mb-1">Nội dung tin nhắn:</span>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedContact.message}</p>
            </div>

            <div className="flex justify-end pt-2">
              <button onClick={() => setSelectedContact(null)} className="btn-secondary">Đóng</button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xóa liên hệ"
        message="Bạn có chắc muốn xóa tin nhắn liên hệ này? Thao tác không thể hoàn tác."
      />
    </div>
  );
}
