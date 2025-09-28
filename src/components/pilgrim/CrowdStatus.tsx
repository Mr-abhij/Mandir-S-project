// Live Crowd Status Component
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { api, CrowdStatus as CrowdStatusType } from '@/lib/api';
import { Users, Clock, MapPin, RefreshCw, TrendingUp, TrendingDown, Camera, Wifi, WifiOff, Eye, EyeOff } from 'lucide-react';

const CrowdStatus: React.FC = () => {
  const [crowdData, setCrowdData] = useState<CrowdStatusType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [heatmaps, setHeatmaps] = useState<{[key: string]: string}>({});
  const [showHeatmaps, setShowHeatmaps] = useState(false);
  const [isLoadingHeatmaps, setIsLoadingHeatmaps] = useState(false);

  const fetchCrowdStatus = async () => {
    setIsLoading(true);
    try {
      const data = await api.getLiveCrowdStatus();
      setCrowdData(data);
      setLastUpdated(new Date());
      setIsLiveConnected(true);
    } catch (error) {
      console.error('Failed to fetch live crowd status:', error);
      setIsLiveConnected(false);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchHeatmaps = async () => {
    setIsLoadingHeatmaps(true);
    try {
      const heatmapData = await api.getAllHeatmaps();
      setHeatmaps(heatmapData);
    } catch (error) {
      console.error('Failed to fetch heatmaps:', error);
    } finally {
      setIsLoadingHeatmaps(false);
    }
  };

  useEffect(() => {
    fetchCrowdStatus();
    
    // Auto-refresh every 5 seconds for live data
    const interval = setInterval(fetchCrowdStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low':
        return 'bg-success text-success-foreground';
      case 'medium':
        return 'bg-warning text-warning-foreground';
      case 'high':
        return 'bg-destructive text-destructive-foreground';
    }
  };

  const getProgressValue = (count: number) => {
    // Assuming max capacity of 100 for visualization
    return Math.min((count / 100) * 100, 100);
  };

  const areas = [
    { key: 'main_gate', name: 'Main Gate - CCTV', icon: Camera },
    { key: 'rear_gate', name: 'Rear Gate - CCTV', icon: Camera },
    { key: 'hall', name: 'Main Hall - CCTV', icon: Camera },
    { key: 'entrance', name: 'Entrance - CCTV', icon: Camera },
  ];

  if (isLoading && !crowdData) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="temple-card">
          <CardContent className="text-center py-12">
            <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Loading live crowd data from CCTV...</p>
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
                {isLiveConnected ? (
                  <Wifi className="w-4 h-4 text-green-500" />
                ) : (
                  <WifiOff className="w-4 h-4 text-red-500" />
                )}
              </CardTitle>
              <CardDescription>
                Real-time temple occupancy from CCTV cameras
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
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setShowHeatmaps(!showHeatmaps);
                    if (!showHeatmaps) fetchHeatmaps();
                  }}
                  disabled={isLoadingHeatmaps}
                >
                  {showHeatmaps ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {showHeatmaps ? 'Hide Heatmaps' : 'Show Heatmaps'}
                </Button>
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
                  <p className="text-muted-foreground">Current crowd density level from CCTV</p>
                </div>
                <Badge className={`${getStatusColor(crowdData.overall)} text-lg px-4 py-2`}>
                  {crowdData.overall.toUpperCase()}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Area-wise Status */}
          <div className="grid md:grid-cols-2 gap-6">
            {areas.map((area) => {
              const areaData = crowdData[area.key as keyof CrowdStatusType] as any;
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
                            {areaData.count} people detected
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(areaData.level)}>
                        {areaData.level}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Occupancy</span>
                          <span>{areaData.count}/100</span>
                        </div>
                        <Progress 
                          value={getProgressValue(areaData.count)} 
                          className="h-2"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>Wait time</span>
                        </div>
                        <span className="font-medium">
                          {areaData.wait_time} minutes
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Heatmap Visualization */}
          {showHeatmaps && (
            <Card className="temple-card">
              <CardHeader>
                <CardTitle className="temple-heading flex items-center gap-2">
                  <Camera className="w-6 h-6" />
                  Crowd Density Heatmaps
                </CardTitle>
                <CardDescription>
                  Real-time heatmap visualization showing crowd density patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingHeatmaps ? (
                  <div className="text-center py-8">
                    <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground">Generating heatmaps...</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {areas.map((area) => {
                      const heatmapImage = heatmaps[area.key];
                      return (
                        <div key={area.key} className="space-y-3">
                          <h3 className="font-semibold flex items-center gap-2">
                            <Camera className="w-4 h-4" />
                            {area.name}
                          </h3>
                          {heatmapImage ? (
                            <div className="relative">
                              <img 
                                src={heatmapImage} 
                                alt={`Heatmap for ${area.name}`}
                                className="w-full h-48 object-cover rounded-lg border"
                              />
                              <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                                Live Heatmap
                              </div>
                            </div>
                          ) : (
                            <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">
                              <p className="text-muted-foreground">Heatmap not available</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Live Status Indicator */}
          <Card className="temple-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isLiveConnected ? 'bg-green-500' : 'bg-red-500'}`} />
                  <div>
                    <h3 className="font-semibold">
                      {isLiveConnected ? 'Live CCTV Feed Active' : 'CCTV Feed Disconnected'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {isLiveConnected 
                        ? 'Real-time crowd detection from video streams' 
                        : 'Unable to connect to crowd detection API'
                      }
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Detection Status</p>
                  <Badge variant={isLiveConnected ? 'default' : 'destructive'}>
                    {isLiveConnected ? 'ACTIVE' : 'OFFLINE'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default CrowdStatus;