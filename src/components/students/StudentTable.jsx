import { formatDate } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students?.length) return <EmptyState message="Không có học viên nào" iconSrc="/images/student.png" />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500">
            <th className="pb-3 pr-4 font-medium">Họ tên</th>
            <th className="pb-3 pr-4 font-medium">Email</th>
            <th className="pb-3 pr-4 font-medium">Điện thoại</th>
            <th className="pb-3 pr-4 font-medium">Ngày sinh</th>
            <th className="pb-3 font-medium">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-gray-50">
              <td className="py-3 pr-4 font-medium text-gray-800">{student.fullName}</td>
              <td className="py-3 pr-4 text-gray-600">{student.email}</td>
              <td className="py-3 pr-4 text-gray-600">{student.phone}</td>
              <td className="py-3 pr-4 text-gray-500">{formatDate(student.dateOfBirth)}</td>
              <td className="py-3">
                <div className="flex gap-2">
                  <button onClick={() => onEdit(student)} className="text-primary hover:underline text-xs font-medium">Sửa</button>
                  <button onClick={() => onDelete(student.id)} className="text-red-500 hover:underline text-xs font-medium">Xóa</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
