import { apiGet, apiPost, apiPut, apiDelete } from './api.jsx';
import { API_BASE_URL } from '../utils/constants.jsx';
import { demoBookings, isNetworkFailure } from './demoData.js';

// Create booking
export const createBooking = async (bookingData) => {
  try {
    const response = await apiPost('/bookings', bookingData);
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      return {
        booking: {
          id: `BK-${Date.now()}`,
          ...bookingData,
          status: 'confirmed',
        },
      };
    }

    throw error;
  }
};

// Get all bookings (Admin only)
export const getAllBookings = async (filters = {}) => {
  try {
    let url = '/bookings';
    const params = new URLSearchParams();

    if (filters.status) params.append('status', filters.status);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    if (filters.userId) params.append('userId', filters.userId);

    if (params.toString()) {
      url += '?' + params.toString();
    }

    const response = await apiGet(url);
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      let bookings = [...demoBookings];
      if (filters.status) bookings = bookings.filter((booking) => booking.status === filters.status);
      if (filters.userId) bookings = bookings.filter((booking) => String(booking.user?.id) === String(filters.userId));
      return { bookings };
    }

    throw error;
  }
};

// Get user bookings
export const getUserBookings = async (userId) => {
  try {
    const response = await apiGet(`/bookings/user/${userId}`);
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      return {
        bookings: demoBookings.filter((booking) => String(booking.user?.id) === String(userId)),
      };
    }

    throw error;
  }
};

// Get booking by ID
export const getBookingById = async (bookingId) => {
  try {
    const response = await apiGet(`/bookings/${bookingId}`);
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      const booking = demoBookings.find((item) => String(item.id) === String(bookingId));
      if (booking) return { booking };
    }

    throw error;
  }
};

// Update booking
export const updateBooking = async (bookingId, bookingData) => {
  try {
    const response = await apiPut(`/bookings/${bookingId}`, bookingData);
    return response;
  } catch (error) {
    throw error;
  }
};

// Cancel booking
export const cancelBooking = async (bookingId, reason = '') => {
  try {
    const response = await apiPost(`/bookings/${bookingId}/cancel`, { reason });
    return response;
  } catch (error) {
    throw error;
  }
};

// Get booking statistics (Admin only)
export const getBookingStats = async () => {
  try {
    const response = await apiGet('/bookings/stats');
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      return {
        totalBookings: demoBookings.length,
        activeBookings: demoBookings.filter((booking) => booking.status === 'confirmed').length,
      };
    }

    throw error;
  }
};

// Export booking as PDF
export const exportBookingPDF = async (bookingId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}/export`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to export booking');
    }

    const blob = await response.blob();
    return blob;
  } catch (error) {
    throw error;
  }
};
