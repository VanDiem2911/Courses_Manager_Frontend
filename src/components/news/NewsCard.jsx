import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';

const DEFAULT_NEWS_IMAGE = 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=900&auto=format&fit=crop&q=70';

export default function NewsCard({ item }) {
  return (
    <article className="card overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col p-0">
      <Link to={`/news/${item.id}`} className="block h-44 bg-gray-100">
        <img
          src={item.imageUrl || DEFAULT_NEWS_IMAGE}
          alt={item.title}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 text-base mb-2 line-clamp-2 hover:text-primary transition-colors">
            <Link to={`/news/${item.id}`}>{item.title}</Link>
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
            {item.summary}
          </p>
        </div>

        <div className="border-t pt-3 mt-2 flex justify-between items-center text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <img src="/images/edit (1).png" alt="" className="h-3.5 w-3.5 object-contain" />
            <span className="font-medium text-gray-700">{item.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <img src="/images/calendar.png" alt="" className="h-3.5 w-3.5 object-contain" />
            <span>{formatDate(item.createdAt)}</span>
          </div>
        </div>

        <div className="mt-4">
          <Link to={`/news/${item.id}`} className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
            Đọc tiếp <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
