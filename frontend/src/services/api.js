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

// Clients API
export const clientsAPI = {
  getClients: async () => {
    const response = await apiClient.get('/clients');
    return response.data;
  },
  
  createClient: async (clientData) => {
    const response = await apiClient.post('/clients', clientData);
    return response.data;
  },
  
  getClient: async (clientId) => {
    const response = await apiClient.get(`/clients/${clientId}`);
    return response.data;
  },
  
  updateClient: async (clientId, clientData) => {
    const response = await apiClient.put(`/clients/${clientId}`, clientData);
    return response.data;
  },
  
  deleteClient: async (clientId) => {
    const response = await apiClient.delete(`/clients/${clientId}`);
    return response.data;
  }
};

// Estimates API
export const estimatesAPI = {
  getEstimates: async () => {
    const response = await apiClient.get('/estimates');
    return response.data;
  },
  
  createEstimate: async (estimateData) => {
    const response = await apiClient.post('/estimates', estimateData);
    return response.data;
  },
  
  getEstimate: async (estimateId) => {
    const response = await apiClient.get(`/estimates/${estimateId}`);
    return response.data;
  },
  
  updateEstimate: async (estimateId, estimateData) => {
    const response = await apiClient.put(`/estimates/${estimateId}`, estimateData);
    return response.data;
  },
  
  deleteEstimate: async (estimateId) => {
    const response = await apiClient.delete(`/estimates/${estimateId}`);
    return response.data;
  }
};

// Tips (Client Gratuities) API
export const tipsAPI = {
  getTips: async () => {
    const response = await apiClient.get('/tips');
    return response.data;
  },
  
  createTip: async (tipData) => {
    const response = await apiClient.post('/tips', tipData);
    return response.data;
  },
  
  getTip: async (tipId) => {
    const response = await apiClient.get(`/tips/${tipId}`);
    return response.data;
  },
  
  updateTip: async (tipId, tipData) => {
    const response = await apiClient.put(`/tips/${tipId}`, tipData);
    return response.data;
  },
  
  deleteTip: async (tipId) => {
    const response = await apiClient.delete(`/tips/${tipId}`);
    return response.data;
  },
  
  getTipStats: async () => {
    const response = await apiClient.get('/tips/stats/summary');
    return response.data;
  }
};

export default apiClient;