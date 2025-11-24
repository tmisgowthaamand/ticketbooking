import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Default user ID for demo
const DEFAULT_USER_ID = 'user_demo123';

export const getUserId = () => {
  return localStorage.getItem('userId') || DEFAULT_USER_ID;
};

export const setUserId = (userId) => {
  localStorage.setItem('userId', userId);
};

// Location APIs
export const getLocations = async () => {
  try {
    const response = await axios.get(`${API}/locations`);
    return response.data.locations;
  } catch (error) {
    console.error('Error fetching locations:', error);
    throw error;
  }
};

// Route APIs
export const searchRoutes = async (from, to) => {
  try {
    const response = await axios.post(`${API}/routes/search`, null, {
      params: { from_location: from, to_location: to }
    });
    return response.data.routes;
  } catch (error) {
    console.error('Error searching routes:', error);
    throw error;
  }
};

// Ticket APIs
export const bookTicket = async (ticketData) => {
  try {
    const userId = getUserId();
    const response = await axios.post(`${API}/tickets/book`, {
      userId,
      ...ticketData
    });
    return response.data;
  } catch (error) {
    console.error('Error booking ticket:', error);
    throw error;
  }
};

export const getUserTickets = async () => {
  try {
    const userId = getUserId();
    const response = await axios.get(`${API}/tickets/user/${userId}`);
    return response.data.tickets;
  } catch (error) {
    console.error('Error fetching user tickets:', error);
    throw error;
  }
};

export const getTicket = async (ticketId) => {
  try {
    const response = await axios.get(`${API}/tickets/${ticketId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching ticket:', error);
    throw error;
  }
};

// Smart Services APIs
export const paySmartService = async (paymentData) => {
  try {
    const userId = getUserId();
    const response = await axios.post(`${API}/smart-services/pay`, {
      userId,
      ...paymentData
    });
    return response.data;
  } catch (error) {
    console.error('Error paying smart service:', error);
    throw error;
  }
};

export const getPaymentHistory = async () => {
  try {
    const userId = getUserId();
    const response = await axios.get(`${API}/smart-services/history/${userId}`);
    return response.data.payments;
  } catch (error) {
    console.error('Error fetching payment history:', error);
    throw error;
  }
};

// User APIs
export const getUser = async () => {
  try {
    const userId = getUserId();
    const response = await axios.get(`${API}/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

export const updateUser = async (userData) => {
  try {
    const userId = getUserId();
    const response = await axios.put(`${API}/user/${userId}`, userData);
    return response.data;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

export const createUser = async (userData) => {
  try {
    const response = await axios.post(`${API}/user/create`, userData);
    setUserId(response.data.userId);
    return response.data;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};