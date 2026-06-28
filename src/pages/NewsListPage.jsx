import { useState, useEffect } from 'react';
import newsApi from '../api/newsApi';
import NewsCard from '../components/news/NewsCard';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';

export default function NewsListPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsApi.getAll()
      .then((res) => setNews(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Tin tức & Sự kiện</h1>
        <p className="text-gray-500 text-sm mt-1">Cập nhật tin tức, sự kiện và các chương trình ưu đãi mới nhất tại Trung Tâm TN</p>
      </div>

      {loading ? (
        <Loading />
      ) : news.length === 0 ? (
        <EmptyState message="Hiện tại chưa có tin tức nào" iconSrc="/images/news.png" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
