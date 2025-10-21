// src/utils/api.js
import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 second timeout
});

// Request interceptor for error handling
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please check your connection and try again.');
    }
    
    if (!error.response) {
      throw new Error('Network error. Please check your connection.');
    }
    
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        throw new Error(data?.message || 'Invalid request. Please check your input.');
      case 404:
        throw new Error('Resource not found.');
      case 500:
        throw new Error('Server error. Please try again later.');
      default:
        throw new Error(data?.message || 'An unexpected error occurred.');
    }
  }
);

export const consultationApi = {
  startConsultation: async (userData) => {
    const response = await api.post('/api/consultation/start', userData);
    return response.data;
  },

  getSummary: async (consultationId) => {
    const response = await api.get(`/api/consultation/summary/${consultationId}`);
    return response.data;
  },

  getReport: async (consultationId) => {
    const response = await api.get(`/api/consultation/report/${consultationId}`, {
      responseType: 'blob'
    });
    return response.data;
  },

  submitFeedback: async (feedbackData) => {
    const response = await api.post('/api/feedback/submit', feedbackData);
    return response.data;
  },

  speechToText: async (audioBlob) => {
    const formData = new FormData();
    formData.append('audio', audioBlob);
    const response = await api.post('/api/consultation/speech-to-text', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};

export const WebSocketService = {
  connect: (consultationId, onMessage, onError) => {
    const ws = new WebSocket(`${process.env.REACT_APP_WS_URL || 'ws://localhost:8000'}/ws/${consultationId}`);
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessage(data);
    };

    ws.onerror = (error) => {
      onError(error);
    };

    return ws;
  }
};

export default api;