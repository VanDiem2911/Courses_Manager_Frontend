import EmptyState from '../common/EmptyState';

export default function UserTable({ users, onEdit, onDelete, onToggle }) {
  if (!users?.length) return <EmptyState message="Không có người dùng nào" iconSrc="/images/multiple-users-silhouette.png" />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500">
            <th className="pb-3 pr-4 font-medium">Họ tên</th>
            <th className="pb-3 pr-4 font-medium">Email</th>
            <th className="pb-3 pr-4 font-medium">Điện thoại</th>
            <th className="pb-3 pr-4 font-medium">Role</th>
            <th className="pb-3 pr-4 font-medium">Trạng thái</th>
            <th className="pb-3 font-medium">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50">
              <td className="py-3 pr-4 font-medium text-gray-800">{u.fullName}</td>
              <td className="py-3 pr-4 text-gray-600">{u.email}</td>
              <td className="py-3 pr-4 text-gray-600">{u.phone}</td>
              <td className="py-3 pr-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' :
                  u.role === 'TEACHER' ? 'bg-blue-100 text-blue-700' :
                  'bg-green-100 text-green-700'
                }`}>{u.role}</span>
              </td>
              <td className="py-3 pr-4">
                <button onClick={() => onToggle(u.id)} className={`px-2 py-1 rounded-full text-xs font-medium ${
                  u.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {u.enabled ? 'Hoạt động' : 'Vô hiệu'}
                </button>
              </td>
              <td className="py-3">
                <div className="flex gap-2">
                  <button onClick={() => onEdit(u)} className="text-primary hover:underline text-xs font-medium">Sửa</button>
                  <button onClick={() => onDelete(u.id)} className="text-red-500 hover:underline text-xs font-medium">Xóa</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
