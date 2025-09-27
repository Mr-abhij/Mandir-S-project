// // Live Crowd Status Component
// import React, { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Progress } from '@/components/ui/progress';
// import { api, CrowdStatus as CrowdStatusType } from '@/lib/api';
// import { Users, Clock, MapPin, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

// const CrowdStatus: React.FC = () => {
//   const [crowdData, setCrowdData] = useState<CrowdStatusType | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

//   const fetchCrowdStatus = async () => {
//     setIsLoading(true);
//     try {
//       const data = await api.getCrowdStatus();
//       setCrowdData(data);
//       setLastUpdated(new Date());
//     } catch (error) {
//       console.error('Failed to fetch crowd status:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCrowdStatus();
    
//     // Auto-refresh every 30 seconds
//     const interval = setInterval(fetchCrowdStatus, 30000);
//     return () => clearInterval(interval);
//   }, []);

//   const getStatusColor = (level: 'low' | 'medium' | 'high') => {
//     switch (level) {
//       case 'low':
//         return 'bg-success text-success-foreground';
//       case 'medium':
//         return 'bg-warning text-warning-foreground';
//       case 'high':
//         return 'bg-destructive text-destructive-foreground';
//     }
//   };

//   const getProgressValue = (count: number) => {
//     // Assuming max capacity of 100 for visualization
//     return Math.min((count / 100) * 100, 100);
//   };

//   const areas = [
//     { key: 'gate1', name: 'Gate 1 - Main Entrance', icon: MapPin },
//     { key: 'gate2', name: 'Gate 2 - Side Entrance', icon: MapPin },
//     { key: 'hall', name: 'Main Hall', icon: Users },
//     { key: 'sanctum', name: 'Inner Sanctum', icon: Users },
//   ];

//   if (isLoading && !crowdData) {
//     return (
//       <div className="max-w-4xl mx-auto">
//         <Card className="temple-card">
//           <CardContent className="text-center py-12">
//             <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
//             <p className="text-muted-foreground">Loading live crowd data...</p>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto space-y-6">
//       <Card className="temple-card">
//         <CardHeader>
//           <div className="flex items-center justify-between">
//             <div>
//               <CardTitle className="temple-heading flex items-center gap-2">
//                 <Users className="w-6 h-6" />
//                 Live Crowd Status
//               </CardTitle>
//               <CardDescription>
//                 Real-time temple occupancy and wait times
//               </CardDescription>
//             </div>
//             <div className="flex items-center gap-4">
//               <div className="text-right">
//                 <p className="text-sm text-muted-foreground">Last updated</p>
//                 <p className="text-sm font-medium">{lastUpdated.toLocaleTimeString()}</p>
//               </div>
//               <Button 
//                 variant="outline" 
//                 size="sm"
//                 onClick={fetchCrowdStatus}
//                 disabled={isLoading}
//               >
//                 <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//       </Card>

//       {crowdData && (
//         <>
//           {/* Overall Status */}
//           <Card className="temple-card">
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h3 className="text-lg font-semibold mb-2">Overall Temple Status</h3>
//                   <p className="text-muted-foreground">Current crowd density level</p>
//                 </div>
//                 <Badge className={`${getStatusColor(crowdData.overall)} text-lg px-4 py-2`}>
//                   {crowdData.overall.toUpperCase()}
//                 </Badge>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Area-wise Status */}
//           <div className="grid md:grid-cols-2 gap-6">
//             {areas.map((area) => {
//               const areaData = crowdData[area.key as keyof CrowdStatusType] as any;
//               const Icon = area.icon;
              
//               return (
//                 <Card key={area.key} className="temple-card">
//                   <CardContent className="p-6">
//                     <div className="flex items-start justify-between mb-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 temple-gradient rounded-lg flex items-center justify-center">
//                           <Icon className="w-5 h-5 text-primary-foreground" />
//                         </div>
//                         <div>
//                           <h3 className="font-semibold">{area.name}</h3>
//                           <p className="text-sm text-muted-foreground">
//                             {areaData.count} people present
//                           </p>
//                         </div>
//                       </div>
//                       <Badge className={getStatusColor(areaData.level)}>
//                         {areaData.level}
//                       </Badge>
//                     </div>
                    
