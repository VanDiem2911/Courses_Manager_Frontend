import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import contactApi from '../api/contactApi';
import { useAuth } from '../contexts/AuthContext';

export default function ContactPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((current) => ({
        ...current,
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
      }));
    }
  }, [user]);

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Họ tên không được rỗng';
    
    if (!form.email.trim()) {
      errs.email = 'Email không được rỗng';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email.trim())) {
      errs.email = 'Email không đúng định dạng';
    }
    
    if (!form.phone.trim()) {
      errs.phone = 'Số điện thoại không được rỗng';
    } else if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(form.phone.trim())) {
      errs.phone = 'Số điện thoại không đúng định dạng (10 số, bắt đầu bằng 03, 05, 07, 08, 09)';
    }

    if (!form.subject.trim()) errs.subject = 'Tiêu đề không được rỗng';
    if (!form.message.trim()) errs.message = 'Nội dung không được rỗng';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await contactApi.send(form);
      toast.success('Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm nhất.');
      setForm((current) => ({
        ...current,
        subject: '',
        message: '',
      }));
      setErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể gửi liên hệ');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => {
    setForm((current) => ({ ...current, [field]: e.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Liên hệ với chúng tôi</h1>
        <p className="text-gray-500 max-w-lg mx-auto">Mọi thắc mắc, phản hồi hoặc yêu cầu tư vấn học tập, vui lòng gửi tin nhắn hoặc liên hệ trực tiếp với Trung Tâm TN.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Thông tin liên hệ</h2>
            <div className="space-y-4">
              <ContactInfoRow iconSrc="/images/office.png" title="Trụ sở chính" value="65 Nguyễn Bảo, Phường Vũng Tàu, Thành phố Hồ Chí Minh" />
              <ContactInfoRow iconSrc="/images/telephone-handle-silhouette.png" title="Hotline hỗ trợ" value="0869153761" />
              <ContactInfoRow iconSrc="/images/mail.png" title="Email liên hệ" value="thanhnq021000@tvu-onschool.edu.vn" />
              <ContactInfoRow iconSrc="/images/time.png" title="Giờ làm việc" value="8h00 - 17h00" />
            </div>
          </div>

          <div className="card p-0 overflow-hidden h-64 border rounded-xl shadow-sm">
            <iframe
              src="https://maps.google.com/maps?q=65%20Nguy%E1%BB%85n%20B%E1%BA%A3o,%20Ph%C6%B0%E1%BB%9Dng%20V%C5%A9ng%20T%C3%A0u,%20Th%C3%A0nh%20ph%E1%BB%91%20H%E1%BB%93%20Ch%C3%AD%20Minh&t=&z=16&ie=UTF8&iwloc=&output=embed"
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

        <div className="lg:col-span-3">
          <div className="card">
            <h2 className="text-lg font-bold text-gray-800 mb-6 border-b pb-2">Gửi tin nhắn cho chúng tôi</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Họ và tên *</label>
                  <input
                    className="input-field"
                    value={form.fullName}
                    onChange={set('fullName')}
                    placeholder="Nhập họ và tên"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="label">Email *</label>
                  <input
                    type="email"
                    className="input-field"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="example@gmail.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="label">Số điện thoại *</label>
                <input
                  className="input-field"
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="Nhập số điện thoại"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="label">Tiêu đề liên hệ *</label>
                <input
                  className="input-field"
                  value={form.subject}
                  onChange={set('subject')}
                  placeholder="VD: Cần tư vấn khóa học Spring Boot"
                />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label className="label">Nội dung tin nhắn *</label>
                <textarea
                  className="input-field"
                  rows={5}
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Góp ý hoặc mô tả chi tiết yêu cầu của bạn..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary px-8 py-2.5 disabled:opacity-60 text-sm"
                >
                  {loading ? 'Đang gửi...' : 'Gửi tin nhắn'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactInfoRow({ iconSrc, title, value }) {
  return (
    <div className="flex gap-3 items-start text-sm">
      <img src={iconSrc} alt="" className="mt-0.5 h-5 w-5 object-contain shrink-0" />
      <div>
        <h4 className="font-semibold text-gray-700">{title}</h4>
        <p className="text-gray-600 mt-0.5">{value}</p>
      </div>
    </div>
  );
}
