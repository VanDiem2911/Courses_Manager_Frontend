import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-gray-800">
          
          {/* Cột 1: Giới thiệu thương hiệu (5/12) */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-1.5">
              <div className="h-7 px-2.5 bg-primary rounded flex items-center justify-center">
                <span className="text-white font-extrabold text-xs tracking-wider">DUDI</span>
              </div>
              <span className="font-semibold text-lg text-white tracking-wide">software</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Tổ chức đào tạo lập trình thực chiến uy tín hàng đầu. Cam kết mang lại tri thức công nghệ thực chiến, hỗ trợ việc làm và fix bug 24/7 đồng hành cùng học viên.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh (3/12) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Liên kết nhanh</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-primary transition-colors">Trang chủ</Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-400 hover:text-primary transition-colors">Khóa học</Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-400 hover:text-primary transition-colors">Tin tức & Sự kiện</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-primary transition-colors">Liên hệ</Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Thông tin liên hệ (4/12) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Thông tin liên hệ</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-primary text-base">📍</span>
                <span>Trụ sở chính: 232 Nguyễn Thị Minh Khai, Quận 3, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary text-base">📞</span>
                <span>Hotline: 098 765 4321</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary text-base">✉️</span>
                <span>Email: contact@dudisoftware.edu.vn</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bản quyền dưới cùng */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} DUDI software. Bảo lưu mọi quyền.</p>
          <p className="flex gap-4">
            <span className="hover:text-gray-400 cursor-pointer">Chính sách bảo mật</span>
            <span>•</span>
            <span className="hover:text-gray-400 cursor-pointer">Điều khoản dịch vụ</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
