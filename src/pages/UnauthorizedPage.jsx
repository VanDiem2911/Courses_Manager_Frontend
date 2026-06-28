import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="text-6xl mb-4">🚫</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Không có quyền truy cập</h1>
        <p className="text-gray-500 mb-6">Bạn không có quyền truy cập vào trang này.</p>
        <Link to="/" className="btn-primary">Về trang chủ</Link>
      </div>
    </div>
  );
}
