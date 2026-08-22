/**
 * Centralized API Client for KSR-FindIt Frontend
 * Connects frontend actions directly to real Backend REST APIs.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  getHeaders(isMultipart = false) {
    const token = localStorage.getItem('ksr_token');
    const headers = {};
    if (!isMultipart) {
      headers['Content-Type'] = 'application/json';
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    const isMultipart = options.body instanceof FormData;
    const headers = { ...this.getHeaders(isMultipart), ...options.headers };

    const config = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, config);
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const error = new Error(data?.error?.message || response.statusText || 'API Request Failed');
        error.status = response.status;
        error.code = data?.error?.code || 'API_ERROR';
        error.data = data;
        throw error;
      }

      return data;
    } catch (error) {
      console.error(`API Error on [${options.method || 'GET'}] ${endpoint}:`, error);
      throw error;
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { method: 'GET', ...options });
  }

  post(endpoint, body, options = {}) {
    const isMultipart = body instanceof FormData;
    return this.request(endpoint, {
      method: 'POST',
      body: isMultipart ? body : JSON.stringify(body),
      ...options,
    });
  }

  put(endpoint, body, options = {}) {
    const isMultipart = body instanceof FormData;
    return this.request(endpoint, {
      method: 'PUT',
      body: isMultipart ? body : JSON.stringify(body),
      ...options,
    });
  }

  patch(endpoint, body = {}, options = {}) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
      ...options,
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { method: 'DELETE', ...options });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

// 1. Auth API
export const authApi = {
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  register: (userData) => apiClient.post('/auth/register', userData),
  getMe: () => apiClient.get('/auth/me'),
  updateProfile: (profileData) => apiClient.put('/users/me', profileData),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }),
  resetPassword: (data) => apiClient.post('/auth/reset-password', data),
  switchPersona: (userId) => apiClient.post('/auth/switch-persona', { userId }),
};

// 2. Lost Reports API
export const lostReportApi = {
  getAllActive: (params = {}) => {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.append('page', params.page);
    if (params.limit) searchParams.append('limit', params.limit);
    if (params.search) searchParams.append('search', params.search);
    if (params.category) searchParams.append('category', params.category);
    if (params.location) searchParams.append('location', params.location);
    const queryStr = searchParams.toString();
    return apiClient.get(`/lost-reports${queryStr ? `?${queryStr}` : ''}`);
  },
  getById: (id) => apiClient.get(`/lost-reports/${id}`),
  getMyReports: (status) =>
    apiClient.get(`/lost-reports/my${status ? `?status=${status}` : ''}`),
  create: (formData) => apiClient.post('/lost-reports', formData),
  update: (id, formData) => apiClient.put(`/lost-reports/${id}`, formData),
  markFoundSelf: (id) => apiClient.post(`/lost-reports/${id}/mark-found`, {}),
  delete: (id) => apiClient.delete(`/lost-reports/${id}`),
};

// 3. Found Reports API (Strict Privacy)
export const foundReportApi = {
  create: (formData) => apiClient.post('/found-reports', formData),
  getMyReports: () => apiClient.get('/found-reports/my'),
  getById: (id) => apiClient.get(`/found-reports/${id}`),
  update: (id, formData) => apiClient.put(`/found-reports/${id}`, formData),
  delete: (id) => apiClient.delete(`/found-reports/${id}`),
};

// 4. Match API
export const matchApi = {
  getMyMatches: (params = {}) => {
    const searchParams = new URLSearchParams();
    if (params.lostId) searchParams.append('lostId', params.lostId);
    if (params.foundId) searchParams.append('foundId', params.foundId);
    const queryStr = searchParams.toString();
    return apiClient.get(`/matches/my${queryStr ? `?${queryStr}` : ''}`);
  },
  selectMatch: (matchId) => apiClient.post(`/matches/${matchId}/select`, {}),
};

// 5. Conversations & Verification Chat API
export const conversationApi = {
  getAll: () => apiClient.get('/conversations'),
  getById: (id) => apiClient.get(`/conversations/${id}`),
  create: (data) => apiClient.post('/conversations', data),
  sendMessage: (conversationId, messageData) =>
    apiClient.post(`/conversations/${conversationId}/messages`, messageData),
  updateVerification: (conversationId, rating, notes = '') =>
    apiClient.post(`/conversations/${conversationId}/verification`, { rating, notes }),
  scheduleHandover: (conversationId, handoverData) =>
    apiClient.post(`/conversations/${conversationId}/handover`, handoverData),
  confirmHandover: (conversationId, role) =>
    apiClient.post(`/conversations/${conversationId}/handover/confirm`, { role }),
};

// 6. Notifications API
export const notificationApi = {
  getAll: () => apiClient.get('/notifications'),
  markRead: (id) => apiClient.patch(`/notifications/${id}/read`),
  markAllRead: () => apiClient.post('/notifications/read-all', {}),
};

// 7. Admin API
export const adminApi = {
  getDisputes: () => apiClient.get('/admin/disputes'),
  resolveDispute: (id, resolution, notes) =>
    apiClient.post(`/admin/disputes/${id}/resolve`, { resolution, notes }),
  getPrivateFoundVault: () => apiClient.get('/admin/found-vault'),
  getMetrics: () => apiClient.get('/admin/metrics'),
};
