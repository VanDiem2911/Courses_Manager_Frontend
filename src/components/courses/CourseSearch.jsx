import { useState, useEffect, useRef } from 'react';
import teacherApi from '../../api/teacherApi';
import { COURSE_STATUS_LABEL } from '../../utils/constants';

export default function CourseSearch({ onSearch }) {
  const [keyword, setKeyword] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [status, setStatus] = useState('');
  const [teachers, setTeachers] = useState([]);
  
  // Dùng ref để theo dõi lần đầu render tránh gọi trùng lặp
  const isFirstRender = useRef(true);

  useEffect(() => {
    teacherApi.getAll().then((res) => setTeachers(res.data.data || []));
  }, []);

  // Tự động kích hoạt lọc khi các trường thay đổi (Live Filter)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    
    // Tạo cơ chế debounce nhẹ cho tìm kiếm chữ để tránh gọi API liên tục khi đang gõ
    const delayDebounceFn = setTimeout(() => {
      onSearch({ keyword, teacherId, status });
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [keyword, teacherId, status]);

  const handleReset = () => {
    setKeyword('');
    setTeacherId('');
    setStatus('');
    onSearch({});
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
        
        {/* Tìm kiếm tên */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            🔍
          </span>
          <input
            className="w-full border border-gray-300 rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="Tìm tên khóa học..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        {/* Lọc giảng viên */}
        <div>
          <select
            className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white"
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
          >
            <option value="">Tất cả giảng viên</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>{t.fullName}</option>
            ))}
          </select>
        </div>

        {/* Lọc trạng thái */}
        <div>
          <select
            className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Tất cả trạng thái</option>
            {Object.entries(COURSE_STATUS_LABEL).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Hàng nút Reset (Làm mới) riêng biệt khi có bộ lọc hoạt động */}
      {(keyword || teacherId || status) && (
        <div className="flex justify-end pt-3 mt-3 border-t border-gray-100">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto px-4 py-2 border border-red-200 text-primary hover:bg-red-50 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-95"
          >
            <span>🔄</span> Xóa bộ lọc / Làm mới
          </button>
        </div>
      )}

    </div>
  );
}
