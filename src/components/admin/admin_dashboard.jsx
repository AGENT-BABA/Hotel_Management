import { useState, useEffect } from 'react';
import Header from '../common/Header.jsx';
import Footer from '../common/Footer.jsx';
import { getAllBookings } from '../../services/bookingService.jsx';
import { getAllRooms } from '../../services/roomService.jsx';
import { getRevenueStats } from '../../services/paymentService.jsx';
import { formatDate, formatCurrency } from '../../utils/helpers.jsx';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    occupancyRate: 0,
    totalRooms: 0,
    activeBookings: 0,
  });
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const [bookingsResponse, roomsResponse, revenueResponse] = await Promise.all([
        getAllBookings(),
        getAllRooms(),
        getRevenueStats().catch(() => ({ totalRevenue: 0 })),
      ]);

      const bookingList = bookingsResponse.bookings || [];
      const roomList = roomsResponse.rooms || [];
      const activeBookings = bookingList.filter((booking) => booking.status === 'confirmed').length;

      setBookings(bookingList);
      setRooms(roomList);
      setStats({
        totalBookings: bookingList.length,
        totalRevenue: revenueResponse.totalRevenue || 0,
        occupancyRate: roomList.length ? Math.round((activeBookings / roomList.length) * 100) : 0,
        totalRooms: roomList.length,
        activeBookings,
      });
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Rooms', value: stats.totalRooms, tone: 'blue', detail: 'Listed inventory' },
    { label: 'Total Bookings', value: stats.totalBookings, tone: 'teal', detail: 'All reservations' },
    { label: 'Active Bookings', value: stats.activeBookings, tone: 'gold', detail: 'Confirmed stays' },
    { label: 'Occupancy Rate', value: `${stats.occupancyRate}%`, tone: 'rose', detail: 'Current booking load' },
    { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), tone: 'dark', detail: 'Demo revenue' },
  ];

  const tabs = ['overview', 'bookings', 'rooms', 'users'];

  return (
    <div className="site-shell">
      <Header />

      <main className="dashboard-page">
        <section className="dashboard-hero">
          <div>
            <span className="eyebrow">Admin workspace</span>
            <h1>Admin Dashboard</h1>
            <p>Manage rooms, monitor bookings, and keep hotel operations clear at a glance.</p>
          </div>
          <div className="dashboard-hero-card">
            <span>Today</span>
            <strong>{stats.activeBookings} active stays</strong>
            <small>{formatCurrency(stats.totalRevenue)} tracked revenue</small>
          </div>
        </section>

        {error && <div className="error-alert">{error}</div>}

        {isLoading ? (
          <div className="loader-wrap">
            <div className="loading-spinner" />
            <p>Loading dashboard...</p>
          </div>
        ) : (
          <>
            <section className="metric-grid">
              {statCards.map((stat) => (
                <article key={stat.label} className={`metric-card metric-${stat.tone}`}>
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                  <small>{stat.detail}</small>
                </article>
              ))}
            </section>

            <section className="dashboard-panel">
              <div className="tab-bar" aria-label="Admin dashboard sections">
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
                {activeTab === 'overview' && (
                  <div>
                    <div className="panel-heading">
                      <h2>Recent Bookings</h2>
                      <p>Latest reservations needing operational awareness.</p>
                    </div>
                    <div className="data-table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Booking ID</th>
                            <th>Guest</th>
                            <th>Check-in</th>
                            <th>Status</th>
                            <th>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.slice(0, 5).map((booking) => (
                            <tr key={booking.id}>
                              <td>{booking.id}</td>
                              <td>{booking.user?.firstName} {booking.user?.lastName}</td>
                              <td>{formatDate(booking.checkInDate)}</td>
                              <td><span className={`status-pill status-${booking.status}`}>{booking.status}</span></td>
                              <td>{formatCurrency(booking.totalPrice)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'bookings' && (
                  <div>
                    <div className="panel-heading">
                      <h2>All Bookings</h2>
                      <p>Review every reservation across rooms and guests.</p>
                    </div>
                    <div className="data-table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Room</th>
                            <th>Guest</th>
                            <th>Check-in</th>
                            <th>Check-out</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.map((booking) => (
                            <tr key={booking.id}>
                              <td>{booking.id}</td>
                              <td>{booking.room?.name}</td>
                              <td>{booking.user?.firstName} {booking.user?.lastName}</td>
                              <td>{formatDate(booking.checkInDate)}</td>
                              <td>{formatDate(booking.checkOutDate)}</td>
                              <td><span className={`status-pill status-${booking.status}`}>{booking.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'rooms' && (
                  <div>
                    <div className="panel-heading action-heading">
                      <div>
                        <h2>Room Inventory</h2>
                        <p>Add, edit, and maintain rooms guests can book.</p>
                      </div>
                      <button type="button" className="btn-primary compact-button">Add Room</button>
                    </div>
                    <div className="admin-room-grid">
                      {rooms.map((room) => (
                        <article key={room.id} className="admin-room-card">
                          <div className="room-title-row">
                            <h3>{room.name}</h3>
                            <span className="type-chip">{room.type}</span>
                          </div>
                          <p>{room.description}</p>
                          <div className="room-meta">
                            <div className="meta-line">
                              <span>Capacity</span>
                              <strong>{room.capacity} guests</strong>
                            </div>
                            <div className="meta-line">
                              <span>Rate</span>
                              <strong>{formatCurrency(room.pricePerNight)}/night</strong>
                            </div>
                          </div>
                          <div className="amenity-row">
                            {room.amenities?.slice(0, 3).map((amenity) => (
                              <span key={amenity} className="amenity-chip">{amenity}</span>
                            ))}
                          </div>
                          <div className="card-actions">
                            <button type="button" className="btn-ghost">Edit</button>
                            <button type="button" className="danger-button">Delete</button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'users' && (
                  <div className="empty-card">
                    <h2>User Management</h2>
                    <p>User controls are planned next: view guests, booking history, and account status.</p>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
