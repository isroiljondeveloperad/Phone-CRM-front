// API service for Magazin CRM

const API_BASE_URL = "https://dokon-crm-backend.onrender.com/api";

// Create API instance with authentication
const api = {
  // Login
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return response.json();
  },

  // Phone API
  getPhones: async (token) => {
    const response = await fetch(`${API_BASE_URL}/phones`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  getPhonesInStock: async (token) => {
    const response = await fetch(`${API_BASE_URL}/phones/in-stock`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  addPhone: async (phoneData, token) => {
    const response = await fetch(`${API_BASE_URL}/phones`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(phoneData),
    });
    return response.json();
  },

  deletePhone: async (id, token) => {
    const response = await fetch(`${API_BASE_URL}/phones/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  // Sales API
  getSales: async (token) => {
    const response = await fetch(`${API_BASE_URL}/sales`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  recordSale: async (saleData, token) => {
    const response = await fetch(`${API_BASE_URL}/sales`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(saleData),
    });
    return response.json();
  },

  // Report API
  getReportSummary: async (token) => {
    const response = await fetch(`${API_BASE_URL}/report/summary`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },
};

export default api;