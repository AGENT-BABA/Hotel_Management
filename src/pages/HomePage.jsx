import { Link } from 'react-router-dom';
import Header from '../components/common/Header.jsx';
import Footer from '../components/common/Footer.jsx';

const HomePage = () => {
  const features = [
    {
      icon: '01',
      title: 'Wide Selection',
      description: 'Curated rooms across business stays, city breaks, and quiet weekend escapes.',
    },
    {
      icon: '$',
      title: 'Smart Pricing',
      description: 'Clear nightly rates, polished deals, and no visual clutter during decisions.',
    },
    {
      icon: 'OK',
      title: 'Secure Booking',
      description: 'Trust-first booking flows with calm contrast and confident action states.',
    },
    {
      icon: '24',
      title: 'Instant Confirmation',
      description: 'Fast confirmations that keep every stay feeling organized from the first click.',
    },
  ];

  const popularRooms = [
    {
      id: 1,
      name: 'Deluxe Room',
      price: 150,
      label: 'King',
      features: ['Free WiFi', 'AC', 'City View'],
    },
    {
      id: 2,
      name: 'Signature Suite',
      price: 250,
      label: 'Suite',
      features: ['Jacuzzi', 'Lounge', 'Breakfast'],
    },
    {
      id: 3,
      name: 'Standard Room',
      price: 80,
      label: 'Cozy',
      features: ['Free WiFi', 'AC', 'Workspace'],
    },
  ];

  return (
    <div className="site-shell">
      <Header />

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Premium hotel booking</span>
            <h1 className="hero-title">
              Find your perfect <span>hotel stay</span>.
            </h1>
            <p className="hero-subtitle">
              Compare polished rooms, clear prices, and secure bookings in a calmer,
              more premium HotelHub experience.
            </p>
            <div className="hero-actions">
              <Link to="/rooms" className="btn-secondary">Explore Rooms</Link>
              <Link to="/register" className="btn-primary">Get Started</Link>
            </div>
          </div>

          <div className="hero-panel" aria-hidden="true">
            <div className="booking-orbit">
              <div className="orbit-card orbit-card-main">
                <span>Tonight's pick</span>
                <strong>Ocean View Suite</strong>
                <small>King bed · breakfast · late checkout</small>
              </div>
              <div className="orbit-card orbit-card-price">
                <span>From</span>
                <strong>$250</strong>
                <small>per night</small>
              </div>
            </div>
            <div className="floating-stat one">
              <strong>4.9</strong>
              <span>guest rating</span>
            </div>
            <div className="floating-stat two">
              <strong>250+</strong>
              <span>curated stays</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-max">
          <div className="section-heading">
            <h2>Why Choose Us?</h2>
            <p>Premium booking should feel fast, trustworthy, and visually calm.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-max">
          <div className="section-heading">
            <h2>Popular Rooms</h2>
            <p>Handpicked options with warmer surfaces, sharper spacing, and clearer actions.</p>
          </div>
          <div className="rooms-grid">
            {popularRooms.map((room) => (
              <article key={room.id} className="room-card">
                <div className="room-visual">
                  <span className="room-symbol">{room.label}</span>
                </div>
                <div className="room-body">
                  <div className="room-title-row">
                    <h3>{room.name}</h3>
                    <span className="price-pill">${room.price}/night</span>
                  </div>
                  <p>Starting from</p>
                  <div className="amenity-row">
                    {room.features.map((feature) => (
                      <span key={feature} className="amenity-chip">{feature}</span>
                    ))}
                  </div>
                  <Link to="/rooms" className="btn-primary">View Details</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '42px' }}>
            <Link to="/rooms" className="btn-secondary">Explore All Rooms</Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container-max">
          <h2>Ready to book your stay?</h2>
          <p>Create an account and move from browsing to confirmed in a few clean steps.</p>
          <Link to="/register" className="btn-secondary">Create Free Account</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
