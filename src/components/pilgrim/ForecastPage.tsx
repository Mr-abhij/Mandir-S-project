// AI Crowd Forecast Component
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { api, ForecastData } from '@/lib/api';
import { BarChart3, TrendingUp, Brain, Clock, RefreshCw } from 'lucide-react';

const ForecastPage: React.FC = () => {
  const [forecastData, setForecastData] = useState<ForecastData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedView, setSelectedView] = useState<'today' | 'week'>('today');

  const fetchForecast = async () => {
    setIsLoading(true);
    try {
      const data = await api.getForecast();
      setForecastData(data);
    } catch (error) {
      console.error('Failed to fetch forecast:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast();
  }, [selectedView]);

  const getPeakHours = () => {
    if (!forecastData.length) return [];
    const sorted = [...forecastData].sort((a, b) => b.predicted - a.predicted);
    return sorted.slice(0, 3);
  };

  const getBestTimes = () => {
    if (!forecastData.length) return [];
    const sorted = [...forecastData].sort((a, b) => a.predicted - b.predicted);
    return sorted.slice(0, 3);
  };

  const getAccuracy = () => {
    if (!forecastData.length) return 0;
    const accuracies = forecastData.map(item => {
      const accuracy = 100 - Math.abs(item.predicted - item.current);
      return Math.max(0, accuracy);
    });
    return Math.round(accuracies.reduce((sum, acc) => sum + acc, 0) / accuracies.length);
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto">
        <Card className="temple-card">
          <CardContent className="text-center py-12">
            <Brain className="w-8 h-8 mx-auto animate-pulse text-primary mb-4" />
            <p className="text-muted-foreground">AI is analyzing crowd patterns...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Card className="temple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="temple-heading flex items-center gap-2">
                <Brain className="w-6 h-6" />
                AI Crowd Forecast
              </CardTitle>
              <CardDescription>
                Intelligent predictions for optimal visit planning
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <Select value={selectedView} onValueChange={(value: 'today' | 'week') => setSelectedView(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                size="sm"
                onClick={fetchForecast}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* AI Accuracy Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto temple-gradient rounded-full flex items-center justify-center mb-3">
              <TrendingUp className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary">{getAccuracy()}%</h3>
            <p className="text-sm text-muted-foreground">Prediction Accuracy</p>
          </CardContent>
        </Card>
        
        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-success rounded-full flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-success-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-success">
              {getBestTimes()[0]?.time || 'N/A'}
            </h3>
            <p className="text-sm text-muted-foreground">Best Visit Time</p>
          </CardContent>
        </Card>
        
        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-warning rounded-full flex items-center justify-center mb-3">
              <BarChart3 className="w-6 h-6 text-warning-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-warning">
              {Math.max(...forecastData.map(d => d.predicted)) || 0}
            </h3>
            <p className="text-sm text-muted-foreground">Peak Crowd (mins)</p>
          </CardContent>
        </Card>
      </div>

      {/* Forecast Chart */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Wait Time Forecast
          </CardTitle>
          <CardDescription>
            Predicted vs actual wait times throughout the day
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis label={{ value: 'Wait Time (mins)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value, name) => [
                    `${value} minutes`,
                    name === 'predicted' ? 'AI Predicted' : 'Current Actual'
                  ]}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="current" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: 'hsl(var(--success))', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Smart Recommendations */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-success">
              <TrendingUp className="w-5 h-5" />
              Best Times to Visit
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {getBestTimes().map((time, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="text-success border-success">
                    #{index + 1}
                  </Badge>
                  <div>
                    <p className="font-medium">{time.time}</p>
                    <p className="text-sm text-muted-foreground">Morning/Evening</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-success">{time.predicted} mins</p>
                  <p className="text-xs text-muted-foreground">Expected wait</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-warning">
              <BarChart3 className="w-5 h-5" />
              Peak Hours to Avoid
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {getPeakHours().map((time, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-warning/10 border border-warning/20">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="text-warning border-warning">
                    #{index + 1}
                  </Badge>
                  <div>
                    <p className="font-medium">{time.time}</p>
                    <p className="text-sm text-muted-foreground">High traffic</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-warning">{time.predicted} mins</p>
                  <p className="text-xs text-muted-foreground">Expected wait</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <h4 className="font-semibold text-primary mb-2">📊 Pattern Analysis</h4>
              <p className="text-sm text-foreground">
                Based on historical data, weekday mornings (6-9 AM) typically have 40% less crowd than peak hours.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
              <h4 className="font-semibold text-accent mb-2">🎯 Personalized Suggestion</h4>
              <p className="text-sm text-foreground">
                For optimal darshan experience, we recommend visiting at {getBestTimes()[0]?.time} with expected wait time of {getBestTimes()[0]?.predicted} minutes.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForecastPage;