// Alerts and Notifications Component
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/lib/api';
import { Bell, BellRing, Clock, AlertTriangle, Info, CheckCircle, Settings } from 'lucide-react';

interface Alert {
  id: string;
  message: string;
  type: 'reminder' | 'suggestion' | 'warning' | 'info';
  timestamp: string;
  read?: boolean;
}

const AlertsPage: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState({
    slotReminders: true,
    crowdUpdates: true,
    suggestions: true,
    emergencyAlerts: true,
  });
  const { toast } = useToast();

  const fetchAlerts = async () => {
    setIsLoading(true);
    try {
      const alertsData = await api.getAlerts();
      setAlerts(alertsData);
    } catch (error) {
      console.error('Failed to fetch alerts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
    
    // Auto-refresh every minute
    const interval = setInterval(fetchAlerts, 60000);
    return () => clearInterval(interval);
  }, []);

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'reminder':
        return <Clock className="w-5 h-5" />;
      case 'suggestion':
        return <Info className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'info':
        return <Bell className="w-5 h-5" />;
    }
  };

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'reminder':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'suggestion':
        return 'text-success bg-success/10 border-success/20';
      case 'warning':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'info':
        return 'text-accent bg-accent/10 border-accent/20';
    }
  };

  const markAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
    toast({
      title: "All alerts cleared",
      description: "Your notification panel has been cleared.",
    });
  };

  const updateSetting = (key: keyof typeof settings, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    toast({
      title: "Notification settings updated",
      description: `${key} notifications ${value ? 'enabled' : 'disabled'}.`,
    });
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short'
    });
  };

  const unreadCount = alerts.filter(alert => !alert.read).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="temple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="temple-heading flex items-center gap-2">
                <BellRing className="w-6 h-6" />
                Notifications & Alerts
              </CardTitle>
              <CardDescription>
                Stay updated with important temple information
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              {unreadCount > 0 && (
                <Badge variant="destructive" className="px-3 py-1">
                  {unreadCount} new
                </Badge>
              )}
              <Button 
                variant="outline" 
                size="sm"
                onClick={clearAllAlerts}
                disabled={alerts.length === 0}
              >
                Clear All
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Notification Settings */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="slot-reminders" className="text-sm font-medium">
                Darshan Slot Reminders
              </Label>
              <Switch
                id="slot-reminders"
                checked={settings.slotReminders}
                onCheckedChange={(checked) => updateSetting('slotReminders', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="crowd-updates" className="text-sm font-medium">
                Live Crowd Updates
              </Label>
              <Switch
                id="crowd-updates"
                checked={settings.crowdUpdates}
                onCheckedChange={(checked) => updateSetting('crowdUpdates', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="suggestions" className="text-sm font-medium">
                Smart Suggestions
              </Label>
              <Switch
                id="suggestions"
                checked={settings.suggestions}
                onCheckedChange={(checked) => updateSetting('suggestions', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="emergency-alerts" className="text-sm font-medium">
                Emergency Alerts
              </Label>
              <Switch
                id="emergency-alerts"
                checked={settings.emergencyAlerts}
                onCheckedChange={(checked) => updateSetting('emergencyAlerts', checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts List */}
      <div className="space-y-4">
        {isLoading ? (
          <Card className="temple-card">
            <CardContent className="text-center py-12">
              <Bell className="w-8 h-8 mx-auto animate-pulse text-primary mb-4" />
              <p className="text-muted-foreground">Loading notifications...</p>
            </CardContent>
          </Card>
        ) : alerts.length === 0 ? (
          <Card className="temple-card">
            <CardContent className="text-center py-12">
              <CheckCircle className="w-16 h-16 mx-auto text-success mb-4" />
              <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
              <p className="text-muted-foreground">
                No new notifications. We'll notify you of any important updates.
              </p>
            </CardContent>
          </Card>
        ) : (
          alerts.map((alert) => (
            <Card 
              key={alert.id} 
              className={`temple-card cursor-pointer transition-all duration-200 ${
                !alert.read ? 'ring-2 ring-primary/20' : ''
              }`}
              onClick={() => markAsRead(alert.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${getAlertColor(alert.type)}`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-foreground mb-1">
                          {alert.message}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatTime(alert.timestamp)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {!alert.read && (
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        )}
                        <Badge variant="outline" className="text-xs">
                          {alert.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Sample notifications for demo */}
      {alerts.length === 0 && !isLoading && (
        <div className="space-y-4">
          <h3 className="font-semibold text-muted-foreground text-center">Sample Notifications</h3>
          {[
            {
              id: 'demo1',
              message: 'Your darshan slot (10:00 AM) is starting in 15 minutes',
              type: 'reminder' as const,
              timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString()
            },
            {
              id: 'demo2',
              message: 'Gate 2 has shorter wait times - only 10 minutes!',
              type: 'suggestion' as const,
              timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
            },
            {
              id: 'demo3',
              message: 'High crowd expected between 11 AM - 1 PM today',
              type: 'warning' as const,
              timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
            }
          ].map((alert) => (
            <Card key={alert.id} className="temple-card opacity-60">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${getAlertColor(alert.type)}`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-foreground mb-1">
                          {alert.message}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatTime(alert.timestamp)}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {alert.type}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertsPage;