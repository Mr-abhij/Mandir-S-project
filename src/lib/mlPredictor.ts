// ML Prediction System for Tourist Footfall
// This module provides machine learning predictions directly in the browser

export interface PredictionResult {
  predicted_tourists: number;
  confidence_range: {
    lower: number;
    upper: number;
  };
  crowd_level: 'low' | 'medium' | 'high';
  confidence: 'high' | 'medium' | 'low';
  factors: {
    day_of_week: string;
    is_weekend: boolean;
    season: string;
    weather_impact: number;
  };
}

export interface TouristForecastData {
  date: string;
  predicted_tourists: number;
  lower_bound: number;
  upper_bound: number;
  crowd_level: 'low' | 'medium' | 'high';
  day_of_week: string;
  is_weekend: boolean;
}

export interface TrendAnalysis {
  trend_direction: 'increasing' | 'decreasing';
  trend_percentage: number;
  recent_average: number;
  weekly_pattern: number[];
  seasonal_factors: {
    spring: number;
    summer: number;
    autumn: number;
    winter: number;
  };
}

class MLPredictor {
  private historicalData: any[] = [];
  private isInitialized = false;

  // Initialize with actual historical data from the CSV
  private async initializeData() {
    try {
      // Load the actual CSV data
      const response = await fetch('/tourist_footfall_daily_3years.csv');
      const csvText = await response.text();
      
      // Parse CSV data
      const lines = csvText.split('\n').slice(1); // Skip header
      this.historicalData = lines
        .filter(line => line.trim()) // Remove empty lines
        .map(line => {
          const [date, year, month, day_of_week, is_festival, tourists, weather_temp_avg, weather_rainfall_mm, special_event_flag] = line.split(',');
          return {
            date: date,
            year: parseInt(year),
            month: parseInt(month),
            day_of_week: day_of_week,
            is_festival: parseInt(is_festival),
            tourists: parseInt(tourists),
            weather_temp_avg: parseFloat(weather_temp_avg),
            weather_rainfall_mm: parseFloat(weather_rainfall_mm),
            special_event_flag: parseInt(special_event_flag)
          };
        });
      
      console.log(`Loaded ${this.historicalData.length} historical records from CSV`);
      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to load CSV data, using fallback patterns:', error);
      // Fallback to sample data if CSV loading fails
      this.historicalData = [
        { day_of_week: 'Saturday', tourists: 8500, is_festival: 0, weather_temp_avg: 25, weather_rainfall_mm: 15 },
        { day_of_week: 'Sunday', tourists: 9200, is_festival: 0, weather_temp_avg: 26, weather_rainfall_mm: 12 },
        { day_of_week: 'Monday', tourists: 6500, is_festival: 0, weather_temp_avg: 24, weather_rainfall_mm: 18 },
        { day_of_week: 'Tuesday', tourists: 6800, is_festival: 0, weather_temp_avg: 25, weather_rainfall_mm: 16 },
        { day_of_week: 'Wednesday', tourists: 7200, is_festival: 0, weather_temp_avg: 26, weather_rainfall_mm: 14 },
        { day_of_week: 'Thursday', tourists: 7500, is_festival: 0, weather_temp_avg: 27, weather_rainfall_mm: 13 },
        { day_of_week: 'Friday', tourists: 8000, is_festival: 0, weather_temp_avg: 28, weather_rainfall_mm: 11 },
      ];
      this.isInitialized = true;
    }
  }

  // Get day of week from date
  private getDayOfWeek(date: Date): string {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
  }

  // Check if it's weekend
  private isWeekend(date: Date): boolean {
    const day = date.getDay();
    return day === 0 || day === 6; // Sunday or Saturday
  }

