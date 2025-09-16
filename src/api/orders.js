import axios from 'axios';

const API_URL = 'https://seu-backend.com/api/orders'; // Troque pela sua URL

export const createOrder = async (orderData) => {
  const response = await axios.post(API_URL, orderData);
  return response.data;
};