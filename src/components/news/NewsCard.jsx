import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';

export default function NewsCard({ item }) {
  return (
    <div className="card hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
      <div>
        <h3 className="font-bold text-gray-800 text-base mb-2 line-clamp-2 hover:text-primary transition-colors">
          <Link to={`/news/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {item.summary}
        </p>
      </div>

      <div className="border-t pt-3 mt-2 flex justify-between items-center text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span>✍️</span>
          <span className="font-medium text-gray-700">{item.author}</span>
        </div>
        <div>
          <span>📅 {formatDate(item.createdAt)}</span>
        </div>
      </div>
      
      <div className="mt-4">
        <Link to={`/news/${item.id}`} className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
          Đọc tiếp <span>→</span>
        </Link>
      </div>
    </div>
  );
}
