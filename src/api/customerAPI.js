import fetchWithAuth from '../utils/apiAthurization';
import { API_CONFIG } from '../utils/api-config';


export const getCustomers = async () => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}/admin/getAllCustomers`, 'GET');
    return response;
  } catch (error) {
    throw new Error('Failed to fetch Customers');
  }
};


export const viewCustomer = async (id) => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}customers/${id}`, 'GET');
    return response;
  } catch (error) {
    console.error('Error in view Customer:', error);
    throw error;
  }
};
