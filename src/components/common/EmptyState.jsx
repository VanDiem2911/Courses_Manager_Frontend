export default function EmptyState({ message = 'Không có dữ liệu', icon }) {
  return (
    <div className="text-center py-12 text-gray-500">
      <div className="text-5xl mb-3">{icon || '📋'}</div>
      <p className="text-base">{message}</p>
    </div>
  );
}