//                     <div className="space-y-3">
//                       <div>
//                         <div className="flex justify-between text-sm mb-1">
//                           <span>Occupancy</span>
//                           <span>{areaData.count}/100</span>
//                         </div>
//                         <Progress 
//                           value={getProgressValue(areaData.count)} 
//                           className="h-2"
//                         />
//                       </div>
                      
//                       <div className="flex items-center justify-between pt-2 border-t border-border">
//                         <div className="flex items-center gap-2">
//                           <Clock className="w-4 h-4 text-muted-foreground" />
//                           <span className="text-sm font-medium">Wait Time</span>
//                         </div>
//                         <div className="flex items-center gap-1">
//                           <span className="text-lg font-bold text-primary">
//                             {areaData.waitTime}
//                           </span>
//                           <span className="text-sm text-muted-foreground">mins</span>
//                           {areaData.waitTime < 15 ? (
//                             <TrendingDown className="w-4 h-4 text-success ml-1" />
//                           ) : (
//                             <TrendingUp className="w-4 h-4 text-warning ml-1" />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </div>

//           {/* Recommendations */}
//           <Card className="temple-card">
//             <CardContent className="p-6">
//               <h3 className="font-semibold mb-4 flex items-center gap-2">
//                 <TrendingUp className="w-5 h-5 text-primary" />
//                 Smart Recommendations
//               </h3>
//               <div className="grid gap-3">
//                 {crowdData.gate2.waitTime < crowdData.gate1.waitTime && (
//                   <div className="p-3 rounded-lg bg-success/10 border border-success/20">
//                     <p className="text-sm font-medium text-success-foreground">
//                       💡 Gate 2 has shorter wait times ({crowdData.gate2.waitTime} mins vs {crowdData.gate1.waitTime} mins)
//                     </p>
//                   </div>
//                 )}
//                 {crowdData.overall === 'high' && (
//                   <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
//                     <p className="text-sm font-medium text-warning-foreground">
//                       ⏰ Consider visiting during early morning or late evening for better experience
//                     </p>
//                   </div>
//                 )}
//                 {crowdData.sanctum.level === 'low' && (
//                   <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
//                     <p className="text-sm font-medium text-primary">
//                       🙏 Perfect time for peaceful darshan at the Inner Sanctum
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </CardContent>
//           </Card>
//         </>
//       )}
//     </div>
//   );
// };

// export default CrowdStatus;


// Live Crowd Status Component with Prediction Integration
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { api, CrowdStatus as CrowdStatusType } from '@/lib/api';
import { predictionApi, PredictionData, ForecastData, TrendData } from '@/lib/predictionApi';
import { Users, Clock, MapPin, RefreshCw, TrendingUp, TrendingDown, BarChart3, Calendar, Brain } from 'lucide-react';

