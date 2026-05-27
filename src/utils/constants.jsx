// API Endpoints
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  VERIFY_TOKEN: '/auth/verify',

  // Rooms
  GET_ROOMS: '/rooms',
  GET_ROOM_BY_ID: '/rooms/:id',
  CREATE_ROOM: '/rooms',
  UPDATE_ROOM: '/rooms/:id',
  DELETE_ROOM: '/rooms/:id',

  // Bookings
  GET_BOOKINGS: '/bookings',
  GET_USER_BOOKINGS: '/bookings/user/:userId',
  CREATE_BOOKING: '/bookings',
  UPDATE_BOOKING: '/bookings/:id',
  CANCEL_BOOKING: '/bookings/:id/cancel',
  GET_BOOKING_BY_ID: '/bookings/:id',

  // Payments
  PROCESS_PAYMENT: '/payments/process',
  GET_PAYMENT_HISTORY: '/payments/history',
  GET_PAYMENT_BY_ID: '/payments/:id',

  // Users
  GET_USERS: '/users',
  GET_USER_PROFILE: '/users/profile',
  UPDATE_USER_PROFILE: '/users/profile',
  GET_USER_BY_ID: '/users/:id',
};

// User Roles
export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

// Booking Status
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

// Room Types
export const ROOM_TYPES = [
  { value: 'single', label: 'Single Room' },
  { value: 'double', label: 'Double Room' },
  { value: 'suite', label: 'Suite' },
  { value: 'deluxe', label: 'Deluxe' },
];

// Messages
export const MESSAGES = {
  SUCCESS: 'Operation completed successfully',
  ERROR: 'An error occurred. Please try again.',
  LOADING: 'Loading...',
  UNAUTHORIZED: 'You are not authorized to access this page',
  INVALID_CREDENTIALS: 'Invalid email or password',
  BOOKING_SUCCESS: 'Booking created successfully',
  PAYMENT_SUCCESS: 'Payment processed successfully',
  PAYMENT_FAILED: 'Payment failed. Please try again.',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'authToken',
  USER: 'user',
  REMEMBER_ME: 'rememberMe',
};
