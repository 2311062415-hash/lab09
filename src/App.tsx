import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import AdminCoursesPage from "./pages/AdminCoursesPage";
import { useAuth } from "./contexts/useAuth";
import CoursesPage from "./pages/CoursesPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterCoursePage from "./pages/RegisterCoursePage";
import MyRegistrationsPage from "./pages/RegistrationsPage";   // ← ĐÚNG

function HomeRedirect() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="route-loading" role="status">
        Dang kiem tra phien dang nhap...
      </div>
    );
  }

  return <Navigate to={isAuthenticated ? "/courses" : "/login"} replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<LoginPage />} />

      <Route element={<AppLayout />}>
        <Route path="/courses" element={<CoursesPage />} />
      </Route>

      <Route
        path="/register-course"
        element={
          <ProtectedRoute requiredRole="STUDENT">
            <RegisterCoursePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-registrations"
        element={
          <ProtectedRoute requiredRole="STUDENT">
            <MyRegistrationsPage />
          </ProtectedRoute>
        }
      />

      <Route
        element={
          <RoleProtectedRoute role="ADMIN">
            <AppLayout />
          </RoleProtectedRoute>
        }
      >
        <Route path="/admin/courses" element={<AdminCoursesPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;