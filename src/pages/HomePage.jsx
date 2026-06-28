import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import courseApi from '../api/courseApi';
import newsApi from '../api/newsApi';
import CourseCard from '../components/courses/CourseCard';
import NewsCard from '../components/news/NewsCard';
import Loading from '../components/common/Loading';

export default function HomePage() {
  const [courses, setCourses] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      courseApi.getAll(),
      newsApi.getAll()
    ]).then(([courseRes, newsRes]) => {
      setCourses((courseRes.data.data || []).slice(0, 4));
      setNews((newsRes.data.data || []).slice(0, 3));
    }).catch((err) => {
      console.error("Lỗi khi tải dữ liệu trang chủ", err);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Học kỹ năng mới, <br /> Mở cơ hội mới
          </h1>
          <p className="text-lg text-red-100 mb-8 max-w-2xl mx-auto">
            Nền tảng học trực tuyến với hàng nghìn khóa học chất lượng cao từ các giảng viên uy tín.
            Học mọi lúc, mọi nơi theo tốc độ của bạn.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/courses"
              className="bg-white text-primary font-semibold px-8 py-3 rounded-lg hover:bg-red-50 transition-colors"
            >
              Khám phá khóa học
            </Link>
            <Link
              to="/register"
              className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-primary transition-colors"
            >
              Đăng ký miễn phí
            </Link>
          </div>
        </div>
      </section>


      {/* About Us Section */}
      <section className="py-16 px-4 bg-gray-50 border-t border-b">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Description (7/12) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest bg-red-100 px-3 py-1 rounded-full">Giới thiệu về chúng tôi</span>
                <h2 className="text-3xl font-bold text-gray-800 mt-4 leading-tight">DUDI software - Nâng tầm tri thức công nghệ thực chiến</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed text-sm">
                Được thành lập từ tâm huyết của các chuyên gia công nghệ đầu ngành, **DUDI software** là tổ chức đào tạo lập trình thực chiến uy tín hàng đầu. Sứ mệnh của chúng tôi không chỉ dừng lại ở việc giảng dạy lý thuyết, mà là đồng hành, dẫn dắt học viên làm chủ công nghệ và sẵn sàng đáp ứng mọi yêu cầu tuyển dụng thực tế của doanh nghiệp.
              </p>

              <div className="space-y-4">
                <AboutItem
                  icon="💡"
                  title="Học thực chiến cùng chuyên gia"
                  desc="Học trực tiếp cùng đội ngũ Mentor là các Senior Developer, Tech Lead nhiều năm kinh nghiệm thực chiến dự án lớn."
                />
                <AboutItem
                  icon="🎯"
                  title="Lộ trình học tối ưu & Tinh gọn"
                  desc="Giáo trình tập trung 100% vào kỹ năng làm việc thực tế, nói không với lý thuyết suông, thực hành dự án thực tế chiếm 80%."
                />
                <AboutItem
                  icon="🤝"
                  title="Hỗ trợ & Kết nối việc làm"
                  desc="Được hỗ trợ fix bug 24/7, định hướng viết CV chuyên nghiệp và giới thiệu thực tập, việc làm tại các đối tác lớn."
                />
              </div>
            </div>

            {/* Right Col: Interactive Visual (5/12) */}
            <div className="lg:col-span-5">
              <div className="bg-white border p-6 rounded-2xl shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-100 rounded-full filter blur-xl opacity-50 -mr-8 -mt-8"></div>
                <div className="relative z-10 space-y-6">
                  <h3 className="font-bold text-gray-800 text-lg border-b pb-2">Cam kết chất lượng</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <CommitCard value="98%" label="Học viên hài lòng" />
                    <CommitCard value="92%" label="Có việc làm trong 6 tháng" />
                    <CommitCard value="24/7" label="Hỗ trợ giải đáp bug" />
                    <CommitCard value="100%" label="Học liệu thực tế" />
                  </div>
                  <div className="bg-red-50/50 p-4 rounded-xl text-xs text-red-700 leading-relaxed">
                    🌟 <strong>Phương châm của chúng tôi:</strong> "Không chỉ dạy học, chúng tôi chuyển giao năng lực làm việc thực sự tại doanh nghiệp."
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Khóa học nổi bật</h2>
              <p className="text-gray-500 text-sm mt-1">Các khóa học được đăng ký nhiều nhất</p>
            </div>
            <Link to="/courses" className="btn-secondary text-sm">Xem tất cả →</Link>
          </div>

          {loading ? (
            <Loading />
          ) : (
            <div className="grid grid-cols-1 gap-8">
              {courses.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest News */}
      <section className="py-14 px-4 bg-white border-t">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Tin tức mới nhất</h2>
              <p className="text-gray-500 text-sm mt-1">Cập nhật tin tức công nghệ và sự kiện nổi bật của DUDI software</p>
            </div>
            <Link to="/news" className="btn-secondary text-sm">Xem tất cả tin tức →</Link>
          </div>

          {loading ? (
            <Loading />
          ) : news.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-sm">Chưa có tin tức nào mới nhất.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {news.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-light py-14 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Bắt đầu học ngay hôm nay</h2>
          <p className="text-gray-600 mb-6">Đăng ký tài khoản miễn phí và bắt đầu hành trình học tập của bạn.</p>
          <Link to="/register" className="btn-primary px-8 py-3">Đăng ký ngay</Link>
        </div>
      </section>
    </div>
  );
}

function AboutItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 h-10 bg-red-50 text-xl flex items-center justify-center rounded-xl shrink-0">{icon}</div>
      <div>
        <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function CommitCard({ value, label }) {
  return (
    <div className="bg-gray-50 p-4 rounded-xl border text-center hover:border-primary transition-colors">
      <div className="text-2xl font-extrabold text-primary">{value}</div>
      <div className="text-[10px] text-gray-500 font-medium mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}
