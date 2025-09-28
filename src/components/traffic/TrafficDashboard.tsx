import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
// import RealTimeParkingMap from './RealTimeParkingMap';
import { 
  Car, 
  Bus, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  Navigation, 
  Users,
  RefreshCw,
  Shield,
  Route,
  ParkingCircle
} from 'lucide-react';

interface ParkingLot {
  id: string;
  name: string;
  total_spaces: number;
  occupied_spaces: number;
  available_spaces: number;
  location: { lat: number; lng: number };
  distance_to_temple: string;
  walking_time: string;
  price_per_hour: number;
  facilities: string[];
  status: 'available' | 'nearly_full' | 'full';
}

interface ShuttleRoute {
  id: string;
  name: string;
  stops: Array<{
    name: string;
    lat: number;
    lng: number;
    eta: string;
  }>;
  frequency: string;
  operating_hours: string;
  current_buses: Array<{
    id: string;
    location: { lat: number; lng: number };
    next_stop: string;
    eta: string;
    capacity: number;
    occupied: number;
  }>;
}

interface TrafficData {
  road_id: string;
  name: string;
  current_flow: 'light' | 'moderate' | 'heavy';
  average_speed: number;
  congestion_level: number;
  estimated_delay: string;
  alternative_routes: string[];
  police_deployed: boolean;
  last_updated: string;
}

