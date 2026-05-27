import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext.jsx';
import { BookingProvider } from '../context/BookingContext.jsx';
import { RoomProvider } from '../context/RoomContext.jsx';

// Pages
import HomePage from '../pages/HomePage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';
import RoomsPage from '../pages/RoomsPage.jsx';
import BookingPage from '../pages/BookingPage.jsx';
import UserDashboard from '../components/user/user_dashboard.jsx';
import AdminDashboard from '../components/admin/admin_dashboard.jsx';

// Routes
import ProtectedRoute from './protectedRoute.jsx';
import AdminRoute from './AdminRoute.jsx';

const AppRoute = () => {
  return (
    <Router>
      <AuthProvider>
        <RoomProvider>
          <BookingProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/rooms" element={<RoomsPage />} />

              {/* Protected User Routes */}
              <Route
                path="/booking"
                element={
                  <ProtectedRoute>
                    <BookingPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/user-dashboard"
                element={
                  <ProtectedRoute>
                    <UserDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin-dashboard"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BookingProvider>
        </RoomProvider>
      </AuthProvider>
    </Router>
  );
};

export default AppRoute;
