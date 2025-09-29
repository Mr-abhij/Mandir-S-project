// // API utilities for Smart Pilgrim Queue Management System
// // Structured to work with Flask backend, using mock data for demo

// export interface User {
//   id: string;
//   name: string;
//   phone: string;
//   idProof: string;
// }

// export interface Token {
//   id: string;
//   userId: string;
//   slotTime: string;
//   status: 'upcoming' | 'checked-in' | 'completed';
//   qrCode: string;
//   createdAt: string;
// }

export interface Token {
  id: string;
  userId: string;
  slotTime: string;
  status: 'upcoming' | 'checked-in' | 'completed';
  qrCode: string;
  createdAt: string;
  memberCount?: number;
}

export interface CrowdStatus {
  gate1: {
    count: number;
    level: 'low' | 'medium' | 'high';
    waitTime: number;
  };
  gate2: {
    count: number;
    level: 'low' | 'medium' | 'high';
    waitTime: number;
  };
  hall: {
    count: number;
    level: 'low' | 'medium' | 'high';
    waitTime: number;
  };
  sanctum: {
    count: number;
    level: 'low' | 'medium' | 'high';
    waitTime: number;
  };
  overall: 'low' | 'medium' | 'high';
  lastUpdated: string;
}

export interface TokenStats {
  totalBooked: number;
  todayBooked: number;
  available: number;
  checkedIn: number;
  completed: number;
  upcoming: number;
  timestamp: string;
}

// export interface TokenStats {
//   totalBooked: number;
//   available: number;
//   checkedIn: number;
//   completed: number;
//   upcoming: number;
// }

export interface WaitTimeForecast {
  time: string;
  predicted: number;  // Wait time in minutes
  current: number;    // Current wait time in minutes
}

// // Mock data
// const mockTokens: Token[] = [
//   {
//     id: 'T001',
//     userId: 'U001',
//     slotTime: '2024-01-15T10:00:00Z',
//     status: 'upcoming',
//     qrCode: 'QR123456789',
//     createdAt: '2024-01-14T15:30:00Z'
//   },
//   {
//     id: 'T002',
//     userId: 'U001',
//     slotTime: '2024-01-14T14:00:00Z',
//     status: 'completed',
//     qrCode: 'QR987654321',
//     createdAt: '2024-01-13T12:00:00Z'
//   }
// ];

// const mockCrowdStatus: CrowdStatus = {
//   gate1: { count: 45, level: 'medium', waitTime: 20 },
//   gate2: { count: 25, level: 'low', waitTime: 10 },
//   hall: { count: 80, level: 'high', waitTime: 35 },
//   sanctum: { count: 15, level: 'low', waitTime: 5 },
//   overall: 'medium',
//   lastUpdated: new Date().toISOString()
// };

// const mockForecast: WaitTimeForecast[] = [
//   { time: '09:00', predicted: 30, current: 25 },
//   { time: '10:00', predicted: 45, current: 40 },
//   { time: '11:00', predicted: 60, current: 55 },
//   { time: '12:00', predicted: 35, current: 30 },
//   { time: '13:00', predicted: 50, current: 45 },
//   { time: '14:00', predicted: 25, current: 20 },
//   { time: '15:00', predicted: 40, current: 35 },
// ];

// // API functions (mock implementations)
// const API_BASE = 'http://localhost:5000/api'; // Will point to Flask backend

// export const api = {
//   // Pilgrim APIs
//   async bookToken(data: { name: string; phone: string; idProof: string; slotTime: string }) {
//     // Mock API call - replace with actual Flask endpoint
//     await new Promise(resolve => setTimeout(resolve, 1000));
//     const newToken: Token = {
//       id: `T${Date.now()}`,
//       userId: `U${Date.now()}`,
//       slotTime: data.slotTime,
//       status: 'upcoming',
//       qrCode: `QR${Math.random().toString(36).substring(2, 15)}`,
//       createdAt: new Date().toISOString()
//     };
//     return { token: newToken, success: true };
//   },

