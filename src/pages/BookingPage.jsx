import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createBooking } from '../services/bookingService.jsx';
import { validateBookingForm } from '../utils/validators.jsx';
import { calculateNights, formatCurrency, formatDate } from '../utils/helpers.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Header from '../components/common/Header.jsx';
import Footer from '../components/common/Footer.jsx';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const room = location.state?.room;

  const [formData, setFormData] = useState({
    roomId: room?.id || '',
    checkInDate: '',
    checkOutDate: '',
    guests: 1,
    specialRequests: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const nights = formData.checkInDate && formData.checkOutDate
    ? calculateNights(formData.checkInDate, formData.checkOutDate)
    : 0;
  const totalPrice = room ? room.pricePerNight * nights : 0;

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

    const validationErrors = validateBookingForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsLoading(true);
      const bookingData = {
        roomId: formData.roomId,
        userId: user?.id,
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate,
        numberOfGuests: formData.guests,
        totalPrice,
        specialRequests: formData.specialRequests,
      };

      const response = await createBooking(bookingData);
      setBookingDetails(response.booking);
      setBookingSuccess(true);
    } catch (error) {
      setApiError(error.message || 'Booking failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!room) {
    return (
      <div className="site-shell">
        <Header />
        <main className="dashboard-page">
          <div className="empty-card">
            <h1>Room not selected</h1>
            <p>Choose a room before starting the booking flow.</p>
            <button type="button" onClick={() => navigate('/rooms')} className="btn-primary compact-button">
              Go to Rooms
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="site-shell">
      <Header />

      <main className="booking-page">
        <section className="dashboard-hero">
          <div>
            <span className="eyebrow">Secure booking</span>
            <h1>{bookingSuccess ? 'Booking Confirmed' : 'Complete Your Booking'}</h1>
            <p>{bookingSuccess ? 'Your stay is confirmed and ready to review.' : 'Choose your dates, confirm guests, and review the total before booking.'}</p>
          </div>
          <div className="dashboard-hero-card">
            <span>Selected room</span>
            <strong>{room.name}</strong>
            <small>{formatCurrency(room.pricePerNight)} per night</small>
          </div>
        </section>

        {bookingSuccess ? (
          <section className="success-panel">
            <div className="success-mark">OK</div>
            <h2>Booking Confirmed</h2>
            <p>Your reservation has been created successfully.</p>

            <div className="booking-detail-grid success-grid">
              <div>
                <span>Booking ID</span>
                <strong>{bookingDetails?.id}</strong>
              </div>
              <div>
                <span>Room</span>
                <strong>{room.name}</strong>
              </div>
              <div>
                <span>Check-in</span>
                <strong>{formatDate(bookingDetails?.checkInDate)}</strong>
              </div>
              <div>
                <span>Check-out</span>
                <strong>{formatDate(bookingDetails?.checkOutDate)}</strong>
              </div>
              <div>
                <span>Nights</span>
                <strong>{nights}</strong>
              </div>
              <div>
                <span>Total Amount</span>
                <strong>{formatCurrency(totalPrice)}</strong>
              </div>
            </div>

            <div className="card-actions centered-actions">
              <button type="button" onClick={() => navigate('/user-dashboard')} className="btn-primary">
                View My Bookings
              </button>
              <button type="button" onClick={() => navigate('/')} className="btn-ghost">
                Back to Home
              </button>
            </div>
          </section>
        ) : (
          <section className="booking-grid">
            <div className="dashboard-panel">
              <div className="panel-body">
                <div className="panel-heading">
                  <h2>Stay Details</h2>
                  <p>Dates and guest count are required to calculate the final amount.</p>
                </div>

                {apiError && <div className="error-alert">{apiError}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                  <div className="auth-two-col">
                    <div className="form-field">
                      <label htmlFor="checkInDate">Check-in Date</label>
                      <input
                        id="checkInDate"
                        name="checkInDate"
                        type="date"
                        value={formData.checkInDate}
                        onChange={handleChange}
                        className={errors.checkInDate ? 'field-error' : ''}
                      />
                      {errors.checkInDate && <p className="form-error">{errors.checkInDate}</p>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="checkOutDate">Check-out Date</label>
                      <input
                        id="checkOutDate"
                        name="checkOutDate"
                        type="date"
                        value={formData.checkOutDate}
                        onChange={handleChange}
                        className={errors.checkOutDate ? 'field-error' : ''}
                      />
                      {errors.checkOutDate && <p className="form-error">{errors.checkOutDate}</p>}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="guests">Number of Guests</label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className={errors.guests ? 'field-error' : ''}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.guests && <p className="form-error">{errors.guests}</p>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="specialRequests">Special Requests</label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      rows="5"
                      placeholder="High floor, late checkout, allergy notes..."
                    />
                  </div>

                  <button type="submit" disabled={isLoading} className="btn-primary auth-submit">
                    {isLoading ? 'Processing...' : 'Confirm Booking'}
                  </button>
                </form>
              </div>
            </div>

            <aside className="summary-card">
              <div className="room-visual summary-visual">
                <span className="room-symbol">{room.type || 'Room'}</span>
              </div>
              <h2>Booking Summary</h2>
              <p>{room.description}</p>

              <div className="room-meta">
                {formData.checkInDate && (
                  <div className="meta-line">
                    <span>Check-in</span>
                    <strong>{formatDate(formData.checkInDate)}</strong>
                  </div>
                )}
                {formData.checkOutDate && (
                  <div className="meta-line">
                    <span>Check-out</span>
                    <strong>{formatDate(formData.checkOutDate)}</strong>
                  </div>
                )}
                <div className="meta-line">
                  <span>Guests</span>
                  <strong>{formData.guests}</strong>
                </div>
                <div className="meta-line">
                  <span>Price per night</span>
                  <strong>{formatCurrency(room.pricePerNight)}</strong>
                </div>
                <div className="meta-line">
                  <span>Nights</span>
                  <strong>{nights}</strong>
                </div>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <strong>{formatCurrency(totalPrice)}</strong>
              </div>
            </aside>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BookingPage;
