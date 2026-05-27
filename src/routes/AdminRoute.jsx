import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { ROLES } from '../utils/constants.jsx';

const AdminRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loader-wrap">
        <div className="loading-spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  return user && user.role === ROLES.ADMIN ? children : <Navigate to="/" replace />;
};

export default AdminRoute;