//   async getMyTokens(phone: string): Promise<Token[]> {
//     // Mock API call - replace with: GET /my-tokens/${phone}
//     await new Promise(resolve => setTimeout(resolve, 500));
//     return mockTokens;
//   },

//   async checkInToken(tokenId: string) {
//     // Mock API call - replace with: POST /check-in/${tokenId}
//     await new Promise(resolve => setTimeout(resolve, 800));
//     return { success: true };
//   },

//   async getCrowdStatus(): Promise<CrowdStatus> {
//     // Mock API call - replace with: GET /crowd-status
//     await new Promise(resolve => setTimeout(resolve, 300));
//     return mockCrowdStatus;
//   },

//   async getForecast(): Promise<WaitTimeForecast[]> {
//     // Mock API call - replace with: GET /forecast
//     await new Promise(resolve => setTimeout(resolve, 600));
//     return mockForecast;
//   },

//   // Authority APIs
//   async adminLogin(username: string, password: string) {
//     // Mock API call - replace with: POST /admin/login
//     await new Promise(resolve => setTimeout(resolve, 1000));
//     if (username === 'admin' && password === 'temple123') {
//       return { success: true, token: 'mock-jwt-token' };
//     }
//     throw new Error('Invalid credentials');
//   },

//   async getTokenStats(): Promise<TokenStats> {
//     // Mock API call - replace with: GET /token-stats
//     await new Promise(resolve => setTimeout(resolve, 400));
//     return {
//       totalBooked: 156,
//       available: 44,
//       checkedIn: 23,
//       completed: 89,
//       upcoming: 44
//     };
//   },

//   // Notifications
//   async getAlerts() {
//     // Mock notification system - replace with Firebase/Twilio
//     await new Promise(resolve => setTimeout(resolve, 200));
//     return [
//       {
//         id: '1',
//         message: 'Your darshan slot is in 15 minutes',
//         type: 'reminder' as const,
//         timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString()
//       },
//       {
//         id: '2', 
//         message: 'Gate 2 has shorter wait times',
//         type: 'suggestion' as const,
//         timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
//       }
//     ];
//   }
// };

// API utilities for Smart Pilgrim Queue Management System
// Now fully integrated with Flask backend

// Helper to get stored token
const getAuthToken = () => localStorage.getItem("authToken");

// Backend base URL
const API_BASE = 'http://localhost:5000/api';

