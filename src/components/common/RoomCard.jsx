import { formatCurrency } from '../../utils/helpers.jsx';

const RoomCard = ({ room, onBook }) => {
  const handleBook = () => {
    if (onBook) {
      onBook(room);
    }
  };

  return (
    <article className="room-card">
      <div className="room-visual">
        <span className="room-symbol">{room.type || 'Room'}</span>
      </div>

      <div className="room-body">
        <div className="room-title-row">
          <h3>{room.name}</h3>
          <span className="type-chip">{room.type}</span>
        </div>
        <p>{room.description}</p>

        <div className="room-meta">
          <div className="meta-line">
            <span>Guests</span>
            <strong>{room.capacity} people</strong>
          </div>
          <div className="meta-line">
            <span>Room Type</span>
            <strong>{room.type}</strong>
          </div>
        </div>

        {room.amenities && room.amenities.length > 0 && (
          <div className="amenity-row">
            {room.amenities.slice(0, 3).map((amenity) => (
              <span key={amenity} className="amenity-chip">{amenity}</span>
            ))}
          </div>
        )}

        <div className="price-action">
          <div className="price-block">
            <small>Starting from</small>
            <strong>{formatCurrency(room.pricePerNight)}</strong>
            <small>per night</small>
          </div>
          <button type="button" onClick={handleBook} className="btn-primary">
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
};

export default RoomCard;
