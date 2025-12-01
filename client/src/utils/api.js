import axios from "axios";

const API_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Auth API calls
export const authAPI = {
  register: (userData) => api.post("/auth/register", userData),
  login: (userData) => api.post("/auth/login", userData),
  logout: () => api.post("/auth/logout"),
};

// Gigs API calls
export const gigsAPI = {
  getGigs: (query) => api.get(`/gigs${query}`),
  getGig: (id) => api.get(`/gigs/single/${id}`),
  createGig: (gigData) => api.post("/gigs", gigData),
  deleteGig: (id) => api.delete(`/gigs/${id}`),
};

// Orders API calls
export const ordersAPI = {
  getOrders: () => api.get("/orders"),
  createOrder: (payload) => api.post(`/orders/cash`, payload),
  confirmOrder: (id) => api.put(`/orders/${id}`),
  deleteOrder: (id) => api.delete(`/orders/${id}`),
};

// Messages API calls
export const messagesAPI = {
  getMessages: (id) => api.get(`/messages/${id}`),
  createMessage: (messageData) => api.post("/messages", messageData),
};

// Conversations API calls
export const conversationsAPI = {
  getConversations: () => api.get("/conversations"),
  getSingleConversation: (id) => api.get(`/conversations/single/${id}`),
  createConversation: (conversationData) => api.post("/conversations", conversationData),
  updateConversation: (id, update) => api.put(`/conversations/${id}`, update),
};

// Reviews API calls
export const reviewsAPI = {
  getReviews: (gigId) => api.get(`/reviews/${gigId}`),
  createReview: (reviewData) => api.post("/reviews", reviewData),
  deleteReview: (id) => api.delete(`/reviews/${id}`),
};

export default api;
