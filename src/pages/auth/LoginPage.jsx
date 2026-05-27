import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../../services/authService.jsx';
import { validateLoginForm } from '../../utils/validators.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROLES } from '../../utils/constants.jsx';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);

    const validationErrors = validateLoginForm(formData.email, formData.password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsLoading(true);
      const response = await loginUser(formData.email, formData.password);
      login(response.user, response.token);
      navigate(response.user?.role === ROLES.ADMIN ? '/admin-dashboard' : '/user-dashboard');
    } catch (error) {
      setApiError(error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="site-shell">
      <Header />

      <main className="auth-page">
        <section className="auth-art" aria-hidden="true">
          <span className="eyebrow">Welcome back</span>
          <h1>Manage your next stay with confidence.</h1>
          <p>Access bookings, saved details, and confirmed room plans from one polished dashboard.</p>
          <div className="auth-preview-card">
            <span>Next reservation</span>
            <strong>Deluxe Room</strong>
            <small>Confirmed · 2 guests · Free WiFi</small>
          </div>
        </section>

        <section className="auth-card" aria-labelledby="login-title">
          <div className="auth-heading">
            <span className="auth-kicker">HotelHub account</span>
            <h2 id="login-title">Sign In</h2>
            <p>Welcome back to HotelHub.</p>
          </div>

          {apiError && (
            <div className="error-alert">
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'field-error' : ''}
                placeholder="you@example.com"
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'field-error' : ''}
                placeholder="Enter your password"
              />
              {errors.password && <p className="form-error">{errors.password}</p>}
            </div>

            <button type="submit" disabled={isLoading} className="btn-primary auth-submit">
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>

          <div className="demo-box">
            <strong>Demo Credentials</strong>
            <span>Email: demo@hotel.com</span>
            <span>Password: password123</span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LoginPage;
