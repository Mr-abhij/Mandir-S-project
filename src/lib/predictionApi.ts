// Prediction API service for fetching tourist prediction data
const PREDICTION_API_BASE = 'http://localhost:5000/api/prediction';

export interface PredictionData {
  date: string;
  predicted_tourists: number;
  lower_bound: number;
  upper_bound: number;
  crowd_level: 'low' | 'medium' | 'high';
  confidence?: 'high' | 'medium' | 'low';
}

export interface PredictionForecastData {
  forecast: PredictionData[];
  generated_at: string;
}

export interface HistoricalData {
  date: string;
  tourists: number;
  is_festival: boolean;
  weather_temp_avg: number;
  weather_rainfall_mm: number;
}

export interface HistoricalResponse {
  historical_data: HistoricalData[];
  period: string;
}

export interface TrendData {
  weekly_averages: number[];
  monthly_averages: number[];
  trend_direction: 'increasing' | 'decreasing';
  trend_percentage: number;
  recent_average: number;
}

export interface HealthStatus {
  status: string;
  model_loaded: boolean;
  data_loaded: boolean;
  timestamp: string;
}

class PredictionApiService {
  private baseUrl: string;

  constructor(baseUrl: string = PREDICTION_API_BASE) {
    this.baseUrl = baseUrl;
  }

  private async fetchWithErrorHandling<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      return data;
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      throw error;
    }
  }

  async getCurrentPrediction(): Promise<PredictionData> {
    return this.fetchWithErrorHandling<PredictionData>('/current');
  }

  async getForecast(days: number = 7): Promise<PredictionForecastData> {
    return this.fetchWithErrorHandling<PredictionForecastData>(`/forecast?days=${days}`);
  }

  async getHistoricalData(): Promise<HistoricalResponse> {
    return this.fetchWithErrorHandling<HistoricalResponse>('/historical');
  }

  async getTrends(): Promise<TrendData> {
    return this.fetchWithErrorHandling<TrendData>('/trends');
  }

  async getHealthStatus(): Promise<HealthStatus> {
    return this.fetchWithErrorHandling<HealthStatus>('/health');
  }

  // Helper method to check if API is available
  async isApiAvailable(): Promise<boolean> {
    try {
      await this.getHealthStatus();
      return true;
    } catch {
      return false;
    }
  }
}

// Export singleton instance
export const predictionApi = new PredictionApiService();

// Export the class for testing
export default PredictionApiService;
