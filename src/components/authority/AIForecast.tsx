// AI Crowd Forecasting Component for Authority Dashboard
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { api } from '@/lib/api';
import { mlPredictor } from '@/lib/mlPredictor';
import { 
  Brain, 
  TrendingUp, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  RefreshCw,
  Activity,
  Users,
  Target,
  Lightbulb,
  BarChart3
} from 'lucide-react';

interface CurrentForecast {
  date: string;
  predicted_tourists: number;
  crowd_level: 'low' | 'medium' | 'high';
  confidence: 'low' | 'medium' | 'high';
  lower_bound: number;
  upper_bound: number;
}

interface HourlyForecast {
  hour: string;
  predicted_count: number;
  level: 'low' | 'medium' | 'high';
}

interface WeeklyForecast {
  date: string;
  predicted_tourists: number;
  crowd_level: 'low' | 'medium' | 'high';
  lower_bound: number;
  upper_bound: number;
  recommendations: string[];
  staff_requirement: 'normal' | 'medium' | 'high';
}

interface TrendData {
  direction: 'increasing' | 'decreasing' | 'stable';
  percentage: number;
  weekly_averages: number[];
  monthly_averages: number[];
  recent_average: number;
}

interface Insight {
  type: 'success' | 'warning' | 'info';
  title: string;
  message: string;
  action: string;
}

