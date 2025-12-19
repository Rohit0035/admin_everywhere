// const API_BASE_URL = 'https://example.in/'

// const API_BASE_URL = 'http://localhost:4000/api/'
const API_BASE_URL = 'https://everywhere-backend.vercel.app/api'

export const API_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
  },
};


export const API_MULTIPART_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
};
