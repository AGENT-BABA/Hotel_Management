import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROLES } from '../../utils/constants.jsx';

const Header = () => {
  const { user, isAuth, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="nav-shell">
      <nav className="nav-inner" aria-label="Primary navigation">
        <Link to="/" className="brand-mark" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">H</span>
          <span>HotelHub</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/rooms" className="nav-link">Rooms</Link>

          {isAuth ? (
            <>
              {user?.role === ROLES.ADMIN && (
                <Link to="/admin-dashboard" className="nav-link">Admin</Link>
              )}
              <Link to="/user-dashboard" className="nav-link">Bookings</Link>
              <span className="nav-link">{user?.name || 'Guest'}</span>
              <button type="button" onClick={handleLogout} className="btn-ghost">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-cta">Register</Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? 'X' : '='}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="mobile-menu animate-slideDown">
          <Link to="/" onClick={closeMenu} className="nav-link">Home</Link>
          <Link to="/rooms" onClick={closeMenu} className="nav-link">Rooms</Link>
          {isAuth ? (
            <>
              {user?.role === ROLES.ADMIN && (
                <Link to="/admin-dashboard" onClick={closeMenu} className="nav-link">Admin</Link>
              )}
              <Link to="/user-dashboard" onClick={closeMenu} className="nav-link">Bookings</Link>
              <button type="button" onClick={handleLogout} className="btn-ghost">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu} className="nav-link">Login</Link>
              <Link to="/register" onClick={closeMenu} className="nav-cta">Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