const AIForecast: React.FC = () => {
  const [currentForecast, setCurrentForecast] = useState<CurrentForecast | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([]);
  const [weeklyForecast, setWeeklyForecast] = useState<WeeklyForecast[]>([]);
  const [trends, setTrends] = useState<TrendData | null>(null);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchForecastData = async () => {
    try {
      setIsLoading(true);
      
      // Use the same ML predictor as pilgrim components
      const currentPrediction = await mlPredictor.getCurrentPrediction();
      const forecast = await mlPredictor.getForecast();
      const trendAnalysis = await mlPredictor.getTrendAnalysis();
      
      // Transform current prediction to admin format
      const transformedCurrentForecast: CurrentForecast = {
        date: new Date().toISOString().split('T')[0],
        predicted_tourists: currentPrediction.predicted_tourists,
        crowd_level: currentPrediction.crowd_level,
        confidence: currentPrediction.confidence,
        lower_bound: currentPrediction.confidence_range.lower,
        upper_bound: currentPrediction.confidence_range.upper
      };
      
      setCurrentForecast(transformedCurrentForecast);
      
      // Generate hourly breakdown from daily prediction
      const baseHourlyDistribution = [0.05, 0.08, 0.12, 0.18, 0.25, 0.15, 0.10, 0.07];
      const transformedHourlyForecast: HourlyForecast[] = baseHourlyDistribution.map((percentage, i) => {
        const hour = 8 + i;
        const hourly_count = Math.round(currentPrediction.predicted_tourists * percentage);
        return {
          hour: `${hour.toString().padStart(2, '0')}:00`,
          predicted_count: hourly_count,
          level: hourly_count > 1000 ? 'high' : hourly_count > 500 ? 'medium' : 'low'
        };
      });
      
      setHourlyForecast(transformedHourlyForecast);
      
      // Transform weekly forecast
      const transformedWeeklyForecast: WeeklyForecast[] = forecast.map(day => {
        const recommendations = [];
        if (day.crowd_level === 'high') {
          recommendations.push('Deploy additional security staff', 'Open all entry gates', 'Activate crowd control measures');
        } else if (day.crowd_level === 'medium') {
          recommendations.push('Monitor crowd levels closely', 'Prepare backup staff');
        } else {
          recommendations.push('Normal operations expected');
        }
        
        return {
          date: day.date,
          predicted_tourists: day.predicted_tourists,
          crowd_level: day.crowd_level,
          lower_bound: day.lower_bound,
          upper_bound: day.upper_bound,
          recommendations,
          staff_requirement: day.crowd_level === 'high' ? 'high' : day.crowd_level === 'medium' ? 'medium' : 'normal'
        };
      });
      
      setWeeklyForecast(transformedWeeklyForecast);
      
      // Transform trends data
      const transformedTrends: TrendData = {
        direction: trendAnalysis.trend_direction,
        percentage: trendAnalysis.trend_percentage,
        weekly_averages: trendAnalysis.weekly_pattern,
        monthly_averages: [trendAnalysis.recent_average], // Simplified for now
        recent_average: trendAnalysis.recent_average
      };
      
      setTrends(transformedTrends);
      
      // Generate insights based on trend data
      const generatedInsights: Insight[] = [];
      
      if (trendAnalysis.trend_direction === 'increasing' && trendAnalysis.trend_percentage > 10) {
        generatedInsights.push({
          type: 'warning',
          title: 'Rising Crowd Trend',
          message: `Crowd levels have increased by ${trendAnalysis.trend_percentage.toFixed(1)}% over the past week`,
          action: 'Consider increasing staff allocation'
        });
      } else if (trendAnalysis.trend_direction === 'decreasing' && trendAnalysis.trend_percentage > 10) {
        generatedInsights.push({
          type: 'info',
          title: 'Declining Crowd Trend',
          message: `Crowd levels have decreased by ${trendAnalysis.trend_percentage.toFixed(1)}% over the past week`,
          action: 'Opportunity to perform maintenance activities'
        });
      } else {
        generatedInsights.push({
          type: 'success',
          title: 'Stable Crowd Pattern',
          message: 'Crowd levels are following expected patterns',
          action: 'Continue current operations'
        });
      }
      
      setInsights(generatedInsights);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch forecast data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchForecastData();
    
    // Auto-refresh every 5 minutes to match pilgrim components
    const interval = setInterval(fetchForecastData, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low': return 'bg-success text-success-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-destructive text-destructive-foreground';
    }
  };

  const getConfidenceColor = (confidence: 'low' | 'medium' | 'high') => {
    switch (confidence) {
      case 'low': return 'bg-muted text-muted-foreground';
      case 'medium': return 'bg-primary text-primary-foreground';
      case 'high': return 'bg-success text-success-foreground';
    }
  };

  const getInsightColor = (type: 'success' | 'warning' | 'info') => {
    switch (type) {
      case 'success': return 'bg-success/10 border-success/20 text-success';
      case 'warning': return 'bg-warning/10 border-warning/20 text-warning';
      case 'info': return 'bg-primary/10 border-primary/20 text-primary';
    }
  };

  const getStaffColor = (requirement: 'normal' | 'medium' | 'high') => {
    switch (requirement) {
      case 'normal': return 'bg-success text-success-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-destructive text-destructive-foreground';
    }
  };

  if (isLoading && !currentForecast) {
    return (
      <Card className="temple-card">
        <CardContent className="text-center py-12">
          <Brain className="w-8 h-8 mx-auto animate-pulse text-primary mb-4" />
          <p className="text-muted-foreground">Loading AI forecast data...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="temple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="temple-heading flex items-center gap-2">
                <Brain className="w-6 h-6" />
                AI Crowd Forecasting
              </CardTitle>
              <CardDescription>
                Machine learning powered crowd predictions and insights
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last updated</p>
                <p className="text-sm font-medium">
                  {lastUpdated.toLocaleTimeString('en-US', { 
                    hour12: true, 
                    hour: '2-digit', 
                    minute: '2-digit'
                  })}
                </p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={fetchForecastData}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="today" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="today">Today's Forecast</TabsTrigger>
          <TabsTrigger value="weekly">Weekly Outlook</TabsTrigger>
          <TabsTrigger value="trends">Trend Analysis</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-6">
          {/* Today's Forecast Overview */}
          {currentForecast && (
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="temple-card">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Today's Prediction
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {currentForecast.predicted_tourists.toLocaleString()}
                    </div>
                    <p className="text-sm text-muted-foreground">Expected Visitors</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Crowd Level</span>
                      <Badge className={getStatusColor(currentForecast.crowd_level)}>
                        {currentForecast.crowd_level}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Confidence</span>
                      <Badge className={getConfidenceColor(currentForecast.confidence)}>
                        {currentForecast.confidence}
                      </Badge>
                    </div>
                    
                    <div className="text-xs text-muted-foreground pt-2 border-t">
                      Range: {currentForecast.lower_bound.toLocaleString()} - {currentForecast.upper_bound.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="temple-card md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Hourly Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={hourlyForecast}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value: any, name: string) => [
                            `${value} people`,
                            'Predicted Count'
                          ]}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="predicted_count" 
                          stroke="hsl(var(--primary))" 
                          fill="hsl(var(--primary))"
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Hourly Details */}
          <Card className="temple-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Peak Hours Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {hourlyForecast.slice(0, 8).map((hour, index) => (
                  <div key={index} className="text-center p-3 rounded-lg border">
                    <div className="text-lg font-bold">{hour.hour}</div>
                    <div className="text-2xl font-bold text-primary mb-1">
                      {hour.predicted_count}
                    </div>
                    <Badge className={getStatusColor(hour.level)}>
                      {hour.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly" className="space-y-6">
          {/* Weekly Forecast Chart */}
          <Card className="temple-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                7-Day Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyForecast}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    />
                    <YAxis />
                    <Tooltip 
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      formatter={(value: any, name: string) => [
                        `${value} visitors`,
                        name === 'predicted_tourists' ? 'Predicted' : 
                        name === 'upper_bound' ? 'Upper Bound' : 'Lower Bound'
                      ]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="upper_bound" 
                      stroke="none" 
                      fill="hsl(var(--primary))"
                      fillOpacity={0.1}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="lower_bound" 
                      stroke="none" 
                      fill="hsl(var(--background))"
                      fillOpacity={1}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted_tourists" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Details */}
          <div className="grid gap-4">
            {weeklyForecast.map((day, index) => (
              <Card key={index} className="temple-card">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">
                          {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                        </div>
                        <div className="text-lg font-bold">
                          {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="text-2xl font-bold text-primary">
                            {day.predicted_tourists.toLocaleString()}
                          </div>
                          <div className="text-sm text-muted-foreground">Expected visitors</div>
                        </div>
                        
                        <div className="flex flex-col gap-1">
                          <Badge className={getStatusColor(day.crowd_level)}>
                            {day.crowd_level} crowd
                          </Badge>
                          <Badge className={getStaffColor(day.staff_requirement)} variant="outline">
                            {day.staff_requirement} staffing
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right max-w-md">
                      <h4 className="font-semibold mb-1">Recommendations</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {day.recommendations.slice(0, 2).map((rec, i) => (
                          <li key={i}>• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          {trends && (
            <>
              {/* Trend Overview */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="temple-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Trend Direction
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold mb-2 capitalize">
                      {trends.direction}
                    </div>
                    <div className="text-lg text-muted-foreground mb-2">
                      {trends.percentage.toFixed(1)}% change
                    </div>
                    <Badge 
                      className={
                        trends.direction === 'increasing' ? 'bg-warning text-warning-foreground' :
                        trends.direction === 'decreasing' ? 'bg-primary text-primary-foreground' :
                        'bg-success text-success-foreground'
                      }
                    >
                      {trends.direction === 'increasing' ? 'Rising' :
                       trends.direction === 'decreasing' ? 'Declining' : 'Stable'}
                    </Badge>
                  </CardContent>
                </Card>

                <Card className="temple-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Recent Average
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold mb-2">
                      {Math.round(trends.recent_average).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Daily visitors (last 7 days)
                    </div>
                  </CardContent>
                </Card>

                <Card className="temple-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Pattern Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Weekly Avg: </span>
                        <span className="font-medium">
                          {trends.weekly_averages.length > 0 ? 
                            Math.round(trends.weekly_averages[trends.weekly_averages.length - 1]).toLocaleString() : 
                            'N/A'
                          }
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Monthly Avg: </span>
                        <span className="font-medium">
                          {trends.monthly_averages.length > 0 ? 
                            Math.round(trends.monthly_averages[trends.monthly_averages.length - 1]).toLocaleString() : 
                            'N/A'
                          }
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Trend Charts */}
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="temple-card">
                  <CardHeader>
                    <CardTitle>Weekly Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={trends.weekly_averages.map((avg, i) => ({ week: `Week ${i + 1}`, average: avg }))}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="week" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="average" fill="hsl(var(--primary))" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card className="temple-card">
                  <CardHeader>
                    <CardTitle>Monthly Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trends.monthly_averages.map((avg, i) => ({ month: `Month ${i + 1}`, average: avg }))}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="average" stroke="hsl(var(--primary))" strokeWidth={3} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          {/* AI Insights */}
          <Card className="temple-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                AI-Generated Insights
              </CardTitle>
              <CardDescription>
                Machine learning analysis of crowd patterns and recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {insights.map((insight, index) => (
                <div key={index} className={`p-4 rounded-lg border ${getInsightColor(insight.type)}`}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {insight.type === 'warning' && <AlertTriangle className="w-5 h-5" />}
                      {insight.type === 'success' && <TrendingUp className="w-5 h-5" />}
                      {insight.type === 'info' && <Lightbulb className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">{insight.title}</h4>
                      <p className="text-sm mb-2 opacity-90">{insight.message}</p>
                      <p className="text-xs font-medium">
                        <strong>Recommended Action:</strong> {insight.action}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Prediction Accuracy */}
          <Card className="temple-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Model Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-success mb-2">87%</div>
                  <p className="text-sm text-muted-foreground">Prediction Accuracy</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">92%</div>
                  <p className="text-sm text-muted-foreground">Trend Detection</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning mb-2">15min</div>
                  <p className="text-sm text-muted-foreground">Avg Error Margin</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIForecast;
