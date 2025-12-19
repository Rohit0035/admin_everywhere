import fetchWithAuth from '../utils/apiAthurization';
import { API_CONFIG } from '../utils/api-config';


export const getDropCustomer = async (reqBody) => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}/admin/getOrderByQuery`, 'POST', reqBody, 'json');
    return response;
  } catch (error) {
    throw new Error('Failed to fetch Drop Customer');
  }
};

export const updateStatus = async (reqBody) => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}/admin/updateOrderStatus`, 'POST', reqBody, 'json');
    return response;
  } catch (error) {
    throw new Error('Failed to fetch Drop Customer');
  }
};


export const viewDropCustomer = async (id) => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}dropcustomers/${id}`, 'GET');
    return response;
  } catch (error) {
    console.error('Error in View DropCustomer:', error);
    throw error;
  }
};


export const deleteDropCustomer = async (id) => {
  try {
    const response = await fetchWithAuth(`${API_CONFIG.baseURL}dropcustomers/${id}`, 'DELETE');
    return response;
  } catch (error) {
    console.error('Error in delete DropCustomer:', error);
    throw error;
  }
};



// export const getUserData = async (formData) => {
//   try {
//     const response = await fetchWithAuth(`${API_CONFIG.baseURL}admin/userAdsReport`,'POST',formData);
//     return response;
//   } catch (error) {
//     throw new Error('Failed to fetch Users');
//   }
// };
