const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-max">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <span className="brand-icon" aria-hidden="true">H</span>
              <span>HotelHub</span>
            </div>
            <p>
              Seamless hotel bookings with calm design, clear pricing, and a
              more premium travel planning experience.
            </p>
          </div>

          <div>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/rooms">Browse Rooms</a></li>
              <li><a href="/bookings">My Bookings</a></li>
              <li><a href="/register">Create Account</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Support</h3>
            <ul className="footer-links">
              <li><a href="mailto:support@hotelhub.com">Contact Us</a></li>
              <li><a href="/">FAQ</a></li>
              <li><a href="/">Terms</a></li>
              <li><a href="/">Privacy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Contact</h3>
            <ul className="footer-links">
              <li><a href="tel:+15551234567">+1 (555) 123-4567</a></li>
              <li><a href="mailto:support@hotelhub.com">support@hotelhub.com</a></li>
              <li><a href="/">123 Hotel Street</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} HotelHub. All rights reserved.</p>
          <div className="footer-links" style={{ display: 'flex', gap: '18px' }}>
            <a href="/">Privacy</a>
            <a href="/">Terms</a>
            <a href="/">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