const TrafficDashboard: React.FC = () => {
  const [parkingLots, setParkingLots] = useState<ParkingLot[]>([]);
  const [shuttleRoutes, setShuttleRoutes] = useState<ShuttleRoute[]>([]);
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const API_BASE = 'http://localhost:5002/api';

  const fetchTrafficData = async () => {
    setIsLoading(true);
    try {
      const [parkingRes, shuttleRes, trafficRes] = await Promise.all([
        fetch(`${API_BASE}/parking/lots`),
        fetch(`${API_BASE}/shuttles/routes`),
        fetch(`${API_BASE}/traffic/status`)
      ]);

      if (parkingRes.ok) {
        const parkingData = await parkingRes.json();
        setParkingLots(parkingData.data);
      }

      if (shuttleRes.ok) {
        const shuttleData = await shuttleRes.json();
        setShuttleRoutes(shuttleData.data);
      }

      if (trafficRes.ok) {
        const trafficResponse = await trafficRes.json();
        setTrafficData(trafficResponse.data);
      }

      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch traffic data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTrafficData();
    const interval = setInterval(fetchTrafficData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
      case 'light':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'nearly_full':
      case 'moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'full':
      case 'heavy':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const reserveParking = async (lotId: string) => {
    try {
      const response = await fetch(`${API_BASE}/parking/reserve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lot_id: lotId, duration_hours: 2 })
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Parking reserved! Reservation ID: ${result.data.reservation_id}\nCost: ₹${result.data.total_cost}\nExpires in 15 minutes`);
        fetchTrafficData(); // Refresh data
      }
    } catch (error) {
      console.error('Failed to reserve parking:', error);
      alert('Failed to reserve parking. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <Card>
          <CardContent className="text-center py-12">
            <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Loading traffic and mobility data...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Route className="w-6 h-6" />
                Traffic & Mobility Management
              </CardTitle>
              <CardDescription>
                Real-time parking, shuttle tracking, and traffic monitoring
              </CardDescription>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={fetchTrafficData}
              disabled={isLoading}
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="text-center p-6">
            <ParkingCircle className="w-8 h-8 mx-auto text-blue-600 mb-2" />
            <div className="text-2xl font-bold text-blue-600">
              {parkingLots.reduce((sum, lot) => sum + lot.available_spaces, 0)}
            </div>
            <p className="text-sm text-muted-foreground">Available Parking</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="text-center p-6">
            <Bus className="w-8 h-8 mx-auto text-green-600 mb-2" />
            <div className="text-2xl font-bold text-green-600">
              {shuttleRoutes.reduce((sum, route) => sum + route.current_buses.length, 0)}
            </div>
            <p className="text-sm text-muted-foreground">Active Shuttles</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="text-center p-6">
            <Navigation className="w-8 h-8 mx-auto text-orange-600 mb-2" />
            <div className="text-2xl font-bold text-orange-600">
              {trafficData.filter(road => road.current_flow === 'light').length}
            </div>
            <p className="text-sm text-muted-foreground">Clear Routes</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="text-center p-6">
            <Shield className="w-8 h-8 mx-auto text-purple-600 mb-2" />
            <div className="text-2xl font-bold text-purple-600">
              {trafficData.filter(road => road.police_deployed).length}
            </div>
            <p className="text-sm text-muted-foreground">Police Deployed</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="parking" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="parking">Parking Overview</TabsTrigger>
          <TabsTrigger value="shuttles">Shuttle Tracking</TabsTrigger>
          <TabsTrigger value="traffic">Traffic Status</TabsTrigger>
        </TabsList>


        {/* Parking Management */}
        <TabsContent value="parking" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {parkingLots.map((lot) => (
              <Card key={lot.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{lot.name}</CardTitle>
                    <Badge className={getStatusColor(lot.status)}>
                      {lot.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {lot.distance_to_temple} • {lot.walking_time} walk
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-2xl font-bold text-green-600">
                        {lot.available_spaces}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        of {lot.total_spaces} spaces
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">
                        ₹{lot.price_per_hour}/hr
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Parking fee
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Facilities:</div>
                    <div className="flex flex-wrap gap-1">
                      {lot.facilities.map((facility, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {facility}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="w-full" 
                    disabled={lot.status === 'full'}
                    onClick={() => reserveParking(lot.id)}
                  >
                    <Car className="w-4 h-4 mr-2" />
                    {lot.status === 'full' ? 'Full' : 'Reserve Spot'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Shuttle Tracking */}
        <TabsContent value="shuttles" className="space-y-4">
          {shuttleRoutes.map((route) => (
            <Card key={route.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bus className="w-5 h-5" />
                  {route.name}
                </CardTitle>
                <CardDescription>
                  {route.frequency} • {route.operating_hours}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Route Stops */}
                <div>
                  <h4 className="font-medium mb-2">Route Stops:</h4>
                  <div className="space-y-2">
                    {route.stops.map((stop, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">{stop.name}</span>
                        </div>
                        <Badge variant="outline">{stop.eta}</Badge>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Active Buses */}
                <div>
                  <h4 className="font-medium mb-2">Active Buses:</h4>
                  <div className="grid gap-3">
                    {route.current_buses.map((bus) => (
                      <div key={bus.id} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Bus className="w-4 h-4 text-blue-600" />
                            <span className="font-medium">{bus.id}</span>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800">
                            {bus.eta} to {bus.next_stop}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {bus.occupied}/{bus.capacity}
                            </span>
                            <span className="text-muted-foreground">
                              {bus.capacity - bus.occupied} seats available
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Traffic Status */}
        <TabsContent value="traffic" className="space-y-4">
          <div className="grid gap-4">
            {trafficData.map((road) => (
              <Card key={road.road_id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{road.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Navigation className="w-3 h-3" />
                          {road.average_speed} km/h avg speed
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {road.estimated_delay} delay
                        </span>
                        {road.police_deployed && (
                          <span className="flex items-center gap-1 text-blue-600">
                            <Shield className="w-3 h-3" />
                            Police deployed
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(road.current_flow)}>
                        {road.current_flow} traffic
                      </Badge>
                      <div className="text-sm text-muted-foreground mt-1">
                        {road.congestion_level}% congested
                      </div>
                    </div>
                  </div>

                  {/* Congestion Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Congestion Level</span>
                      <span>{road.congestion_level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          road.congestion_level > 80 ? 'bg-red-500' :
                          road.congestion_level > 50 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${road.congestion_level}%` }}
                      />
                    </div>
                  </div>

                  {road.congestion_level > 70 && (
                    <Alert className="mt-4">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        High congestion detected. Consider alternative routes: {road.alternative_routes.join(', ')}
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Last Updated */}
      <Card>
        <CardContent className="text-center py-4">
          <p className="text-sm text-muted-foreground">
            Last updated: {lastUpdated.toLocaleString()}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default TrafficDashboard;
