import axios from 'axios';

// Base API URL configuration from environment variable
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

/**
 * Execute audit for specified target URL
 * @param {string} url 
 * @returns {Promise<Object>} Report data payload
 */
export const runUrlAudit = async (url) => {
  try {
    const response = await apiClient.post('/audit', { url });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data && error.response.data.error) {
      throw error.response.data.error;
    }
    
    if (error.code === 'ECONNABORTED') {
      throw {
        code: 'TIMEOUT',
        message: 'Request timed out while waiting for server response. Please try again.',
      };
    }

    throw {
      code: 'NETWORK_ERROR',
      message: error.message || 'Unable to connect to Page Pulse backend server.',
    };
  }
};

/**
 * Fetch API server health check
 */
export const checkServerHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    return { status: 'offline', error: error.message };
  }
};
