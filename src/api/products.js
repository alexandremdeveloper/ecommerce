import axios from 'axios';

const API_URL = 'http://localhost:3000/products'; // Troque pela sua URL

export const fetchProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};


