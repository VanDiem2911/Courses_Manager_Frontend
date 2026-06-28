import { Routes, Route, Navigate } from 'react-router-dom';
import UserLayout from '../components/layout/UserLayout';
import AdminLayout from '../components/layout/AdminLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import RoleRoute from '../components/auth/RoleRoute';
import { ROLES } from '../utils/constants';

import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import UnauthorizedPage from '../pages/UnauthorizedPage';
import CourseListPage from '../pages/CourseListPage';
import CourseDetailPage from '../pages/CourseDetailPage';
import TeacherDetailPage from '../pages/TeacherDetailPage';

import DashboardPage from '../pages/admin/DashboardPage';
import CourseManagementPage from '../pages/admin/CourseManagementPage';
import RegistrationManagementPage from '../pages/admin/RegistrationManagementPage';
import StudentManagementPage from '../pages/admin/StudentManagementPage';
import TeacherManagementPage from '../pages/admin/TeacherManagementPage';
import UserManagementPage from '../pages/admin/UserManagementPage';

import MyCoursesPage from '../pages/student/MyCoursesPage';
import TeacherCoursePage from '../pages/teacher/TeacherCoursePage';
import ProfilePage from '../pages/ProfilePage';
import NewsListPage from '../pages/NewsListPage';
import NewsDetailPage from '../pages/NewsDetailPage';
import NewsManagementPage from '../pages/admin/NewsManagementPage';
import ContactPage from '../pages/ContactPage';
import ContactManagementPage from '../pages/admin/ContactManagementPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public + User routes */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CourseListPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/teachers/:id" element={<TeacherDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/news" element={<NewsListPage />} />
        <Route path="/news/:id" element={<NewsDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Student routes */}
        <Route
          path="/student/my-courses"
          element={
            <RoleRoute roles={[ROLES.STUDENT]}>
              <MyCoursesPage />
            </RoleRoute>
          }
        />

        {/* Teacher routes */}
        <Route
          path="/teacher/my-courses"
          element={
            <RoleRoute roles={[ROLES.TEACHER]}>
              <TeacherCoursePage />
            </RoleRoute>
          }
        />

        {/* Profile - all logged-in users */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Admin routes */}
      <Route
        path="/admin"
        element={
          <RoleRoute roles={[ROLES.ADMIN]}>
            <AdminLayout />
          </RoleRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="courses" element={<CourseManagementPage />} />
        <Route path="registrations" element={<RegistrationManagementPage />} />
        <Route path="students" element={<StudentManagementPage />} />
        <Route path="teachers" element={<TeacherManagementPage />} />
        <Route path="users" element={<UserManagementPage />} />
        <Route path="news" element={<NewsManagementPage />} />
        <Route path="contacts" element={<ContactManagementPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
