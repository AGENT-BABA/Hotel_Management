import { apiPost, apiGet } from './api.jsx';
import { demoBookings, isNetworkFailure } from './demoData.js';

// Process payment
export const processPayment = async (paymentData) => {
  try {
    const response = await apiPost('/payments/process', {
      bookingId: paymentData.bookingId,
      amount: paymentData.amount,
      paymentMethod: paymentData.paymentMethod,
      cardDetails: paymentData.cardDetails,
    });
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      return {
        payment: {
          id: `PAY-${Date.now()}`,
          status: 'success',
          amount: paymentData.amount,
        },
      };
    }

    throw error;
  }
};

// Verify payment
export const verifyPayment = async (paymentId) => {
  try {
    const response = await apiGet(`/payments/${paymentId}/verify`);
    return response;
  } catch (error) {
    throw error;
  }
};

// Get payment history
export const getPaymentHistory = async (filters = {}) => {
  try {
    let url = '/payments/history';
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
    throw error;
  }
};

// Get payment by ID
export const getPaymentById = async (paymentId) => {
  try {
    const response = await apiGet(`/payments/${paymentId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

// Refund payment
export const refundPayment = async (paymentId, reason = '') => {
  try {
    const response = await apiPost(`/payments/${paymentId}/refund`, { reason });
    return response;
  } catch (error) {
    throw error;
  }
};

// Get revenue statistics (Admin only)
export const getRevenueStats = async () => {
  try {
    const response = await apiGet('/payments/stats/revenue');
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      return {
        totalRevenue: demoBookings.reduce((total, booking) => total + (booking.totalPrice || 0), 0),
      };
    }

    throw error;
  }
};
