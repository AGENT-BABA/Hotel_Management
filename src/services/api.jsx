import { API_BASE_URL, STORAGE_KEYS } from '../utils/constants';

// Get auth token from localStorage
const getToken = () => {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
};

// Create headers with auth token
const getHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API request function
const request = async (url, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: getHeaders(),
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// GET request
export const apiGet = (url) => {
  return request(url, { method: 'GET' });
};

// POST request
export const apiPost = (url, body) => {
  return request(url, {
    method: 'POST',
    body: JSON.stringify(body),
  });
};

// PUT request
export const apiPut = (url, body) => {
  return request(url, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
};

// DELETE request
export const apiDelete = (url) => {
  return request(url, { method: 'DELETE' });
};

// PATCH request
export const apiPatch = (url, body) => {
  return request(url, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
};
