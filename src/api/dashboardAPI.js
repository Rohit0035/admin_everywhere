import fetchWithAuth from '../utils/apiAthurization';
import { API_CONFIG } from '../utils/api-config';

export const dashboardData = async () => {
    try {
      const response = await fetchWithAuth(`${API_CONFIG.baseURL}admin/dashboardData`, 'GET');
      return response;
    } catch (error) {
      throw new Error('Failed to fetch Dashboard Data');
    }
  };