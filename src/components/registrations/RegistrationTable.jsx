import Badge from '../common/Badge';
import { formatDateTime } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export default function RegistrationTable({ registrations, onCancel, showCancelBtn, showCourseName = true }) {
  if (!registrations?.length) return <EmptyState message="Không có đăng ký nào" icon="📝" />;

  return (
    <div className="overflow-x-auto">
      {/* Màn hình máy tính lớn: Hiển thị dạng bảng (Table) */}
      <table className="w-full text-sm hidden md:table">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500">
            <th className="pb-3 pr-4 font-medium">Học viên</th>
            {showCourseName && <th className="pb-3 pr-4 font-medium">Khóa học</th>}
            <th className="pb-3 pr-4 font-medium">Email</th>
            <th className="pb-3 pr-4 font-medium">Điện thoại</th>
            <th className="pb-3 pr-4 font-medium">Ngày đăng ký</th>
            <th className="pb-3 pr-4 font-medium">Trạng thái</th>
            {showCancelBtn && <th className="pb-3 font-medium">Thao tác</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {registrations.map((reg) => (
            <tr key={reg.id} className="hover:bg-gray-50">
              <td className="py-3 pr-4 font-medium text-gray-800">{reg.studentName}</td>
              {showCourseName && <td className="py-3 pr-4 text-gray-600">{reg.courseName}</td>}
              <td className="py-3 pr-4 text-gray-600">{reg.studentEmail}</td>
              <td className="py-3 pr-4 text-gray-600">{reg.studentPhone}</td>
              <td className="py-3 pr-4 text-gray-500">{formatDateTime(reg.registeredAt)}</td>
              <td className="py-3 pr-4"><Badge status={reg.status} /></td>
              {showCancelBtn && (
                <td className="py-3">
                  {reg.status === 'REGISTERED' && (
                    <button
                      onClick={() => onCancel(reg.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-medium"
                    >
                      Hủy
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Màn hình di động (Mobile): Hiển thị dạng Card đứng xếp dọc */}
      <div className="md:hidden block space-y-4">
        {registrations.map((reg) => (
          <div key={reg.id} className="bg-gray-50 border border-gray-200 p-4 rounded-2xl space-y-2 text-sm shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-gray-800 text-base">{reg.studentName}</h4>
                {showCourseName && <p className="text-xs text-primary font-semibold mt-0.5">{reg.courseName}</p>}
              </div>
              <Badge status={reg.status} />
            </div>
            
            <div className="grid grid-cols-1 gap-y-1.5 text-xs text-gray-500 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <span>✉️</span>
                <span className="truncate text-gray-700">{reg.studentEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📞</span>
                <span className="text-gray-700">{reg.studentPhone || '—'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span className="text-gray-700">Đăng ký: {formatDateTime(reg.registeredAt)}</span>
              </div>
            </div>

            {showCancelBtn && reg.status === 'REGISTERED' && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => onCancel(reg.id)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg border border-red-100 transition-colors"
                >
                  Hủy đăng ký
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
