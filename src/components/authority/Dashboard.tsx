// Authority Main Dashboard Component
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { api, CrowdStatus, TokenStats } from '@/lib/api';
import CrowdHeatmap from './CrowdHeatmap';
import AIForecast from './AIForecast';
import CrowdAlerts from './CrowdAlerts';
import { 
  Users, 
  Calendar, 
  AlertTriangle, 
  TrendingUp, 
  MapPin, 
  Bell,
  RefreshCw,
  Settings,
  Monitor,
  Activity,
  LogOut,
  Brain,
  Eye
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [crowdData, setCrowdData] = useState<CrowdStatus | null>(null);
  const [tokenStats, setTokenStats] = useState<TokenStats | null>(null);
  const [tokensBooked, setTokensBooked] = useState<number>(0);
  const [tokensCheckedIn, setTokensCheckedIn] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [showBroadcastDialog, setShowBroadcastDialog] = useState(false);

  const fetchDashboardStats = async () => {
    try {
      const dashboardStats = await api.getDashboardStats();
      setTokensBooked(dashboardStats.tokens_booked);
      setTokensCheckedIn(dashboardStats.tokens_checked_in);
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    }
  };

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      // Use the same real-time APIs as pilgrim components
      const [crowd, tokens] = await Promise.all([
        api.getLiveCrowdStatus(),
        api.getTokenStats()
      ]);
      setCrowdData(crowd);
      setTokenStats(tokens);
      setLastUpdated(new Date());
      // Also fetch the real-time dashboard stats
      await fetchDashboardStats();
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    
    // Auto-refresh dashboard data every 5 seconds to match pilgrim components
    const dashboardInterval = setInterval(fetchDashboardData, 5000);
    
    // Auto-refresh dashboard stats every 3 seconds for real-time updates
    const statsInterval = setInterval(fetchDashboardStats, 3000);
    
    return () => {
      clearInterval(dashboardInterval);
      clearInterval(statsInterval);
    };
  }, []);

  // Mock data for charts
  const hourlyData = [
    { time: '06:00', count: 25 },
    { time: '07:00', count: 45 },
    { time: '08:00', count: 65 },
    { time: '09:00', count: 85 },
    { time: '10:00', count: 120 },
    { time: '11:00', count: 95 },
    { time: '12:00', count: 75 },
  ];

  const pieData = tokenStats ? [
    { name: 'Completed', value: tokenStats.completed, color: '#22c55e' },
    { name: 'Checked In', value: tokenStats.checkedIn, color: '#f59e0b' },
    { name: 'Upcoming', value: tokenStats.upcoming, color: '#3b82f6' },
  ] : [];

  const handleLogout = () => {
    // Clear authentication token
    localStorage.removeItem('authority-token');
    // Navigate to login page with logout state
    navigate('/authority', { state: { logout: true } });
  };

  const getStatusColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low': return 'bg-success text-success-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-destructive text-destructive-foreground';
    }
  };

  const handleEmergencyBroadcast = () => {
    if (!broadcastMessage.trim()) {
      alert('Please enter a broadcast message');
      return;
    }
    
    // Simulate emergency broadcast
    alert(`Emergency Broadcast Sent!\n\nMessage: "${broadcastMessage}"\n\nThis message has been sent to all pilgrims and staff members.`);
    
    // Reset form
    setBroadcastMessage('');
    setShowBroadcastDialog(false);
    
    // In a real implementation, this would call an API to send the broadcast
    console.log('Emergency broadcast sent:', broadcastMessage);
  };

  if (isLoading && !crowdData) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <Card className="temple-card">
          <CardContent className="text-center py-12">
            <Activity className="w-8 h-8 mx-auto animate-pulse text-primary mb-4" />
            <p className="text-muted-foreground">Loading dashboard data...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <Card className="temple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="temple-heading flex items-center gap-2">
                <Monitor className="w-6 h-6" />
                Authority Dashboard
              </CardTitle>
              <CardDescription>
                Real-time temple management and crowd control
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
                onClick={fetchDashboardData}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="heatmap">Live Heatmap</TabsTrigger>
          <TabsTrigger value="forecast">AI Forecast</TabsTrigger>
          <TabsTrigger value="alerts">Live Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto temple-gradient rounded-full flex items-center justify-center mb-3">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary">
              {crowdData ? (
                (crowdData.gate1?.count || 0) + 
                (crowdData.gate2?.count || 0) + 
                (crowdData.hall?.count || 0) + 
                (crowdData.sanctum?.count || 0)
              ) : 0}
            </h3>
            <p className="text-sm text-muted-foreground">Total Present</p>
          </CardContent>
        </Card>
        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-success rounded-full flex items-center justify-center mb-3">
              <Calendar className="w-6 h-6 text-success-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-success">
              {tokensBooked}
            </h3>
            <p className="text-sm text-muted-foreground">Tokens Booked</p>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-primary rounded-full flex items-center justify-center mb-3">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary">
              {tokensCheckedIn}
            </h3>
            <p className="text-sm text-muted-foreground">Checked In</p>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-warning rounded-full flex items-center justify-center mb-3">
              <TrendingUp className="w-6 h-6 text-warning-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-warning">
              {crowdData?.gate1?.waitTime || 0}
            </h3>
            <p className="text-sm text-muted-foreground">Avg Wait (mins)</p>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardContent className="text-center p-6">
            <div className="w-12 h-12 mx-auto bg-destructive rounded-full flex items-center justify-center mb-3">
              <AlertTriangle className="w-6 h-6 text-destructive-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-destructive">
              {crowdData?.overall === 'high' ? '1' : '0'}
            </h3>
            <p className="text-sm text-muted-foreground">Active Alerts</p>
          </CardContent>
        </Card>
      </div>

      {/* Temple Map and Live Status */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Live Crowd Status
            </CardTitle>
            <CardDescription>
              Real-time crowd levels across temple areas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">Main Gate</h4>
                    <Badge className={getStatusColor(crowdData?.gate1?.level || 'low')}>
                      {crowdData?.gate1?.level || 'low'}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold">{crowdData?.gate1?.count || 0}</p>
                  <p className="text-sm text-muted-foreground">People waiting</p>
                </div>
                <div className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">Side Gate</h4>
                    <Badge className={getStatusColor(crowdData?.gate2?.level || 'low')}>
                      {crowdData?.gate2?.level || 'low'}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold">{crowdData?.gate2?.count || 0}</p>
                  <p className="text-sm text-muted-foreground">People waiting</p>
                </div>
                <div className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">Main Hall</h4>
                    <Badge className={getStatusColor(crowdData?.hall?.level || 'low')}>
                      {crowdData?.hall?.level || 'low'}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold">{crowdData?.hall?.count || 0}</p>
                  <p className="text-sm text-muted-foreground">People inside</p>
                </div>
                <div className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">Sanctum</h4>
                    <Badge className={getStatusColor(crowdData?.sanctum?.level || 'low')}>
                      {crowdData?.sanctum?.level || 'low'}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold">{crowdData?.sanctum?.count || 0}</p>
                  <p className="text-sm text-muted-foreground">People inside</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Hourly Crowd Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Token Statistics and Emergency Panel */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Token Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Emergency Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {crowdData?.overall === 'high' && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  <span className="font-medium text-destructive">High Crowd Alert</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Consider crowd control measures at main hall
                </p>
              </div>
            )}
            <div className="p-3 rounded-lg bg-success/10 border border-success/20">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="font-medium text-success">System Operational</span>
              </div>
              <p className="text-sm text-muted-foreground">
                All systems functioning normally
              </p>
            </div>
            <Button 
              variant="destructive" 
              className="w-full" 
              size="sm"
              onClick={() => setShowBroadcastDialog(true)}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Emergency Broadcast
            </Button>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <h4 className="font-semibold text-primary text-sm mb-1">Staff Allocation</h4>
              <p className="text-xs text-muted-foreground">
                Deploy 2 additional staff members to Gate 1 area
              </p>
            </div>
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <h4 className="font-semibold text-warning text-sm mb-1">Queue Management</h4>
              <p className="text-xs text-muted-foreground">
                Consider opening temporary entry at Gate 2
              </p>
            </div>
            <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
              <h4 className="font-semibold text-accent text-sm mb-1">Peak Time Alert</h4>
              <p className="text-xs text-muted-foreground">
                Expected high traffic in next 2 hours
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
        </TabsContent>

        <TabsContent value="heatmap">
          <CrowdHeatmap />
        </TabsContent>

        <TabsContent value="forecast">
          <AIForecast />
        </TabsContent>

        <TabsContent value="alerts">
          <CrowdAlerts />
        </TabsContent>
      </Tabs>

      {/* Emergency Broadcast Dialog */}
      <Dialog open={showBroadcastDialog} onOpenChange={setShowBroadcastDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Emergency Broadcast
            </DialogTitle>
            <DialogDescription>
              Send an urgent message to all pilgrims and staff members. This will be displayed immediately on all screens and sent as notifications.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="broadcast-message">Broadcast Message</Label>
              <Textarea
                id="broadcast-message"
                placeholder="Enter emergency message (e.g., 'Please evacuate the main hall immediately due to maintenance work')"
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => {
                setBroadcastMessage('');
                setShowBroadcastDialog(false);
              }}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleEmergencyBroadcast}
              disabled={!broadcastMessage.trim()}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Send Broadcast
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;