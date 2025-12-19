// authApi.js
import { API_CONFIG } from '../utils/api-config';

export const login = async (username, password) => {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}/admin/login`, {
      method: 'POST',
      headers: API_CONFIG.headers,
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Login failed');
  }
};

export const logout = async () => {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}/auth/logout`, {
      method: 'GET',
      headers: API_CONFIG.headers,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Logout failed');
  }
};

export const getUers = async () => {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}admin/user/getUsers`, {
      method: 'GET',
      headers: API_CONFIG.headers,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('data not found');
  }
};
