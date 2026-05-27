import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllRooms } from '../services/roomService.jsx';
import { formatCurrency } from '../utils/helpers.jsx';
import { ROOM_TYPES } from '../utils/constants.jsx';
import Header from '../components/common/Header.jsx';
import Footer from '../components/common/Footer.jsx';

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    checkInDate: '',
    checkOutDate: '',
    type: '',
    maxPrice: 5000,
    capacity: 0,
  });

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setIsLoading(true);
      const response = await getAllRooms();
      setRooms(response.rooms || []);
      setFilteredRooms(response.rooms || []);
    } catch (err) {
      setError(err.message || 'Failed to load rooms');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = {
      ...filters,
      [name]: name === 'maxPrice' || name === 'capacity' ? parseInt(value) : value,
    };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (currentFilters) => {
    let filtered = rooms;

    if (currentFilters.type) {
      filtered = filtered.filter((room) => room.type === currentFilters.type);
    }

    if (currentFilters.maxPrice) {
      filtered = filtered.filter((room) => room.pricePerNight <= currentFilters.maxPrice);
    }

    if (currentFilters.capacity) {
      filtered = filtered.filter((room) => room.capacity >= currentFilters.capacity);
    }

    setFilteredRooms(filtered);
  };

  const resetFilters = () => {
    setFilters({
      checkInDate: '',
      checkOutDate: '',
      type: '',
      maxPrice: 5000,
      capacity: 0,
    });
    setFilteredRooms(rooms);
  };

  return (
    <div className="rooms-page">
      <Header />

      <section className="page-hero">
        <div className="container-max">
          <span className="eyebrow">Rooms and suites</span>
          <h1>Available Rooms</h1>
          <p>Browse polished stays with clear filters, confident prices, and smoother booking actions.</p>
        </div>
      </section>

      <main className="container-max">
        <div className="content-grid">
          <aside>
            <div className="filter-card">
              <h2>Refine Stay</h2>

              <div className="filter-group">
                <label htmlFor="room-type">Room Type</label>
                <select
                  id="room-type"
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                >
                  <option value="">All Types</option>
                  {ROOM_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="max-price">Max Price: {formatCurrency(filters.maxPrice)}</label>
                <input
                  id="max-price"
                  type="range"
                  name="maxPrice"
                  min="0"
                  max="5000"
                  step="50"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                />
              </div>

              <div className="filter-group">
                <label htmlFor="capacity">Minimum Capacity</label>
                <select
                  id="capacity"
                  name="capacity"
                  value={filters.capacity}
                  onChange={handleFilterChange}
                >
                  <option value="0">Any</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="4">4 People</option>
                  <option value="6">6+ People</option>
                </select>
              </div>

              <button type="button" onClick={resetFilters} className="btn-ghost">
                Reset Filters
              </button>
            </div>
          </aside>

          <section>
            {error && (
              <div className="error-alert">
                {error}
              </div>
            )}

            {isLoading ? (
              <div className="loader-wrap">
                <div className="loading-spinner" />
                <p>Loading rooms...</p>
              </div>
            ) : filteredRooms.length === 0 ? (
              <div className="empty-card">
                <h2>No matching rooms</h2>
                <p>No rooms are available for the current filters.</p>
              </div>
            ) : (
              <div className="room-list-grid">
                {filteredRooms.map((room) => (
                  <article key={room.id} className="room-card">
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
                          <span>Capacity</span>
                          <strong>{room.capacity} guests</strong>
                        </div>
                        <div className="meta-line">
                          <span>Amenities</span>
                          <strong>{room.amenities?.slice(0, 2).join(', ') || 'Included'}</strong>
                        </div>
                      </div>

                      <div className="amenity-row">
                        {room.amenities?.slice(0, 3).map((amenity) => (
                          <span key={amenity} className="amenity-chip">{amenity}</span>
                        ))}
                      </div>

                      <div className="price-action">
                        <div className="price-block">
                          <small>Price per night</small>
                          <strong>{formatCurrency(room.pricePerNight)}</strong>
                        </div>
                        <Link to="/booking" state={{ room }} className="btn-primary">
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RoomsPage;
