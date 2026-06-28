import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import newsApi from '../../api/newsApi';
import NewsForm from '../../components/news/NewsForm';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

export default function NewsManagementPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [deleteId, setDeleteId] = useState(null);

  const fetchNews = () => {
    newsApi.getAll()
      .then((res) => setNews(res.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchNews(); }, []);

  const handleSubmit = async (data) => {
    try {
      if (modal.data) {
        await newsApi.update(modal.data.id, data);
        toast.success('Cập nhật bài viết thành công');
      } else {
        await newsApi.create(data);
        toast.success('Đăng bài viết mới thành công');
      }
      setModal({ open: false, data: null });
      fetchNews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async () => {
    try {
      await newsApi.delete(deleteId);
      toast.success('Xóa bài viết thành công');
      setDeleteId(null);
      fetchNews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý tin tức</h1>
        <button onClick={() => setModal({ open: true, data: null })} className="btn-primary">
          + Thêm tin tức
        </button>
      </div>

      <div className="card">
        {loading ? <Loading /> : news.length === 0 ? (
          <EmptyState message="Chưa đăng tin tức nào" iconSrc="/images/news.png" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-500">
                  <th className="pb-3 pr-4 font-medium">Ảnh</th>
                  <th className="pb-3 pr-4 font-medium">Tiêu đề</th>
                  <th className="pb-3 pr-4 font-medium">Tác giả</th>
                  <th className="pb-3 pr-4 font-medium">Ngày đăng</th>
                  <th className="pb-3 font-medium">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {news.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="py-3 pr-4">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.title} className="h-12 w-20 rounded-md object-cover border" />
                      ) : (
                        <div className="h-12 w-20 rounded-md bg-gray-100 border text-[10px] text-gray-400 flex items-center justify-center">Chưa có ảnh</div>
                      )}
                    </td>
                    <td className="py-3 pr-4 font-medium text-gray-800 max-w-md">
                      <div className="line-clamp-2">{item.title}</div>
                    </td>
                    <td className="py-3 pr-4 text-gray-600 font-medium">{item.author}</td>
                    <td className="py-3 pr-4 text-gray-500">{formatDate(item.createdAt)}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setModal({ open: true, data: item })}
                          className="text-primary hover:underline text-xs font-medium"
                        >Sửa</button>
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

      <Modal
        isOpen={modal.open}
        onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Sửa tin tức' : 'Thêm tin tức'}
      >
        <NewsForm
          initialData={modal.data}
          onSubmit={handleSubmit}
          onCancel={() => setModal({ open: false, data: null })}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xóa tin tức"
        message="Bạn có chắc muốn xóa tin tức này? Bài viết sẽ bị xóa vĩnh viễn."
      />
    </div>
  );
}
