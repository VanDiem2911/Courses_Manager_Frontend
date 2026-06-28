import { Link } from 'react-router-dom';

const MAP_SRC = 'https://maps.google.com/maps?q=65%20Nguy%E1%BB%85n%20B%E1%BA%A3o,%20Ph%C6%B0%E1%BB%9Dng%20V%C5%A9ng%20T%C3%A0u,%20Th%C3%A0nh%20ph%E1%BB%91%20H%E1%BB%93%20Ch%C3%AD%20Minh&t=&z=16&ie=UTF8&iwloc=&output=embed';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-gray-800">
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-1.5">
              <div className="h-7 px-2.5 bg-primary rounded flex items-center justify-center">
                <span className="text-white font-extrabold text-xs tracking-wider">TN</span>
              </div>
              <span className="font-semibold text-lg text-white tracking-wide">Trung Tâm TN</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Trung Tâm TN là tổ chức đào tạo lập trình thực chiến uy tín. Cam kết mang lại tri thức công nghệ thực chiến, hỗ trợ việc làm và fix bug 24/7 đồng hành cùng học viên.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Liên kết nhanh</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-400 hover:text-primary transition-colors">Trang chủ</Link></li>
              <li><Link to="/courses" className="text-gray-400 hover:text-primary transition-colors">Khóa học</Link></li>
              <li><Link to="/news" className="text-gray-400 hover:text-primary transition-colors">Tin tức & Sự kiện</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary transition-colors">Liên hệ</Link></li>
            </ul>
          </div>

          <div className="md:col-span-5 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Thông tin liên hệ</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <FooterContact iconSrc="/images/pin.png" text="Trụ sở chính: 65 Nguyễn Bảo, Phường Vũng Tàu, Thành phố Hồ Chí Minh" />
              <FooterContact iconSrc="/images/telephone-handle-silhouette.png" text="Hotline: 0869153761" />
              <FooterContact iconSrc="/images/mail.png" text="Email: thanhnq021000@tvu-onschool.edu.vn" />
            </ul>

            <div className="h-40 overflow-hidden rounded-lg border border-gray-700 bg-gray-800">
              <iframe
                src={MAP_SRC}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map - Trung Tâm TN"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Trung Tâm TN. Bảo lưu mọi quyền.</p>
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

function FooterContact({ iconSrc, text }) {
  return (
    <li className="flex items-start gap-2">
      <img src={iconSrc} alt="" className="mt-0.5 h-4 w-4 object-contain shrink-0" />
      <span>{text}</span>
    </li>
  );
}
