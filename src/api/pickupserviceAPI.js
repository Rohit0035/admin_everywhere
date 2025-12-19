import fetchWithAuth from '../utils/apiAthurization';
import { API_CONFIG } from '../utils/api-config';


export const getPickupCustomer = async () => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}/admin/getOrderByQuery`, 'POST', {}, 'json');
    return response;
  } catch (error) {
    throw new Error('Failed to fetch PickupCustomer');
  }
};


export const viewPickupCustomer = async (id) => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}pickupcustomers/${id}`, 'GET');
    return response;
  } catch (error) {
    console.error('Error in view Pickup Customer:', error);
    throw error;
  }
};


export const deletePickupCustomer = async (id) => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}pickupcustomers/${id}`, 'DELETE');
    return response;
  } catch (error) {
    console.error('Error in delete Pickup Customer:', error);
    throw error;
  }
};



