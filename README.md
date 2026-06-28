# Website Quản Lý và Đăng Ký Khóa Học Trực Tuyến

## Tech Stack
- **Frontend**: ReactJS + Vite + Tailwind CSS 3
- **Backend**: Java Spring Boot 3.2
- **Database**: MongoDB
- **Authentication**: Spring Security + JWT

---

## Yêu cầu hệ thống

- Java 17+
- Maven 3.8+ (hoặc dùng `mvnw` wrapper trong thư mục backend)
- Node.js 18+
- MongoDB 6+ (local hoặc MongoDB Atlas)

---

## Hướng dẫn chạy

### 1. Khởi động MongoDB

**Cách 1 - MongoDB local:**
```
mongod
```

**Cách 2 - Docker:**
```
docker run -d -p 27017:27017 --name mongo mongo:6
```

Database sẽ tự động được tạo với tên `coursemanagement`.

---

### 2. Chạy Backend (Spring Boot)

```bash
cd backend

# Nếu đã cài Maven:
mvn spring-boot:run

# Nếu chưa cài Maven, dùng wrapper:
./mvnw spring-boot:run        # Linux/Mac
mvnw.cmd spring-boot:run      # Windows
```

Backend chạy tại: **http://localhost:8080**

Lần đầu khởi động, hệ thống tự động seed dữ liệu mẫu.

---

### 3. Chạy Frontend (ReactJS)

```bash
cd frontend
npm install
npm run dev
```

Frontend chạy tại: **http://localhost:5173**

---

## Tài khoản mẫu

| Email | Password | Role |
|-------|----------|------|
| admin@gmail.com | 123456 | ADMIN |
| teacher@gmail.com | 123456 | TEACHER |
| student@gmail.com | 123456 | STUDENT |

---

## Biến môi trường (application.properties)

File: `backend/src/main/resources/application.properties`

```properties
# MongoDB URI
spring.data.mongodb.uri=mongodb://localhost:27017/coursemanagement

# JWT
app.jwt.secret=coursemanagement-secret-key-2024-very-long-string-for-security
app.jwt.expiration=86400000

# Server port
server.port=8080
```

---

## Cấu trúc project

```
QuanLiKhoaHoc/
├── CLAUDE.md
├── backend/                    # Spring Boot
│   ├── pom.xml
│   └── src/main/java/com/example/coursemanagement/
│       ├── config/             # CorsConfig, DataSeeder
│       ├── controller/         # REST Controllers
│       ├── dto/                # Request/Response DTOs
│       ├── exception/          # Exception handlers
│       ├── model/              # MongoDB models
│       ├── repository/         # MongoDB repositories
│       ├── security/           # JWT, Spring Security
│       └── service/            # Business logic
└── frontend/                   # ReactJS + Vite
    └── src/
        ├── api/                # Axios API clients
        ├── components/         # UI components
        ├── contexts/           # AuthContext
        ├── pages/              # Pages (admin, student, teacher)
        ├── routes/             # AppRoutes
        └── utils/              # Formatters, constants
```

---

## API Endpoints

### Auth
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Thông tin user hiện tại

### Courses
- `GET /api/courses` - Danh sách khóa học (public)
- `GET /api/courses/search?keyword=&teacherId=&status=` - Tìm kiếm
- `GET /api/courses/my-teaching-courses` - Khóa học tôi dạy (TEACHER)
- `POST /api/courses` - Tạo khóa học (ADMIN)
- `PUT /api/courses/{id}` - Sửa khóa học (ADMIN/TEACHER)
- `DELETE /api/courses/{id}` - Xóa khóa học (ADMIN)

### Registrations
- `GET /api/registrations` - Danh sách đăng ký (ADMIN)
- `GET /api/registrations/my-courses` - Khóa học của tôi (STUDENT)
- `GET /api/registrations/teacher-courses` - Đăng ký theo giảng viên (TEACHER)
- `POST /api/registrations` - Đăng ký khóa học (STUDENT)
- `PUT /api/registrations/{id}/cancel` - Hủy đăng ký (STUDENT/ADMIN)

---

## Kiểm tra sau khi cài đặt

1. ✅ MongoDB đang chạy
2. ✅ Backend khởi động thành công (xem log: "Seed data completed!")
3. ✅ Frontend load tại http://localhost:5173
4. ✅ Login với admin@gmail.com → vào /admin
5. ✅ Login với teacher@gmail.com → vào /teacher/my-courses
6. ✅ Login với student@gmail.com → vào /courses
7. ✅ Đăng ký khóa học → registeredCount tăng
8. ✅ Hủy đăng ký → registeredCount giảm
9. ✅ Xóa khóa học có đăng ký → báo lỗi
