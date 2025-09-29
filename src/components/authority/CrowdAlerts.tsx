// Real-time Crowd Alerts Component for Authority Dashboard
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { api } from '@/lib/api';
import { 
  AlertTriangle, 
  Bell, 
  Clock, 
  MapPin, 
  Users, 
  RefreshCw,
  CheckCircle,
  XCircle,
  Info,
  Zap
} from 'lucide-react';

interface CrowdAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  location: string;
  message: string;
  count: number;
  wait_time: number;
  timestamp: string;
}

interface Recommendation {
  id: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  location: string;
  action: string;
  reason: string;
}

interface AlertsData {
  alerts: CrowdAlert[];
  recommendations: Recommendation[];
  overall_status: 'low' | 'medium' | 'high';
  timestamp: string;
}

const CrowdAlerts: React.FC = () => {
  const [alertsData, setAlertsData] = useState<AlertsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<Set<string>>(new Set());

  const fetchAlertsData = async () => {
    try {
      setIsLoading(true);
      
      // Use the same real-time crowd data as pilgrim components
      const crowdData = await api.getLiveCrowdStatus();
      
      // Generate alerts based on real crowd data
      const alerts: CrowdAlert[] = [];
      const recommendations: Recommendation[] = [];
      
      const locations = {
        'gate1': { name: 'Main Gate', key: 'main_gate' },
        'gate2': { name: 'Rear Gate', key: 'rear_gate' },
        'hall': { name: 'Main Hall', key: 'hall' },
        'sanctum': { name: 'Temple Entrance', key: 'entrance' }
      };
      
      // Check each location for alerts
      Object.entries(locations).forEach(([dataKey, location]) => {
        const locationData = crowdData[dataKey as keyof typeof crowdData] as any;
        if (locationData && typeof locationData === 'object') {
          const count = locationData.count || 0;
          const level = locationData.level || 'low';
          const waitTime = locationData.waitTime || 0;
          
          // Generate alerts based on crowd level
          if (level === 'high') {
            alerts.push({
              id: `alert_${location.key}`,
              type: 'critical',
              location: location.name,
              message: `High crowd density detected at ${location.name}`,
              count,
              wait_time: waitTime,
              timestamp: new Date().toISOString()
            });
            
            recommendations.push({
              id: `rec_${location.key}`,
              priority: 'high',
              location: location.name,
              action: `Deploy additional staff to ${location.name}`,
              reason: `Current wait time: ${waitTime} minutes`
            });
          } else if (level === 'medium' && waitTime > 15) {
            alerts.push({
              id: `alert_${location.key}_wait`,
              type: 'warning',
              location: location.name,
              message: `Extended wait time at ${location.name}`,
              count,
              wait_time: waitTime,
              timestamp: new Date().toISOString()
            });
          }
        }
      });
      
      // Overall system recommendations
      if (crowdData.overall === 'high') {
        recommendations.push({
          id: 'rec_overall',
          priority: 'critical',
          location: 'Temple Complex',
          action: 'Activate emergency crowd control protocol',
          reason: 'Overall crowd level is critical'
        });
      }
      
      const transformedAlertsData: AlertsData = {
        alerts,
        recommendations,
        overall_status: crowdData.overall,
        timestamp: new Date().toISOString()
      };
      
      setAlertsData(transformedAlertsData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch alerts data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAlertsData();
    
    // Auto-refresh every 10 seconds for real-time alerts
    const interval = setInterval(fetchAlertsData, 10000);
    
    return () => clearInterval(interval);
  }, []);

  const getAlertIcon = (type: 'critical' | 'warning' | 'info') => {
    switch (type) {
      case 'critical': return <AlertTriangle className="w-5 h-5" />;
      case 'warning': return <Bell className="w-5 h-5" />;
      case 'info': return <Info className="w-5 h-5" />;
    }
  };

  const getAlertColor = (type: 'critical' | 'warning' | 'info') => {
    switch (type) {
      case 'critical': return 'bg-destructive/10 border-destructive text-destructive';
      case 'warning': return 'bg-warning/10 border-warning text-warning';
      case 'info': return 'bg-primary/10 border-primary text-primary';
    }
  };

  const getPriorityColor = (priority: 'critical' | 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-primary text-primary-foreground';
    }
  };

  const getStatusColor = (status: 'low' | 'medium' | 'high') => {
    switch (status) {
      case 'low': return 'bg-success text-success-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-destructive text-destructive-foreground';
    }
  };

  const acknowledgeAlert = (alertId: string) => {
    setAcknowledgedAlerts(prev => new Set([...prev, alertId]));
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now.getTime() - alertTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  if (isLoading && !alertsData) {
    return (
      <Card className="temple-card">
        <CardContent className="text-center py-12">
          <Bell className="w-8 h-8 mx-auto animate-pulse text-primary mb-4" />
          <p className="text-muted-foreground">Loading alerts data...</p>
        </CardContent>
      </Card>
    );
  }

  const activeAlerts = alertsData?.alerts.filter(alert => !acknowledgedAlerts.has(alert.id)) || [];
  const criticalAlerts = activeAlerts.filter(alert => alert.type === 'critical');
  const warningAlerts = activeAlerts.filter(alert => alert.type === 'warning');

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="temple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="temple-heading flex items-center gap-2">
                <Bell className="w-6 h-6" />
                Real-time Crowd Alerts
              </CardTitle>
              <CardDescription>
                Live monitoring and intelligent recommendations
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
                onClick={fetchAlertsData}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Alert Summary */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-destructive rounded-full flex items-center justify-center mb-3">
              <AlertTriangle className="w-6 h-6 text-destructive-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-destructive">
              {criticalAlerts.length}
            </h3>
            <p className="text-sm text-muted-foreground">Critical Alerts</p>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-warning rounded-full flex items-center justify-center mb-3">
              <Bell className="w-6 h-6 text-warning-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-warning">
              {warningAlerts.length}
            </h3>
            <p className="text-sm text-muted-foreground">Warning Alerts</p>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-primary rounded-full flex items-center justify-center mb-3">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary">
              {activeAlerts.length}
            </h3>
            <p className="text-sm text-muted-foreground">Total Active</p>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3 ${
              alertsData?.overall_status === 'high' ? 'bg-destructive' :
              alertsData?.overall_status === 'medium' ? 'bg-warning' : 'bg-success'
            }`}>
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold mb-1">
              <Badge className={getStatusColor(alertsData?.overall_status || 'low')}>
                {alertsData?.overall_status || 'low'}
              </Badge>
            </h3>
            <p className="text-sm text-muted-foreground">System Status</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Active Alerts ({activeAlerts.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeAlerts.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 mx-auto text-success mb-4" />
              <p className="text-muted-foreground">No active alerts</p>
              <p className="text-sm text-muted-foreground">All systems operating normally</p>
            </div>
          ) : (
            activeAlerts.map((alert) => (
              <Alert key={alert.id} className={getAlertColor(alert.type)}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <AlertTitle className="flex items-center gap-2">
                        {alert.message}
                        <Badge variant="outline" className="text-xs">
                          {alert.type}
                        </Badge>
                      </AlertTitle>
                      <AlertDescription className="mt-2">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {alert.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {alert.count} people
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {alert.wait_time}min wait
                          </span>
                          <span className="text-muted-foreground">
                            {getTimeAgo(alert.timestamp)}
                          </span>
                        </div>
                      </AlertDescription>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="flex-shrink-0"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </Button>
                </div>
              </Alert>
            ))
          )}
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            AI Recommendations ({alertsData?.recommendations.length || 0})
          </CardTitle>
          <CardDescription>
            Intelligent suggestions based on current crowd conditions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!alertsData?.recommendations.length ? (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 mx-auto text-success mb-4" />
              <p className="text-muted-foreground">No recommendations at this time</p>
              <p className="text-sm text-muted-foreground">Current operations are optimal</p>
            </div>
          ) : (
            alertsData.recommendations.map((rec) => (
              <div key={rec.id} className="p-4 rounded-lg border bg-card">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(rec.priority)}>
                      {rec.priority}
                    </Badge>
                    <span className="font-semibold">{rec.location}</span>
                  </div>
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                </div>
                <h4 className="font-medium mb-1">{rec.action}</h4>
                <p className="text-sm text-muted-foreground">{rec.reason}</p>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="flex flex-col items-center gap-2 h-auto p-4"
              onClick={() => {
                // Clear all acknowledged alerts
                setAcknowledgedAlerts(new Set());
              }}
            >
              <RefreshCw className="w-5 h-5" />
              <span>Reset Alerts</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="flex flex-col items-center gap-2 h-auto p-4"
              onClick={() => {
                // Acknowledge all alerts
                const allAlertIds = alertsData?.alerts.map(alert => alert.id) || [];
                setAcknowledgedAlerts(new Set(allAlertIds));
              }}
            >
              <CheckCircle className="w-5 h-5" />
              <span>Acknowledge All</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="flex flex-col items-center gap-2 h-auto p-4"
              onClick={fetchAlertsData}
            >
              <Bell className="w-5 h-5" />
              <span>Refresh Alerts</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CrowdAlerts;
