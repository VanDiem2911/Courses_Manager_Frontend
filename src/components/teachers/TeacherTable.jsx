import EmptyState from '../common/EmptyState';

export default function TeacherTable({ teachers, onEdit, onDelete }) {
  if (!teachers?.length) return <EmptyState message="Không có giảng viên nào" iconSrc="/images/lecture.png" />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500">
            <th className="pb-3 pr-4 font-medium">Ảnh</th>
            <th className="pb-3 pr-4 font-medium">Họ tên</th>
            <th className="pb-3 pr-4 font-medium">Email</th>
            <th className="pb-3 pr-4 font-medium">Điện thoại</th>
            <th className="pb-3 pr-4 font-medium">Chuyên môn</th>
            <th className="pb-3 pr-4 font-medium">Kinh nghiệm</th>
            <th className="pb-3 font-medium">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {teachers.map((t) => (
            <tr key={t.id} className="hover:bg-gray-50">
              <td className="py-3 pr-4">
                <img
                  src={t.imageUrl || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&auto=format&fit=crop&q=60'}
                  alt={t.fullName}
                  className="h-10 w-10 rounded-full object-cover border"
                />
              </td>
              <td className="py-3 pr-4 font-medium text-gray-800">{t.fullName}</td>
              <td className="py-3 pr-4 text-gray-600">{t.email}</td>
              <td className="py-3 pr-4 text-gray-600">{t.phone}</td>
              <td className="py-3 pr-4 text-gray-500">{t.specialization || '—'}</td>
              <td className="py-3 pr-4 text-gray-500">{t.experience || '—'}</td>
              <td className="py-3">
                <div className="flex gap-2">
                  <button onClick={() => onEdit(t)} className="text-primary hover:underline text-xs font-medium">Sửa</button>
                  <button onClick={() => onDelete(t.id)} className="text-red-500 hover:underline text-xs font-medium">Xóa</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