export const api = {
  // Pilgrim APIs
  async bookToken(data: { name: string; phone: string; email?: string; idProof: string; slotTime: string; memberCount: number }) {
    const response = await fetch(`${API_BASE}/book-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to book token: ${errorText}`);
    }

    return response.json();
  },

  async getMyTokens(phone: string) {
    const response = await fetch(`${API_BASE}/my-tokens/${phone}`);
    if (!response.ok) throw new Error('Failed to fetch tokens');
    return response.json();
  },

  async checkInToken(tokenId: string) {
    const response = await fetch(`${API_BASE}/check-in/${tokenId}`, { method: 'POST' });
    if (!response.ok) throw new Error('Failed to check in token');
    return response.json();
  },

  async getCrowdStatus() {
    const response = await fetch(`${API_BASE}/crowd-status`);
    if (!response.ok) throw new Error('Failed to fetch crowd status');
    return response.json();
  },

  async getForecast(): Promise<WaitTimeForecast[]> {
    const response = await fetch(`${API_BASE}/forecast`);
    if (!response.ok) throw new Error('Failed to fetch forecast');
    return response.json();
  },

  // Authority APIs
  async adminLogin(username: string, password: string) {
    const response = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Login failed: ${errorText}`);
    }

    const data = await response.json();
    if (data.token) {
      localStorage.setItem("authToken", data.token); // ✅ save token
    }
    return data;
  },

  async getTokenStats() {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE}/token-stats`, {
      headers: { Authorization: `Bearer ${token}` }, // ✅ added
    });
    if (!response.ok) throw new Error('Failed to fetch token stats');
    return response.json();
  },

  async getDashboardStats() {
    const response = await fetch(`${API_BASE}/dashboard-stats`);
    if (!response.ok) throw new Error('Failed to fetch dashboard stats');
    return response.json();
  },

  async getAlerts() {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE}/alerts`, {
      headers: { Authorization: `Bearer ${token}` }, // ✅ added
    });
    if (!response.ok) throw new Error('Failed to fetch alerts');
    return response.json();
  },

  // Live Crowd Status API
  async getLiveCrowdStatus(): Promise<CrowdStatus> {
    try {
      const response = await fetch('http://localhost:5001/api/crowd-status');
      if (!response.ok) throw new Error('Failed to fetch live crowd status');
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching live crowd status:', error);
      // Return mock data if API is not available
      return {
        gate1: { count: 0, level: 'low', waitTime: 0 },
        gate2: { count: 0, level: 'low', waitTime: 0 },
        hall: { count: 0, level: 'low', waitTime: 0 },
        sanctum: { count: 0, level: 'low', waitTime: 0 },
        overall: 'low',
        lastUpdated: new Date().toISOString()
      };
    }
  },

  async getLocationStatus(location: string) {
    try {
      const response = await fetch(`http://localhost:5001/api/crowd-status/${location}`);
      if (!response.ok) throw new Error(`Failed to fetch ${location} status`);
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error(`Error fetching ${location} status:`, error);
      return { count: 0, level: 'low', wait_time: 0, last_updated: new Date().toISOString() };
    }
  },

  async checkCrowdAPIHealth() {
    try {
      const response = await fetch('http://localhost:5001/api/health');
      if (!response.ok) return false;
      const data = await response.json();
      return data.detection_running;
    } catch (error) {
      return false;
    }
  },

  // Heatmap API
  async getHeatmap(location: string) {
    try {
      const response = await fetch(`http://localhost:5001/api/heatmap/${location}`);
      if (!response.ok) throw new Error(`Failed to fetch heatmap for ${location}`);
      const data = await response.json();
      return data.image;
    } catch (error) {
      console.error(`Error fetching heatmap for ${location}:`, error);
      return null;
    }
  },

  async getAllHeatmaps() {
    try {
      const response = await fetch('http://localhost:5001/api/heatmap/all');
      if (!response.ok) throw new Error('Failed to fetch heatmaps');
      const data = await response.json();
      return data.heatmaps;
    } catch (error) {
      console.error('Error fetching heatmaps:', error);
      return {};
    }
  },

  // Admin Heatmap APIs
  async getAdminHeatmapData() {
    try {
      const response = await fetch('/api/admin/heatmap/live', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch admin heatmap data');
      return response.json();
    } catch (error) {
      console.error('Error fetching admin heatmap data:', error);
      throw error;
    }
  },

  async getDensityZones() {
    try {
      const response = await fetch('/api/admin/heatmap/density-zones', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch density zones');
      return response.json();
    } catch (error) {
      console.error('Error fetching density zones:', error);
      throw error;
    }
  },

  // Admin Forecast APIs
  async getCurrentForecast() {
    try {
      const response = await fetch('/api/admin/forecast/current', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch current forecast');
      return response.json();
    } catch (error) {
      console.error('Error fetching current forecast:', error);
      throw error;
    }
  },

  async getWeeklyForecast() {
    try {
      const response = await fetch('/api/admin/forecast/weekly', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch weekly forecast');
      return response.json();
    } catch (error) {
      console.error('Error fetching weekly forecast:', error);
      throw error;
    }
  },

  async getCrowdTrends() {
    try {
      const response = await fetch('/api/admin/forecast/trends', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch crowd trends');
      return response.json();
    } catch (error) {
      console.error('Error fetching crowd trends:', error);
      throw error;
    }
  },

  // Admin Alerts APIs
  async getCrowdAlerts() {
    try {
      const response = await fetch('/api/admin/alerts/crowd', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to fetch crowd alerts');
      return response.json();
    } catch (error) {
      console.error('Error fetching crowd alerts:', error);
      throw error;
    }
  },
};
