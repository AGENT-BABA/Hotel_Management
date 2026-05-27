import { apiPost, apiGet } from './api.jsx';
import { STORAGE_KEYS } from '../utils/constants.jsx';
import { demoUsers, isNetworkFailure } from './demoData.js';

// Login user
export const loginUser = async (email, password) => {
  try {
    const response = await apiPost('/auth/login', { email, password });
    
    // Store token and user info
    if (response.token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user));
    }
    
    return response;
  } catch (error) {
    if (isNetworkFailure(error)) {
      const demoUser = demoUsers.find(
        (user) => user.email === email && user.password === password
      );

      if (demoUser) {
        const { password: _password, ...safeUser } = demoUser;
        const response = {
          token: `demo-token-${safeUser.role}`,
          user: safeUser,
        };
        localStorage.setItem(STORAGE_KEYS.TOKEN, response.token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user));
        return response;
      }
    }

    throw error;
  }
};

// Register user
export const registerUser = async (userData) => {
  try {
    const response = await apiPost('/auth/register', userData);
    
    // Auto-login after registration
    if (response.token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user));
    }
    
    return response;
  } catch (error) {
    throw error;
  }
};

// Logout user
export const logoutUser = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    return true;
  } catch (error) {
    throw error;
  }
};

// Verify token
export const verifyToken = async () => {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token?.startsWith('demo-token-')) {
      return { valid: true };
    }

    const response = await apiGet('/auth/verify');
    return response;
  } catch (error) {
    // Token is invalid
    logoutUser();
    throw error;
  }
};

// Get current user
export const getCurrentUser = () => {
  const user = localStorage.getItem(STORAGE_KEYS.USER);
  return user ? JSON.parse(user) : null;
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem(STORAGE_KEYS.TOKEN);
};

// Get auth token
export const getAuthToken = () => {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
};