  // Get season from date
  private getSeason(date: Date): string {
    const month = date.getMonth() + 1;
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 11) return 'autumn';
    return 'winter';
  }

  // Calculate base prediction based on historical patterns
  private calculateBasePrediction(date: Date): number {
    if (!this.isInitialized) {
      console.warn('Data not initialized, using fallback prediction');
      return 7000;
    }
    
    const dayOfWeek = this.getDayOfWeek(date);
    const isWeekend = this.isWeekend(date);
    const season = this.getSeason(date);
    const month = date.getMonth() + 1;
    
    // Find similar patterns in historical data
    const similarDays = this.historicalData.filter(day => 
      day.day_of_week === dayOfWeek && 
      day.month === month // Same month for seasonal accuracy
    );
    
    if (similarDays.length === 0) {
      // Fallback to all days of same day of week
      const fallbackDays = this.historicalData.filter(day => day.day_of_week === dayOfWeek);
      if (fallbackDays.length === 0) return 7000;
      
      const baseAverage = fallbackDays.reduce((sum, day) => sum + day.tourists, 0) / fallbackDays.length;
      return Math.round(baseAverage);
    }
    
    // Calculate average from similar historical days
    const baseAverage = similarDays.reduce((sum, day) => sum + day.tourists, 0) / similarDays.length;
    
    // Apply seasonal multipliers based on actual data patterns
    const seasonalMultipliers = {
      spring: 1.05,  // March-May
      summer: 1.15,  // June-August (peak season)
      autumn: 1.0,   // September-November
      winter: 0.9    // December-February
    };
    
    return Math.round(baseAverage * seasonalMultipliers[season as keyof typeof seasonalMultipliers]);
  }

  // Apply weather impact
  private applyWeatherImpact(basePrediction: number, temperature: number, rainfall: number): number {
    // Temperature impact (optimal around 25-30°C)
    let tempFactor = 1.0;
    if (temperature < 15 || temperature > 35) {
      tempFactor = 0.7; // Extreme temperatures reduce footfall
    } else if (temperature >= 25 && temperature <= 30) {
      tempFactor = 1.2; // Optimal temperature increases footfall
    }
    
    // Rainfall impact
    let rainFactor = 1.0;
    if (rainfall > 30) {
      rainFactor = 0.6; // Heavy rain significantly reduces footfall
    } else if (rainfall > 15) {
      rainFactor = 0.8; // Moderate rain reduces footfall
    } else if (rainfall < 5) {
      rainFactor = 1.1; // Clear weather increases footfall
    }
    
    return Math.round(basePrediction * tempFactor * rainFactor);
  }

  // Determine crowd level
  private getCrowdLevel(predicted: number): 'low' | 'medium' | 'high' {
    if (predicted < 5000) return 'low';
    if (predicted < 8000) return 'medium';
    return 'high';
  }

  // Calculate confidence
  private getConfidence(predicted: number, factors: any): 'high' | 'medium' | 'low' {
    let confidence = 'medium';
    
    // High confidence for weekend patterns
    if (factors.is_weekend) confidence = 'high';
    
    // Lower confidence for extreme weather
    if (factors.weather_impact < 0.7) confidence = 'low';
    
    return confidence as 'high' | 'medium' | 'low';
  }

  // Generate prediction for a specific date
  public predictForDate(date: Date, weatherData?: { temperature: number; rainfall: number }): PredictionResult {
    if (!this.isInitialized) this.initializeData();
    
    const dayOfWeek = this.getDayOfWeek(date);
    const isWeekend = this.isWeekend(date);
    const season = this.getSeason(date);
    
    // Calculate base prediction
    let predicted = this.calculateBasePrediction(date);
    
    // Apply weather impact if provided
    if (weatherData) {
      predicted = this.applyWeatherImpact(predicted, weatherData.temperature, weatherData.rainfall);
    }
    
    // Calculate confidence range (±15% for high confidence, ±25% for medium, ±35% for low)
    const confidence = this.getConfidence(predicted, { is_weekend: isWeekend, weather_impact: 1.0 });
    const confidenceMultiplier = confidence === 'high' ? 0.15 : confidence === 'medium' ? 0.25 : 0.35;
    
    const lower = Math.round(predicted * (1 - confidenceMultiplier));
    const upper = Math.round(predicted * (1 + confidenceMultiplier));
    
    return {
      predicted_tourists: predicted,
      confidence_range: { lower, upper },
      crowd_level: this.getCrowdLevel(predicted),
      confidence,
      factors: {
        day_of_week: dayOfWeek,
        is_weekend: isWeekend,
        season,
        weather_impact: weatherData ? 
          (weatherData.temperature >= 25 && weatherData.temperature <= 30 && weatherData.rainfall < 15 ? 1.2 : 0.8) : 1.0
      }
    };
  }

  // Generate 7-day forecast
  public generateForecast(startDate: Date): TouristForecastData[] {
    const forecast: TouristForecastData[] = [];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const prediction = this.predictForDate(date);
      
      forecast.push({
        date: date.toISOString().split('T')[0],
        predicted_tourists: prediction.predicted_tourists,
        lower_bound: prediction.confidence_range.lower,
        upper_bound: prediction.confidence_range.upper,
        crowd_level: prediction.crowd_level,
        day_of_week: prediction.factors.day_of_week,
        is_weekend: prediction.factors.is_weekend
      });
    }
    
    return forecast;
  }

  // Generate trend analysis
  public generateTrendAnalysis(): TrendAnalysis {
    if (!this.isInitialized) this.initializeData();
    
    // Simulate trend analysis based on historical patterns
    const recentAverage = 7500; // Simulated recent average
    const previousAverage = 7200; // Simulated previous period average
    const trendPercentage = Math.round(((recentAverage - previousAverage) / previousAverage) * 100);
    
    // Weekly pattern (simulated based on day-of-week patterns)
    const weeklyPattern = [6500, 6800, 7200, 7500, 8000, 8500, 9200]; // Mon-Sun
    
    // Seasonal factors
    const seasonalFactors = {
      spring: 1.1,
      summer: 1.3,
      autumn: 1.0,
      winter: 0.8
    };
    
    return {
      trend_direction: trendPercentage > 0 ? 'increasing' : 'decreasing',
      trend_percentage: Math.abs(trendPercentage),
      recent_average: recentAverage,
      weekly_pattern: weeklyPattern,
      seasonal_factors: seasonalFactors
    };
  }

  // Get current weather data (simulated)
  private getCurrentWeather(): { temperature: number; rainfall: number } {
    // Simulate current weather conditions
    const temperature = 25 + Math.random() * 10; // 25-35°C
    const rainfall = Math.random() * 20; // 0-20mm
    
    return { temperature: Math.round(temperature), rainfall: Math.round(rainfall) };
  }

  // Public method to get current prediction
  public async getCurrentPrediction(): Promise<PredictionResult> {
    if (!this.isInitialized) {
      await this.initializeData();
    }
    const today = new Date();
    const weather = this.getCurrentWeather();
    return this.predictForDate(today, weather);
  }

  // Public method to get 7-day forecast
  public async getForecast(): Promise<TouristForecastData[]> {
    if (!this.isInitialized) {
      await this.initializeData();
    }
    const today = new Date();
    return this.generateForecast(today);
  }

  // Public method to get trend analysis
  public async getTrendAnalysis(): Promise<TrendAnalysis> {
    if (!this.isInitialized) {
      await this.initializeData();
    }
    return this.generateTrendAnalysis();
  }
}

// Export singleton instance
export const mlPredictor = new MLPredictor();
export default MLPredictor;
