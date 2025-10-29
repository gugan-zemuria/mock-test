import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 403 || error.response?.status === 401) {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_BASE_URL}/refresh-token`, {
            refreshToken,
          });
          const newToken = response.data.token;
          localStorage.setItem('token', newToken);
          
          // Retry original request
          error.config.headers.Authorization = `Bearer ${newToken}`;
          return api.request(error.config);
        } catch (refreshError) {
          localStorage.removeItem('token');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
      } else {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export interface Note {
  id: number;
  title: string;
  content: string;
  labels?: string[];
  category?: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified: boolean;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}

// Auth API
export const authAPI = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/login', { email, password });
    return response.data;
  },

  signup: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/signup', { name, email, password });
    return response.data;
  },

  getProfile: async (): Promise<{ user: User }> => {
    const response = await api.get('/profile');
    return response.data;
  },

  requestPasswordReset: async (email: string): Promise<{ message: string }> => {
    const response = await api.post('/password-reset-request', { email });
    return response.data;
  },

  resetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    const response = await api.post('/password-reset', { token, newPassword });
    return response.data;
  },

  verifyEmail: async (token: string): Promise<{ message: string }> => {
    const response = await api.get(`/verify-email?token=${token}`);
    return response.data;
  },

  resendVerification: async (): Promise<{ message: string }> => {
    const response = await api.post('/resend-verification');
    return response.data;
  },
};

// Notes API
export const notesAPI = {
  getNotes: async (): Promise<{ posts: Note[] }> => {
    const response = await api.get('/posts');
    return response.data;
  },

  createNote: async (title: string, content: string): Promise<{ post: Note }> => {
    const response = await api.post('/posts', { title, content });
    return response.data;
  },

  updateNote: async (id: number, title: string, content: string): Promise<{ post: Note }> => {
    const response = await api.put(`/posts/${id}`, { title, content });
    return response.data;
  },

  deleteNote: async (id: number): Promise<void> => {
    await api.delete(`/posts/${id}`);
  },
};

export default api;