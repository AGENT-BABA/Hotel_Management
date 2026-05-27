import { useState, useEffect } from 'react';
import Header from '../common/Header.jsx';
import Footer from '../common/Footer.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { getUserBookings } from '../../services/bookingService.jsx';
import { formatDate, calculateNights, formatCurrency } from '../../utils/helpers.jsx';
import { BOOKING_STATUS } from '../../utils/constants.jsx';

const UserDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [user?.id]);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      const response = await getUserBookings(user?.id);
      setBookings(response.bookings || []);
    } catch (err) {
      setError(err.message || 'Failed to load bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === 'all') return true;
    return booking.status === activeTab;
  });

  const stats = [
    { label: 'Total Bookings', value: bookings.length, tone: 'blue' },
    { label: 'Confirmed', value: bookings.filter((b) => b.status === BOOKING_STATUS.CONFIRMED).length, tone: 'teal' },
    { label: 'Pending', value: bookings.filter((b) => b.status === BOOKING_STATUS.PENDING).length, tone: 'gold' },
    { label: 'Completed', value: bookings.filter((b) => b.status === BOOKING_STATUS.COMPLETED).length, tone: 'dark' },
  ];

  const tabs = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];

  return (
    <div className="site-shell">
      <Header />

      <main className="dashboard-page">
        <section className="dashboard-hero">
          <div>
            <span className="eyebrow">Guest workspace</span>
            <h1>My Bookings</h1>
            <p>Track reservations, check dates, and manage your upcoming HotelHub stays.</p>
          </div>
          <div className="dashboard-hero-card">
            <span>Signed in as</span>
            <strong>{user?.name || `${user?.firstName || 'Guest'} ${user?.lastName || ''}`}</strong>
            <small>{user?.email || 'HotelHub guest account'}</small>
          </div>
        </section>

        <section className="metric-grid user-metrics">
          {stats.map((stat) => (
            <article key={stat.label} className={`metric-card metric-${stat.tone}`}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <small>Reservation status</small>
            </article>
          ))}
        </section>

        <section className="dashboard-panel">
          <div className="tab-bar" aria-label="Booking filters">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={activeTab === tab ? 'tab-button is-active' : 'tab-button'}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="panel-body">
            {isLoading ? (
              <div className="loader-wrap">
                <div className="loading-spinner" />
                <p>Loading bookings...</p>
              </div>
            ) : error ? (
              <div className="error-alert">{error}</div>
            ) : filteredBookings.length === 0 ? (
              <div className="empty-card">
                <h2>No bookings found</h2>
                <p>Reservations matching this status will appear here.</p>
              </div>
            ) : (
              <div className="booking-list">
                {filteredBookings.map((booking) => (
                  <article key={booking.id} className="booking-card">
                    <div className="booking-card-head">
                      <div>
                        <h3>{booking.room?.name || 'Room'}</h3>
                        <p>Booking ID: {booking.id}</p>
                      </div>
                      <span className={`status-pill status-${booking.status}`}>{booking.status}</span>
                    </div>

                    <div className="booking-detail-grid">
                      <div>
                        <span>Check-in</span>
                        <strong>{formatDate(booking.checkInDate)}</strong>
                      </div>
                      <div>
                        <span>Check-out</span>
                        <strong>{formatDate(booking.checkOutDate)}</strong>
                      </div>
                      <div>
                        <span>Nights</span>
                        <strong>{calculateNights(booking.checkInDate, booking.checkOutDate)}</strong>
                      </div>
                      <div>
                        <span>Total</span>
                        <strong>{formatCurrency(booking.totalPrice)}</strong>
                      </div>
                    </div>

                    <div className="card-actions">
                      <button type="button" className="btn-ghost">View Details</button>
                      {booking.status === BOOKING_STATUS.CONFIRMED && (
                        <button type="button" className="danger-button">Cancel Booking</button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default UserDashboard;
