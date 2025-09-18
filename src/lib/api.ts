// API utilities for Smart Pilgrim Queue Management System
// Structured to work with Flask backend, using mock data for demo

export interface User {
  id: string;
  name: string;
  phone: string;
  idProof: string;
}

export interface Token {
  id: string;
  userId: string;
  slotTime: string;
  status: 'upcoming' | 'checked-in' | 'completed';
  qrCode: string;
  createdAt: string;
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
  available: number;
  checkedIn: number;
  completed: number;
  upcoming: number;
}

export interface ForecastData {
  time: string;
  predicted: number;
  current: number;
}

// Mock data
const mockTokens: Token[] = [
  {
    id: 'T001',
    userId: 'U001',
    slotTime: '2024-01-15T10:00:00Z',
    status: 'upcoming',
    qrCode: 'QR123456789',
    createdAt: '2024-01-14T15:30:00Z'
  },
  {
    id: 'T002',
    userId: 'U001',
    slotTime: '2024-01-14T14:00:00Z',
    status: 'completed',
    qrCode: 'QR987654321',
    createdAt: '2024-01-13T12:00:00Z'
  }
];

const mockCrowdStatus: CrowdStatus = {
  gate1: { count: 45, level: 'medium', waitTime: 20 },
  gate2: { count: 25, level: 'low', waitTime: 10 },
  hall: { count: 80, level: 'high', waitTime: 35 },
  sanctum: { count: 15, level: 'low', waitTime: 5 },
  overall: 'medium',
  lastUpdated: new Date().toISOString()
};

const mockForecast: ForecastData[] = [
  { time: '09:00', predicted: 30, current: 25 },
  { time: '10:00', predicted: 45, current: 40 },
  { time: '11:00', predicted: 60, current: 55 },
  { time: '12:00', predicted: 35, current: 30 },
  { time: '13:00', predicted: 50, current: 45 },
  { time: '14:00', predicted: 25, current: 20 },
  { time: '15:00', predicted: 40, current: 35 },
];

// API functions (mock implementations)
const API_BASE = '/api'; // Will point to Flask backend

export const api = {
  // Pilgrim APIs
  async bookToken(data: { name: string; phone: string; idProof: string; slotTime: string }) {
    // Mock API call - replace with actual Flask endpoint
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newToken: Token = {
      id: `T${Date.now()}`,
      userId: `U${Date.now()}`,
      slotTime: data.slotTime,
      status: 'upcoming',
      qrCode: `QR${Math.random().toString(36).substring(2, 15)}`,
      createdAt: new Date().toISOString()
    };
    return { token: newToken, success: true };
  },

  async getMyTokens(phone: string): Promise<Token[]> {
    // Mock API call - replace with: GET /my-tokens/${phone}
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockTokens;
  },

  async checkInToken(tokenId: string) {
    // Mock API call - replace with: POST /check-in/${tokenId}
    await new Promise(resolve => setTimeout(resolve, 800));
    return { success: true };
  },

  async getCrowdStatus(): Promise<CrowdStatus> {
    // Mock API call - replace with: GET /crowd-status
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCrowdStatus;
  },

  async getForecast(): Promise<ForecastData[]> {
    // Mock API call - replace with: GET /forecast
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockForecast;
  },

  // Authority APIs
  async adminLogin(username: string, password: string) {
    // Mock API call - replace with: POST /admin/login
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (username === 'admin' && password === 'temple123') {
      return { success: true, token: 'mock-jwt-token' };
    }
    throw new Error('Invalid credentials');
  },

  async getTokenStats(): Promise<TokenStats> {
    // Mock API call - replace with: GET /token-stats
    await new Promise(resolve => setTimeout(resolve, 400));
    return {
      totalBooked: 156,
      available: 44,
      checkedIn: 23,
      completed: 89,
      upcoming: 44
    };
  },

  // Notifications
  async getAlerts() {
    // Mock notification system - replace with Firebase/Twilio
    await new Promise(resolve => setTimeout(resolve, 200));
    return [
      {
        id: '1',
        message: 'Your darshan slot is in 15 minutes',
        type: 'reminder' as const,
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString()
      },
      {
        id: '2', 
        message: 'Gate 2 has shorter wait times',
        type: 'suggestion' as const,
        timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
      }
    ];
  }
};