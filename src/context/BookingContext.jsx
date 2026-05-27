import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingData, setBookingData] = useState({
    roomId: null,
    checkInDate: null,
    checkOutDate: null,
    guests: 1,
    specialRequests: '',
  });
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateBookingData = (data) => {
    setBookingData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const resetBookingData = () => {
    setBookingData({
      roomId: null,
      checkInDate: null,
      checkOutDate: null,
      guests: 1,
      specialRequests: '',
    });
    setSelectedRoom(null);
  };

  const setError_ = (errorMsg) => {
    setError(errorMsg);
    setTimeout(() => setError(null), 5000);
  };

  const value = {
    selectedRoom,
    setSelectedRoom,
    bookingData,
    updateBookingData,
    resetBookingData,
    bookings,
    setBookings,
    isLoading,
    setIsLoading,
    error,
    setError: setError_,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};
