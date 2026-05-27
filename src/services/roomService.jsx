import { apiGet, apiPost, apiPut, apiDelete } from './api.jsx';
import { demoRooms, isNetworkFailure } from './demoData.js';

// Get all rooms
export const getAllRooms = async (filters = {}) => {
  try {
    let url = '/rooms';
    const params = new URLSearchParams();

    if (filters.type) params.append('type', filters.type);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.capacity) params.append('capacity', filters.capacity);

    if (params.toString()) {
      url += '?' + params.toString();
    }

    const response = await apiGet(url);
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      let rooms = [...demoRooms];
      if (filters.type) rooms = rooms.filter((room) => room.type === filters.type);
      if (filters.maxPrice) rooms = rooms.filter((room) => room.pricePerNight <= filters.maxPrice);
      if (filters.minPrice) rooms = rooms.filter((room) => room.pricePerNight >= filters.minPrice);
      if (filters.capacity) rooms = rooms.filter((room) => room.capacity >= filters.capacity);
      return { rooms };
    }

    throw error;
  }
};

// Get room by ID
export const getRoomById = async (roomId) => {
  try {
    const response = await apiGet(`/rooms/${roomId}`);
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      const room = demoRooms.find((item) => String(item.id) === String(roomId));
      if (room) return { room };
    }

    throw error;
  }
};

// Create room (Admin only)
export const createRoom = async (roomData) => {
  try {
    const response = await apiPost('/rooms', roomData);
    return response;
  } catch (error) {
    throw error;
  }
};

// Update room (Admin only)
export const updateRoom = async (roomId, roomData) => {
  try {
    const response = await apiPut(`/rooms/${roomId}`, roomData);
    return response;
  } catch (error) {
    throw error;
  }
};

// Delete room (Admin only)
export const deleteRoom = async (roomId) => {
  try {
    const response = await apiDelete(`/rooms/${roomId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

// Check room availability
export const checkRoomAvailability = async (roomId, checkInDate, checkOutDate) => {
  try {
    const response = await apiGet(
      `/rooms/${roomId}/availability?checkIn=${checkInDate}&checkOut=${checkOutDate}`
    );
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      return { available: true };
    }

    throw error;
  }
};

// Get available rooms
export const getAvailableRooms = async (checkInDate, checkOutDate, filters = {}) => {
  try {
    let url = `/rooms/available?checkIn=${checkInDate}&checkOut=${checkOutDate}`;

    if (filters.type) url += `&type=${filters.type}`;
    if (filters.maxPrice) url += `&maxPrice=${filters.maxPrice}`;
    if (filters.capacity) url += `&capacity=${filters.capacity}`;

    const response = await apiGet(url);
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      let rooms = [...demoRooms];
      if (filters.type) rooms = rooms.filter((room) => room.type === filters.type);
      if (filters.maxPrice) rooms = rooms.filter((room) => room.pricePerNight <= filters.maxPrice);
      if (filters.capacity) rooms = rooms.filter((room) => room.capacity >= filters.capacity);
      return { rooms };
    }

    throw error;
  }
};
