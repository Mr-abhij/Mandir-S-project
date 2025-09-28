import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  AlertTriangle, 
  Shield, 
  Users, 
  Activity, 
  Zap, 
  Eye, 
  Phone, 
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Siren,
  UserCheck,
  Route
} from 'lucide-react';

interface PanicDetection {
  sensors: Array<{
    id: string;
    location: string;
    status: string;
    crowd_density: number;
  }>;
  ai_analysis: {
    crowd_behavior: string;
    movement_pattern: string;
    noise_level: string;
    panic_probability: number;
  };
}

interface EmergencyAlert {
  id: string;
  type: string;
  location: string;
  severity: string;
  description: string;
  timestamp: string;
  status: string;
}

interface Barricade {
  status: string;
  crowd_pressure: string;
  last_updated: string;
}

interface ResponseTeam {
  available: number;
  deployed: number;
  response_time: string;
}

const EmergencySafetyDashboard: React.FC = () => {
  const [panicDetection, setPanicDetection] = useState<PanicDetection | null>(null);
  const [emergencyAlerts, setEmergencyAlerts] = useState<EmergencyAlert[]>([]);
  const [barricades, setBarricades] = useState<Record<string, Barricade>>({});
  const [responseTeams, setResponseTeams] = useState<Record<string, ResponseTeam>>({});
  const [crowdAnalysis, setCrowdAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEmergencyData = async () => {
    try {
      const [panicRes, alertsRes, barricadesRes, teamsRes, analysisRes] = await Promise.all([
        fetch('http://localhost:5003/api/emergency/panic-detection'),
        fetch('http://localhost:5003/api/emergency/alerts'),
        fetch('http://localhost:5003/api/emergency/barricades'),
        fetch('http://localhost:5003/api/emergency/response-teams'),
        fetch('http://localhost:5003/api/emergency/crowd-analysis')
      ]);

      const [panicData, alertsData, barricadesData, teamsData, analysisData] = await Promise.all([
        panicRes.json(),
        alertsRes.json(),
        barricadesRes.json(),
        teamsRes.json(),
        analysisRes.json()
      ]);

      setPanicDetection(panicData.data);
      setEmergencyAlerts(alertsData.data);
      setBarricades(barricadesData.data);
      setResponseTeams(teamsData.data.response_teams);
      setCrowdAnalysis(analysisData.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching emergency data:', error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmergencyData();
    const interval = setInterval(fetchEmergencyData, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const triggerPanicAlert = async (severity: string, location: string, description: string) => {
    try {
      await fetch('http://localhost:5003/api/emergency/panic-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'manual',
          severity,
          location,
          description
        })
      });
      fetchEmergencyData();
    } catch (error) {
      console.error('Error triggering panic alert:', error);
    }
  };

  const controlBarricade = async (barricadeId: string, action: string) => {
    try {
      await fetch(`http://localhost:5003/api/emergency/barricades/${barricadeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action })
      });
      fetchEmergencyData();
    } catch (error) {
      console.error('Error controlling barricade:', error);
    }
  };

  const deployTeam = async (teamType: string, location: string) => {
    try {
      await fetch('http://localhost:5003/api/emergency/deploy-team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ team_type: teamType, location })
      });
      fetchEmergencyData();
    } catch (error) {
      console.error('Error deploying team:', error);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getRiskLevelColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical': return 'text-red-600 bg-red-50';
      case 'high': return 'text-orange-600 bg-orange-50';
      case 'normal': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 animate-pulse" />
          <h1 className="text-2xl font-bold">Loading Emergency Dashboard...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-red-600" />
          <h1 className="text-2xl font-bold">Emergency & Safety Control Center</h1>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="destructive" 
            onClick={() => triggerPanicAlert('high', 'Manual Trigger', 'Emergency alert triggered from dashboard')}
          >
            <Siren className="w-4 h-4 mr-2" />
            Emergency Alert
          </Button>
        </div>
      </div>

      {/* Critical Status Overview */}
      {crowdAnalysis && (
        <Alert className={getRiskLevelColor(crowdAnalysis.risk_level)}>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Risk Level: {crowdAnalysis.risk_level.toUpperCase()}</strong>
            {' - '}Panic Probability: {(crowdAnalysis.panic_probability * 100).toFixed(1)}%
            {' - '}Crowd Behavior: {crowdAnalysis.crowd_behavior}
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="panic-detection" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="panic-detection">Panic Detection</TabsTrigger>
          <TabsTrigger value="barricades">Smart Barricades</TabsTrigger>
          <TabsTrigger value="response-teams">Response Teams</TabsTrigger>
          <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
          <TabsTrigger value="evacuation">Evacuation</TabsTrigger>
        </TabsList>

        {/* Panic Detection Tab */}
        <TabsContent value="panic-detection" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* AI Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  AI Crowd Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {crowdAnalysis && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Panic Probability</p>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                crowdAnalysis.panic_probability > 0.6 ? 'bg-red-500' :
                                crowdAnalysis.panic_probability > 0.3 ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${crowdAnalysis.panic_probability * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">
                            {(crowdAnalysis.panic_probability * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Movement Pattern</p>
                        <p className="font-medium">{crowdAnalysis.movement_pattern}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">AI Recommendations</p>
                      {crowdAnalysis.recommendations?.map((rec: string, index: number) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <AlertCircle className="w-4 h-4 mt-0.5 text-orange-500" />
                          {rec}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Sensor Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Sensor Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {panicDetection?.sensors.map((sensor) => (
                    <div key={sensor.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{sensor.location}</p>
                        <p className="text-sm text-muted-foreground">Density: {(sensor.crowd_density * 100).toFixed(1)}%</p>
                      </div>
                      <Badge variant={sensor.status === 'active' ? 'default' : 'destructive'}>
                        {sensor.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Smart Barricades Tab */}
        <TabsContent value="barricades" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(barricades).map(([id, barricade]) => (
              <Card key={id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="capitalize">{id.replace('_', ' ')}</span>
                    <Badge variant={barricade.status === 'open' ? 'default' : 'destructive'}>
                      {barricade.status}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Crowd Pressure</p>
                    <Badge variant={barricade.crowd_pressure === 'high' ? 'destructive' : 'default'}>
                      {barricade.crowd_pressure}
                    </Badge>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => controlBarricade(id, 'open')}
                      disabled={barricade.status === 'open'}
                    >
                      Open
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => controlBarricade(id, 'close')}
                      disabled={barricade.status === 'closed'}
                    >
                      Close
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => controlBarricade(id, 'partial')}
                    >
                      Partial
                    </Button>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">
                    Last updated: {new Date(barricade.last_updated).toLocaleTimeString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Response Teams Tab */}
        <TabsContent value="response-teams" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(responseTeams).map(([teamType, team]) => (
              <Card key={teamType}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 capitalize">
                    <UserCheck className="w-5 h-5" />
                    {teamType.replace('_', ' ')} Team
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Available</p>
                      <p className="text-2xl font-bold text-green-600">{team.available}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Deployed</p>
                      <p className="text-2xl font-bold text-orange-600">{team.deployed}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground">Response Time</p>
                    <p className="font-medium">{team.response_time}</p>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => deployTeam(teamType, 'Emergency Location')}
                    disabled={team.available === 0}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Deploy Team
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Active Alerts Tab */}
        <TabsContent value="alerts" className="space-y-4">
          <div className="space-y-4">
            {emergencyAlerts.filter(alert => alert.status === 'active').map((alert) => (
              <Card key={alert.id} className="border-l-4 border-l-red-500">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                      {alert.description}
                    </CardTitle>
                    <Badge variant={getSeverityColor(alert.severity) as any}>
                      {alert.severity}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Location</p>
                      <p className="font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {alert.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Type</p>
                      <p className="font-medium">{alert.type}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Time</p>
                      <p className="font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Status</p>
                      <Badge variant="destructive">{alert.status}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {emergencyAlerts.filter(alert => alert.status === 'active').length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-600" />
                  <h3 className="text-lg font-semibold mb-2">No Active Alerts</h3>
                  <p className="text-muted-foreground">All systems operating normally</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Evacuation Tab */}
        <TabsContent value="evacuation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Route className="w-5 h-5" />
                Emergency Evacuation Routes
              </CardTitle>
              <CardDescription>
                Optimal evacuation paths based on current crowd conditions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold text-green-600">Main Exit Route</h4>
                    <p className="text-sm text-muted-foreground">Capacity: 500 people</p>
                    <p className="text-sm">Current load: 120 people</p>
                    <p className="text-sm">Est. time: 3-5 minutes</p>
                    <Badge className="mt-2">Available</Badge>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold text-blue-600">Emergency Exit Route</h4>
                    <p className="text-sm text-muted-foreground">Capacity: 300 people</p>
                    <p className="text-sm">Current load: 45 people</p>
                    <p className="text-sm">Est. time: 2-3 minutes</p>
                    <Badge className="mt-2">Available</Badge>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold text-orange-600">VIP Exit Route</h4>
                    <p className="text-sm text-muted-foreground">Capacity: 150 people</p>
                    <p className="text-sm">Current load: 25 people</p>
                    <p className="text-sm">Est. time: 1-2 minutes</p>
                    <Badge variant="secondary" className="mt-2">Priority Only</Badge>
                  </div>
                </div>
                
                <Button className="w-full" variant="destructive">
                  <Siren className="w-4 h-4 mr-2" />
                  Activate Emergency Evacuation Protocol
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EmergencySafetyDashboard;