const CrowdStatus: React.FC = () => {
  const [crowdData, setCrowdData] = useState<CrowdStatusType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  
  // Prediction data states
  const [predictionData, setPredictionData] = useState<PredictionData | null>(null);
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [trendData, setTrendData] = useState<TrendData | null>(null);
  const [isPredictionLoading, setIsPredictionLoading] = useState(false);
  const [predictionError, setPredictionError] = useState<string | null>(null);
  const [isApiAvailable, setIsApiAvailable] = useState(false);

  const fetchCrowdStatus = async () => {
    setIsLoading(true);
    try {
      const data = await api.getCrowdStatus();
      const defaultData: CrowdStatusType = {
        overall: 'low',
        gate1: { count: 0, level: 'low', waitTime: 0 },
        gate2: { count: 0, level: 'low', waitTime: 0 },
        hall: { count: 0, level: 'low', waitTime: 0 },
        sanctum: { count: 0, level: 'low', waitTime: 0 },
        lastUpdated: new Date().toISOString(), // ✅ include lastUpdated
      };
      setCrowdData(data || defaultData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch crowd status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPredictionData = async () => {
    setIsPredictionLoading(true);
    setPredictionError(null);
    
    try {
      // Check if API is available
      const available = await predictionApi.isApiAvailable();
      setIsApiAvailable(available);
      
      if (!available) {
        setPredictionError('Prediction API is not available');
        return;
      }

      // Fetch all prediction data in parallel
      const [currentPrediction, forecast, trends] = await Promise.all([
        predictionApi.getCurrentPrediction(),
        predictionApi.getForecast(7),
        predictionApi.getTrends()
      ]);

      setPredictionData(currentPrediction);
      setForecastData(forecast);
      setTrendData(trends);
    } catch (error) {
      console.error('Failed to fetch prediction data:', error);
      setPredictionError(error instanceof Error ? error.message : 'Failed to fetch prediction data');
    } finally {
      setIsPredictionLoading(false);
    }
  };

  useEffect(() => {
    fetchCrowdStatus();
    fetchPredictionData();
    
    const interval = setInterval(fetchCrowdStatus, 30000);
    const predictionInterval = setInterval(fetchPredictionData, 300000); // Refresh predictions every 5 minutes
    
    return () => {
      clearInterval(interval);
      clearInterval(predictionInterval);
    };
  }, []);

  const getStatusColor = (level: 'low' | 'medium' | 'high' | string) => {
    switch (level) {
      case 'low':
        return 'bg-success text-success-foreground';
      case 'medium':
        return 'bg-warning text-warning-foreground';
      case 'high':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getProgressValue = (count?: number) => {
    if (!count || count <= 0) return 0;
    return Math.min((count / 100) * 100, 100);
  };

  const areas = [
    { key: 'gate1', name: 'Gate 1 - Main Entrance', icon: MapPin },
    { key: 'gate2', name: 'Gate 2 - Side Entrance', icon: MapPin },
    { key: 'hall', name: 'Main Hall', icon: Users },
    { key: 'sanctum', name: 'Inner Sanctum', icon: Users },
  ];

  if (isLoading && !crowdData) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="temple-card">
          <CardContent className="text-center py-12">
            <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Loading live crowd data...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="temple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="temple-heading flex items-center gap-2">
                <Users className="w-6 h-6" />
                Live Crowd Status
              </CardTitle>
              <CardDescription>
                Real-time temple occupancy and wait times
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last updated</p>
                <p className="text-sm font-medium">{lastUpdated.toLocaleTimeString()}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={fetchCrowdStatus}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {crowdData && (
        <>
          {/* Overall Status */}
          <Card className="temple-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Overall Temple Status</h3>
                  <p className="text-muted-foreground">Current crowd density level</p>
                </div>
                <Badge className={`${getStatusColor(crowdData.overall)} text-lg px-4 py-2`}>
                  {crowdData.overall?.toUpperCase() || 'N/A'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Area-wise Status */}
          <div className="grid md:grid-cols-2 gap-6">
            {areas.map((area) => {
              const areaData = (crowdData[area.key as keyof CrowdStatusType] as any) || {};
              const Icon = area.icon;
              
              return (
                <Card key={area.key} className="temple-card">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 temple-gradient rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{area.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {areaData.count || 0} people present
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(areaData.level)}>
                        {areaData.level || 'N/A'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Occupancy</span>
                          <span>{areaData.count || 0}/100</span>
                        </div>
                        <Progress 
                          value={getProgressValue(areaData.count)} 
                          className={`h-2 ${areaData.count && areaData.count > 0 ? '' : 'bg-gray-200'}`}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Wait Time</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-lg font-bold text-primary">
                            {areaData.waitTime || 0}
                          </span>
                          <span className="text-sm text-muted-foreground">mins</span>
                          {(areaData.waitTime || 0) < 15 ? (
                            <TrendingDown className="w-4 h-4 text-success ml-1" />
                          ) : (
                            <TrendingUp className="w-4 h-4 text-warning ml-1" />
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* AI Predictions Section */}
          {isApiAvailable && (
            <>
              {/* Current Prediction */}
              {predictionData && (
                <Card className="temple-card">
                  <CardHeader>
                    <CardTitle className="temple-heading flex items-center gap-2">
                      <Brain className="w-6 h-6" />
                      AI-Powered Crowd Prediction
                    </CardTitle>
                    <CardDescription>
                      Machine learning predictions based on 3 years of historical data
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">
                          {predictionData.predicted_tourists.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">Expected Tourists Today</div>
                        <Badge className={getStatusColor(predictionData.crowd_level)}>
                          {predictionData.crowd_level.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-muted-foreground mb-1">Confidence Range</div>
                        <div className="text-sm">
                          {predictionData.lower_bound.toLocaleString()} - {predictionData.upper_bound.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Confidence: {predictionData.confidence || 'medium'}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-muted-foreground mb-1">Prediction Date</div>
                        <div className="text-sm">
                          {new Date(predictionData.date).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Generated by Prophet AI
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* 7-Day Forecast */}
              {forecastData && (
                <Card className="temple-card">
                  <CardHeader>
                    <CardTitle className="temple-heading flex items-center gap-2">
                      <Calendar className="w-6 h-6" />
                      7-Day Forecast
                    </CardTitle>
                    <CardDescription>
                      Predicted tourist footfall for the next week
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid gap-4">
                      {forecastData.forecast.map((day, index) => (
                        <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                          <div className="flex items-center gap-4">
                            <div className="text-sm font-medium">
                              {new Date(day.date).toLocaleDateString('en-US', { 
                                weekday: 'short', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </div>
                            <div className="text-lg font-semibold">
                              {day.predicted_tourists.toLocaleString()}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              ({day.lower_bound.toLocaleString()} - {day.upper_bound.toLocaleString()})
                            </div>
                          </div>
                          <Badge className={getStatusColor(day.crowd_level)}>
                            {day.crowd_level}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Trend Analysis */}
              {trendData && (
                <Card className="temple-card">
                  <CardHeader>
                    <CardTitle className="temple-heading flex items-center gap-2">
                      <BarChart3 className="w-6 h-6" />
                      Trend Analysis
                    </CardTitle>
                    <CardDescription>
                      Historical patterns and trend insights
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Recent Trend</h4>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl font-bold">
                            {trendData.trend_direction === 'increasing' ? '↗️' : '↘️'}
                          </span>
                          <span className="text-lg font-semibold capitalize">
                            {trendData.trend_direction}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            by {trendData.trend_percentage}%
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Recent average: {trendData.recent_average.toLocaleString()} tourists
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Weekly Pattern</h4>
                        <div className="space-y-2">
                          {trendData.weekly_averages.map((avg, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span>Week {index + 1}:</span>
                              <span className="font-medium">{Math.round(avg).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* Prediction Error State */}
          {predictionError && (
            <Card className="temple-card">
              <CardContent className="p-6">
                <div className="text-center text-muted-foreground">
                  <Brain className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Prediction data unavailable</p>
                  <p className="text-xs mt-1">{predictionError}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={fetchPredictionData}
                    className="mt-3"
                    disabled={isPredictionLoading}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isPredictionLoading ? 'animate-spin' : ''}`} />
                    Retry
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recommendations */}
          <Card className="temple-card">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Smart Recommendations
              </h3>
              <div className="grid gap-3">
                {crowdData.gate2?.waitTime < crowdData.gate1?.waitTime && (
                  <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                    <p className="text-sm font-medium text-success-foreground">
                      💡 Gate 2 has shorter wait times ({crowdData.gate2?.waitTime || 0} mins vs {crowdData.gate1?.waitTime || 0} mins)
                    </p>
                  </div>
                )}
                {crowdData.overall === 'high' && (
                  <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                    <p className="text-sm font-medium text-warning-foreground">
                      ⏰ Consider visiting during early morning or late evening for better experience
                    </p>
                  </div>
                )}
                {crowdData.sanctum?.level === 'low' && (
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm font-medium text-primary">
                      🙏 Perfect time for peaceful darshan at the Inner Sanctum
                    </p>
                  </div>
                )}
                {predictionData && predictionData.crowd_level === 'high' && (
                  <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                    <p className="text-sm font-medium text-warning-foreground">
                      🤖 AI predicts high crowd today ({predictionData.predicted_tourists.toLocaleString()} expected) - consider visiting tomorrow
                    </p>
                  </div>
                )}
                {predictionData && predictionData.crowd_level === 'low' && (
                  <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                    <p className="text-sm font-medium text-success-foreground">
                      🤖 AI predicts low crowd today ({predictionData.predicted_tourists.toLocaleString()} expected) - perfect time to visit!
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default CrowdStatus;

