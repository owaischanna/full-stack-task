// API Service - Handles all backend communication
const API_BASE_URL = 'http://localhost:5002/api';

// Token management
export const getToken = () => localStorage.getItem('authToken');
export const setToken = (token) => localStorage.setItem('authToken', token);
export const removeToken = () => localStorage.removeItem('authToken');

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add JWT token if available
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    console.log(`📡 API Call: ${options.method || 'GET'} ${url}`);
    console.log('Request body:', options.body ? JSON.parse(options.body) : 'N/A');
    
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      // Handle validation errors with details
      let errorMsg = data.message || 'Unknown error';
      if (data.details && Array.isArray(data.details)) {
        errorMsg = data.details.join('; ');
      }
      console.error(`❌ API Error (${response.status}):`, errorMsg);
      throw new Error(errorMsg);
    }

    console.log(`✅ API Success: ${endpoint}`, data);
    return data;
  } catch (error) {
    console.error('❌ Fetch Error:', error.message);
    throw error;
  }
};

// Authentication
export const login = async (email, password) => {
  try {
    const response = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (response.data?.token) {
      setToken(response.data.token);
      console.log('✅ Login successful - Token stored');
    }
    
    // CHANGE: Now returns the full 'data' object { token, user: { name, email, ... } }
    return response.data; 
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const logout = () => {
  removeToken();
};

export const isAuthenticated = () => {
  return !!getToken();
};

// Campaigns API
export const getCampaigns = async (filters = {}) => {
  const query = new URLSearchParams({
    page: filters.page || 1,
    limit: filters.limit || 10,
    sort: filters.sort || 'created_at',
    order: filters.order || 'DESC',
    ...(filters.client_id && { client_id: filters.client_id }),
    ...(filters.status && { status: filters.status }),
    ...(filters.start_date && { start_date: filters.start_date }),
    ...(filters.end_date && { end_date: filters.end_date }),
  });

  try {
    const response = await apiCall(`/campaigns?${query}`, {
      method: 'GET',
    });

    // Return campaigns array AND pagination info
    return {
      campaigns: response.data.campaigns || [],
      pagination: response.data.pagination || { page: 1, limit: 10, total: 0, totalPages: 0 },
    };
  } catch (error) {
    console.error('Error in getCampaigns:', error);
    throw error;
  }
};

export const getCampaignById = async (id) => {
  const response = await apiCall(`/campaigns/${id}`, {
    method: 'GET',
  });

  return response.data;
};

export const createCampaign = async (campaignData) => {
  const response = await apiCall('/campaigns', {
    method: 'POST',
    body: JSON.stringify(campaignData),
  });

  return response.data;
};

export const updateCampaign = async (id, campaignData) => {
  const response = await apiCall(`/campaigns/${id}`, {
    method: 'PUT',
    body: JSON.stringify(campaignData),
  });

  return response.data;
};


export const register = async (name, email, password) => {
  try {
    const response = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    
    if (response.data?.token) {
      setToken(response.data.token);
    }
    
    // CHANGE: Now returns the full 'data' object so App.js can save the new user info
    return response.data; 
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};
export const deleteCampaign = async (id) => {
  const response = await apiCall(`/campaigns/${id}`, {
    method: 'DELETE',
  });

  return response.data;
};

export default {
  login,
  logout,
  register,
  isAuthenticated,
  getCampaigns,
  getCampaignById,
  createCampaign,
  updateCampaign,
  deleteCampaign,
};
