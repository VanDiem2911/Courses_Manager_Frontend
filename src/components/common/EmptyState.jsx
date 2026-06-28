export default function EmptyState({ message = 'Không có dữ liệu', icon, iconSrc }) {
  return (
    <div className="text-center py-12 text-gray-500">
      {iconSrc ? (
        <img src={iconSrc} alt="" className="mx-auto mb-3 h-14 w-14 object-contain opacity-80" />
      ) : (
        <div className="text-5xl mb-3">{icon || '—'}</div>
      )}
      <p className="text-base">{message}</p>
    </div>
  );
}
