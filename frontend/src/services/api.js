import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  signup: async (userData) => {
    const response = await apiClient.post('/auth/signup', userData);
    return response.data;
  },
  
  signin: async (credentials) => {
    const response = await apiClient.post('/auth/signin', credentials);
    return response.data;
  },
  
  getMe: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },
  
  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    return response.data;
  }
};

// Coaching API
export const coachingAPI = {
  // Tips
  getTips: async () => {
    const response = await apiClient.get('/coaching/tips');
    return response.data;
  },
  
  createTip: async (tipData) => {
    const response = await apiClient.post('/coaching/tips', tipData);
    return response.data;
  },
  
  updateTip: async (tipId, tipData) => {
    const response = await apiClient.put(`/coaching/tips/${tipId}`, tipData);
    return response.data;
  },
  
  deleteTip: async (tipId) => {
    const response = await apiClient.delete(`/coaching/tips/${tipId}`);
    return response.data;
  },
  
  // Websites
  getWebsites: async () => {
    const response = await apiClient.get('/coaching/websites');
    return response.data;
  },
  
  createWebsite: async (websiteData) => {
    const response = await apiClient.post('/coaching/websites', websiteData);
    return response.data;
  },
  
  updateWebsite: async (websiteId, websiteData) => {
    const response = await apiClient.put(`/coaching/websites/${websiteId}`, websiteData);
    return response.data;
  },
  
  deleteWebsite: async (websiteId) => {
    const response = await apiClient.delete(`/coaching/websites/${websiteId}`);
    return response.data;
  },
  
  // Questions
  getQuestions: async () => {
    const response = await apiClient.get('/coaching/questions');
    return response.data;
  },
  
  createQuestion: async (questionData) => {
    const response = await apiClient.post('/coaching/questions', questionData);
    return response.data;
  },
  
  updateQuestion: async (questionId, questionData) => {
    const response = await apiClient.put(`/coaching/questions/${questionId}`, questionData);
    return response.data;
  },
  
  deleteQuestion: async (questionId) => {
    const response = await apiClient.delete(`/coaching/questions/${questionId}`);
    return response.data;
  }
};

export default apiClient;