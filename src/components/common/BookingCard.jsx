import { Link } from 'react-router-dom';
import { formatDate, calculateNights, formatCurrency } from '../../utils/helpers.jsx';
import { BOOKING_STATUS } from '../../utils/constants.jsx';

const BookingCard = ({ booking, onCancel }) => {
  const nights = calculateNights(booking.checkInDate, booking.checkOutDate);

  return (
    <article className="booking-card">
      <div className="booking-card-head">
        <div>
          <h3>{booking.room?.name || 'Room'}</h3>
          <p>ID: {booking.id}</p>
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
          <strong>{nights}</strong>
        </div>
        <div>
          <span>Total</span>
          <strong>{formatCurrency(booking.totalPrice)}</strong>
        </div>
      </div>

      <div className="card-actions">
        <Link to={`/booking/${booking.id}`} className="btn-ghost">
          View Details
        </Link>
        {booking.status === BOOKING_STATUS.CONFIRMED && (
          <button type="button" onClick={() => onCancel && onCancel(booking.id)} className="danger-button">
            Cancel
          </button>
        )}
      </div>
    </article>
  );
};

export default BookingCard;
