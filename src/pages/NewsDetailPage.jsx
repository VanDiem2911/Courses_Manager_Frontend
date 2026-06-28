import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import newsApi from '../api/newsApi';
import Loading from '../components/common/Loading';
import { formatDate } from '../utils/formatDate';

const DEFAULT_NEWS_IMAGE = 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1200&auto=format&fit=crop&q=75';

export default function NewsDetailPage() {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsApi.getById(id)
      .then((res) => setNews(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;
  if (!news) return <div className="text-center py-12 text-gray-500">Không tìm thấy tin tức</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-4">
        <Link to="/news" className="text-primary hover:underline text-sm flex items-center gap-1">
          ← Quay lại danh sách tin tức
        </Link>
      </div>

      <article className="card overflow-hidden p-0">
        <img
          src={news.imageUrl || DEFAULT_NEWS_IMAGE}
          alt={news.title}
          className="h-72 w-full object-cover"
        />

        <div className="p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">{news.title}</h1>

          <div className="flex flex-wrap gap-4 items-center text-xs text-gray-500 border-b pb-4 mb-6">
            <span className="flex items-center gap-1">
              <img src="/images/edit (1).png" alt="" className="h-3.5 w-3.5 object-contain" />
              Tác giả: <strong>{news.author}</strong>
            </span>
            <span className="flex items-center gap-1">
              <img src="/images/calendar.png" alt="" className="h-3.5 w-3.5 object-contain" />
              Đăng ngày: {formatDate(news.createdAt)}
            </span>
          </div>

          <p className="text-gray-700 text-sm italic font-medium bg-gray-50 p-4 rounded-lg mb-6 border-l-4 border-primary">
            {news.summary}
          </p>

          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
            {news.content}
          </div>
        </div>
      </article>
    </div>
  );
}
