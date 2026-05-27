import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../../services/authService.jsx';
import { validateRegisterForm } from '../../utils/validators.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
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

    const validationErrors = validateRegisterForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsLoading(true);
      const response = await registerUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });
      login(response.user, response.token);
      navigate('/user-dashboard');
    } catch (error) {
      setApiError(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="site-shell">
      <Header />

      <main className="auth-page">
        <section className="auth-art" aria-hidden="true">
          <span className="eyebrow">Join HotelHub</span>
          <h1>Start booking stays that feel sorted.</h1>
          <p>Create your account for faster checkout, saved booking details, and cleaner travel planning.</p>
          <div className="auth-preview-card">
            <span>Account benefit</span>
            <strong>Faster booking</strong>
            <small>Saved profile · secure flow · instant confirmation</small>
          </div>
        </section>

        <section className="auth-card" aria-labelledby="register-title">
          <div className="auth-heading">
            <span className="auth-kicker">Create profile</span>
            <h2 id="register-title">Create Account</h2>
            <p>Join us and start booking hotels.</p>
          </div>

          {apiError && (
            <div className="error-alert">
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-two-col">
              <div className="form-field">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? 'field-error' : ''}
                  placeholder="John"
                />
                {errors.firstName && <p className="form-error">{errors.firstName}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? 'field-error' : ''}
                  placeholder="Doe"
                />
                {errors.lastName && <p className="form-error">{errors.lastName}</p>}
              </div>
            </div>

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
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'field-error' : ''}
                placeholder="+1 (555) 123-4567"
              />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>

            <div className="auth-two-col">
              <div className="form-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'field-error' : ''}
                  placeholder="Create password"
                />
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={errors.confirmPassword ? 'field-error' : ''}
                  placeholder="Confirm password"
                />
                {errors.confirmPassword && <p className="form-error">{errors.confirmPassword}</p>}
              </div>
            </div>

            <button type="submit" disabled={isLoading} className="btn-primary auth-submit">
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default RegisterPage;
