// Live Crowd Heatmap Component for Authority Dashboard
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { api } from '@/lib/api';
import { 
  MapPin, 
  Users, 
  Clock, 
  AlertTriangle, 
  RefreshCw,
  TrendingUp,
  Activity,
  Eye
} from 'lucide-react';

interface HeatmapLocation {
  image: string | null;
  count: number;
  level: 'low' | 'medium' | 'high';
  wait_time: number;
  last_updated: string;
}

interface DensityZone {
  id: string;
  name: string;
  count: number;
  capacity: number;
  density_percentage: number;
  status: 'safe' | 'moderate' | 'critical';
  color: string;
  wait_time: number;
  level: 'low' | 'medium' | 'high';
}

interface HeatmapData {
  main_gate: HeatmapLocation;
  rear_gate: HeatmapLocation;
  hall: HeatmapLocation;
  entrance: HeatmapLocation;
}

const CrowdHeatmap: React.FC = () => {
  const [heatmapData, setHeatmapData] = useState<HeatmapData | null>(null);
  const [densityZones, setDensityZones] = useState<DensityZone[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [selectedLocation, setSelectedLocation] = useState<string>('main_gate');

  const fetchHeatmapData = async () => {
    try {
      setIsLoading(true);
      
      // Use the same real-time API as pilgrim components
      const crowdData = await api.getLiveCrowdStatus();
      const heatmaps = await api.getAllHeatmaps();
      
      // Cast crowdData to access dynamic properties
      const crowdDataAny = crowdData as any;
      
      // Transform crowd data to heatmap format
      // Use the same keys as the crowd detection API returns
      const transformedHeatmapData: HeatmapData = {
        main_gate: {
          image: heatmaps.main_gate || null,
          count: crowdDataAny.main_gate?.count || 0,
          level: crowdDataAny.main_gate?.level || 'low',
          wait_time: crowdDataAny.main_gate?.wait_time || 0,
          last_updated: crowdDataAny.main_gate?.last_updated || new Date().toISOString()
        },
        rear_gate: {
          image: heatmaps.rear_gate || null,
          count: crowdDataAny.rear_gate?.count || 0,
          level: crowdDataAny.rear_gate?.level || 'low',
          wait_time: crowdDataAny.rear_gate?.wait_time || 0,
          last_updated: crowdDataAny.rear_gate?.last_updated || new Date().toISOString()
        },
        hall: {
          image: heatmaps.hall || null,
          count: crowdDataAny.hall?.count || 0,
          level: crowdDataAny.hall?.level || 'low',
          wait_time: crowdDataAny.hall?.wait_time || crowdDataAny.hall?.waitTime || 0,
          last_updated: crowdDataAny.hall?.last_updated || new Date().toISOString()
        },
        entrance: {
          image: heatmaps.entrance || null,
          count: crowdDataAny.entrance?.count || 0,
          level: crowdDataAny.entrance?.level || 'low',
          wait_time: crowdDataAny.entrance?.wait_time || 0,
          last_updated: crowdDataAny.entrance?.last_updated || new Date().toISOString()
        }
      };
      
      setHeatmapData(transformedHeatmapData);

      // Generate density zones from real crowd data
      const locations = {
        'main_gate': { name: 'Main Gate', capacity: 100, data: crowdDataAny.main_gate },
        'rear_gate': { name: 'Rear Gate', capacity: 80, data: crowdDataAny.rear_gate },
        'hall': { name: 'Main Hall', capacity: 200, data: crowdDataAny.hall },
        'entrance': { name: 'Temple Entrance', capacity: 150, data: crowdDataAny.entrance }
      };
      
      const zones: DensityZone[] = Object.entries(locations).map(([id, location]) => {
        const count = location.data?.count || 0;
        const capacity = location.capacity;
        const density_percentage = Math.min(100, (count / capacity) * 100);
        
        let status: 'safe' | 'moderate' | 'critical';
        let color: string;
        
        if (density_percentage < 30) {
          status = 'safe';
          color = '#22c55e';
        } else if (density_percentage < 70) {
          status = 'moderate';
          color = '#f59e0b';
        } else {
          status = 'critical';
          color = '#ef4444';
        }
        
        return {
          id,
          name: location.name,
          count,
          capacity,
          density_percentage: Math.round(density_percentage * 10) / 10,
          status,
          color,
          wait_time: location.data?.wait_time || location.data?.waitTime || 0,
          level: location.data?.level || 'low'
        };
      });
      
      setDensityZones(zones);
      setLastUpdated(new Date());
      
      // Debug logging
      console.log('Heatmap data updated:', {
        crowdData: crowdData,
        heatmaps: heatmaps,
        transformedData: transformedHeatmapData
      });
      
      // Additional debug for data structure
      console.log('Crowd data structure check:', {
        gate1: crowdData.gate1,
        gate2: crowdData.gate2,
        hall: crowdData.hall,
        sanctum: crowdData.sanctum,
        overall: crowdData.overall
      });
    } catch (error) {
      console.error('Failed to fetch heatmap data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHeatmapData();
    
    // Auto-refresh every 5 seconds to match pilgrim components
    const interval = setInterval(fetchHeatmapData, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low': return 'bg-success text-success-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-destructive text-destructive-foreground';
    }
  };

  const getZoneStatusColor = (status: 'safe' | 'moderate' | 'critical') => {
    switch (status) {
      case 'safe': return 'bg-success text-success-foreground';
      case 'moderate': return 'bg-warning text-warning-foreground';
      case 'critical': return 'bg-destructive text-destructive-foreground';
    }
  };

  const locationNames = {
    main_gate: 'Main Gate',
    rear_gate: 'Rear Gate',
    hall: 'Main Hall',
    entrance: 'Temple Entrance'
  };

  if (isLoading && !heatmapData) {
    return (
      <Card className="temple-card">
        <CardContent className="text-center py-12">
          <Activity className="w-8 h-8 mx-auto animate-pulse text-primary mb-4" />
          <p className="text-muted-foreground">Loading heatmap data...</p>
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
                <MapPin className="w-6 h-6" />
                Live Crowd Heatmap
              </CardTitle>
              <CardDescription>
                Real-time crowd density visualization and analysis
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last updated</p>
                <p className="text-sm font-medium">
                  {lastUpdated.toLocaleTimeString('en-US', { 
                    hour12: true, 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={fetchHeatmapData}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="heatmap" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="heatmap">Live Heatmap</TabsTrigger>
          <TabsTrigger value="density">Density Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="heatmap" className="space-y-6">
          {/* Location Selection */}
          <Card className="temple-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Location View
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(locationNames).map(([key, name]) => (
                  <Button
                    key={key}
                    variant={selectedLocation === key ? "default" : "outline"}
                    onClick={() => setSelectedLocation(key)}
                    className="flex flex-col items-center gap-2 h-auto p-4"
                  >
                    <MapPin className="w-5 h-5" />
                    <span className="text-sm">{name}</span>
                    {heatmapData && (
                      <Badge className={getStatusColor(heatmapData[key as keyof HeatmapData]?.level || 'low')}>
                        {heatmapData[key as keyof HeatmapData]?.count || 0}
                      </Badge>
                    )}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Selected Location Heatmap */}
          {heatmapData && selectedLocation && (
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="temple-card lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    {locationNames[selectedLocation as keyof typeof locationNames]} - Live View
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    {heatmapData[selectedLocation as keyof HeatmapData]?.image ? (
                      <img
                        src={heatmapData[selectedLocation as keyof HeatmapData].image.startsWith('data:') 
                          ? heatmapData[selectedLocation as keyof HeatmapData].image 
                          : `data:image/jpeg;base64,${heatmapData[selectedLocation as keyof HeatmapData].image}`
                        }
                        alt={`${locationNames[selectedLocation as keyof typeof locationNames]} Heatmap`}
                        className="w-full h-64 object-cover rounded-lg border"
                        onError={(e) => {
                          console.log('Heatmap image failed to load for', selectedLocation);
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border flex items-center justify-center relative overflow-hidden">
                        <div className="text-center z-10">
                          <Activity className="w-12 h-12 mx-auto text-primary mb-2 animate-pulse" />
                          <p className="text-primary font-medium">Live Crowd Analysis</p>
                          <p className="text-sm text-muted-foreground">
                            {heatmapData[selectedLocation as keyof HeatmapData]?.count || 0} people detected
                          </p>
                          <div className="mt-2">
                            <Badge className={getStatusColor(heatmapData[selectedLocation as keyof HeatmapData]?.level || 'low')}>
                              {heatmapData[selectedLocation as keyof HeatmapData]?.level || 'low'} density
                            </Badge>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="mt-3"
                            onClick={fetchHeatmapData}
                            disabled={isLoading}
                          >
                            <RefreshCw className={`w-3 h-3 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
                            Generate Heatmap
                          </Button>
                        </div>
                        {/* Animated background pattern */}
                        <div className="absolute inset-0 opacity-10">
                          <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                            {Array.from({ length: 48 }).map((_, i) => (
                              <div 
                                key={i} 
                                className="border border-primary/20 animate-pulse" 
                                style={{ animationDelay: `${i * 0.1}s` }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Overlay with crowd info */}
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4" />
                        <span className="font-semibold">
                          {heatmapData[selectedLocation as keyof HeatmapData]?.count || 0} People
                        </span>
                      </div>
                      <Badge className={getStatusColor(heatmapData[selectedLocation as keyof HeatmapData]?.level || 'low')}>
                        {heatmapData[selectedLocation as keyof HeatmapData]?.level || 'low'} density
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="temple-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Location Stats
                    </div>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                      LIVE
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        Current Count
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Live Data" />
                      </span>
                      <span className="font-bold text-2xl text-primary">
                        {heatmapData[selectedLocation as keyof HeatmapData]?.count || 0}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        Crowd Level
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Live Data" />
                      </span>
                      <Badge className={getStatusColor(heatmapData[selectedLocation as keyof HeatmapData]?.level || 'low')}>
                        {heatmapData[selectedLocation as keyof HeatmapData]?.level || 'low'}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Wait Time
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Live Data" />
                      </span>
                      <span className="font-medium text-warning">
                        {heatmapData[selectedLocation as keyof HeatmapData]?.wait_time || 0} min
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <RefreshCw className="w-3 h-3" />
                        Last Updated
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {lastUpdated.toLocaleTimeString('en-US', { 
                          hour12: true, 
                          hour: '2-digit', 
                          minute: '2-digit',
                          second: '2-digit'
                        })}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        Data Source
                      </span>
                      <span className="text-xs text-success font-medium">
                        Live CCTV Feed
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-2">Recommendations</h4>
                    <div className="space-y-2">
                      {heatmapData[selectedLocation as keyof HeatmapData]?.level === 'high' && (
                        <div className="p-2 rounded bg-destructive/10 border border-destructive/20">
                          <p className="text-sm text-destructive font-medium">High Density Alert</p>
                          <p className="text-xs text-muted-foreground">Deploy additional staff</p>
                        </div>
                      )}
                      {heatmapData[selectedLocation as keyof HeatmapData]?.level === 'medium' && (
                        <div className="p-2 rounded bg-warning/10 border border-warning/20">
                          <p className="text-sm text-warning font-medium">Monitor Closely</p>
                          <p className="text-xs text-muted-foreground">Prepare crowd control measures</p>
                        </div>
                      )}
                      {heatmapData[selectedLocation as keyof HeatmapData]?.level === 'low' && (
                        <div className="p-2 rounded bg-success/10 border border-success/20">
                          <p className="text-sm text-success font-medium">Normal Operations</p>
                          <p className="text-xs text-muted-foreground">Continue current staffing</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="density" className="space-y-6">
          {/* Density Zones Overview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {densityZones.map((zone) => (
              <Card key={zone.id} className="temple-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center justify-between">
                    {zone.name}
                    <Badge className={getZoneStatusColor(zone.status)}>
                      {zone.status}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Occupancy</span>
                      <span className="font-medium">{zone.count}/{zone.capacity}</span>
                    </div>
                    <Progress 
                      value={zone.density_percentage} 
                      className="h-2"
                      style={{
                        '--progress-background': zone.color
                      } as React.CSSProperties}
                    />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{zone.density_percentage}% capacity</span>
                      <span>{zone.wait_time}min wait</span>
                    </div>
                  </div>

                  {zone.status === 'critical' && (
                    <div className="p-2 rounded bg-destructive/10 border border-destructive/20">
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-destructive" />
                        <span className="text-xs font-medium text-destructive">Critical Density</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Density Analysis Summary */}
          <Card className="temple-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Density Analysis Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-success mb-2">
                    {densityZones.filter(z => z.status === 'safe').length}
                  </div>
                  <p className="text-sm text-muted-foreground">Safe Zones</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning mb-2">
                    {densityZones.filter(z => z.status === 'moderate').length}
                  </div>
                  <p className="text-sm text-muted-foreground">Moderate Zones</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-destructive mb-2">
                    {densityZones.filter(z => z.status === 'critical').length}
                  </div>
                  <p className="text-sm text-muted-foreground">Critical Zones</p>
                </div>
              </div>

              {densityZones.filter(z => z.status === 'critical').length > 0 && (
                <div className="mt-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    <h4 className="font-semibold text-destructive">Critical Density Alert</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {densityZones.filter(z => z.status === 'critical').length} location(s) require immediate attention. 
                    Consider implementing crowd control measures.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CrowdHeatmap;
