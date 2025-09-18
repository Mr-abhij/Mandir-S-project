// LED Board Display Component for Public Areas
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api, CrowdStatus } from '@/lib/api';
import { Monitor, Clock, Users, MapPin, Wifi } from 'lucide-react';

const LEDBoard: React.FC = () => {
  const [crowdData, setCrowdData] = useState<CrowdStatus | null>(null);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.getCrowdStatus();
        setCrowdData(data);
        setIsOnline(true);
      } catch (error) {
        setIsOnline(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 15000); // Update every 15 seconds

    // Update time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(timeInterval);
    };
  }, []);

  const getStatusColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low': return 'text-success bg-success/20';
      case 'medium': return 'text-warning bg-warning/20';
      case 'high': return 'text-destructive bg-destructive/20';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 p-4">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <Card className="temple-card bg-primary text-primary-foreground">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <Monitor className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">🕉 Smart Temple LED Board</h1>
                  <p className="text-primary-foreground/80">Live Queue & Wait Time Information</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-mono font-bold">{formatTime(currentTime)}</p>
                <div className="flex items-center gap-2 justify-end mt-1">
                  <Wifi className={`w-4 h-4 ${isOnline ? '' : 'text-destructive'}`} />
                  <span className="text-sm">{isOnline ? 'LIVE' : 'OFFLINE'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Wait Times Display */}
        {crowdData && (
          <div className="grid md:grid-cols-2 gap-4">
            {/* Gate Information */}
            <Card className="temple-card">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <MapPin className="w-12 h-12 mx-auto text-primary mb-2" />
                  <h2 className="text-2xl font-bold">ENTRY GATES</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 temple-gradient rounded-full flex items-center justify-center">
                        <span className="text-primary-foreground font-bold">1</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">Main Gate 1</h3>
                        <p className="text-muted-foreground">Primary Entrance</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="text-3xl font-bold text-primary">{crowdData.gate1.waitTime}</span>
                        <span className="text-lg text-muted-foreground">min</span>
                      </div>
                      <Badge className={getStatusColor(crowdData.gate1.level)}>
                        {crowdData.gate1.level.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
                        <span className="text-success-foreground font-bold">2</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">Side Gate 2</h3>
                        <p className="text-muted-foreground">Alternative Entrance</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-5 h-5 text-success" />
                        <span className="text-3xl font-bold text-success">{crowdData.gate2.waitTime}</span>
                        <span className="text-lg text-muted-foreground">min</span>
                      </div>
                      <Badge className={getStatusColor(crowdData.gate2.level)}>
                        {crowdData.gate2.level.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Temple Areas */}
            <Card className="temple-card">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Users className="w-12 h-12 mx-auto text-primary mb-2" />
                  <h2 className="text-2xl font-bold">TEMPLE AREAS</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-warning-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">Main Hall</h3>
                        <p className="text-muted-foreground">Prayer Area</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-5 h-5 text-warning" />
                        <span className="text-3xl font-bold text-warning">{crowdData.hall.waitTime}</span>
                        <span className="text-lg text-muted-foreground">min</span>
                      </div>
                      <Badge className={getStatusColor(crowdData.hall.level)}>
                        {crowdData.hall.level.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 sacred-gradient rounded-full flex items-center justify-center">
                        <span className="text-primary-foreground">🕉</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">Inner Sanctum</h3>
                        <p className="text-muted-foreground">Sacred Darshan</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="text-3xl font-bold text-primary">{crowdData.sanctum.waitTime}</span>
                        <span className="text-lg text-muted-foreground">min</span>
                      </div>
                      <Badge className={getStatusColor(crowdData.sanctum.level)}>
                        {crowdData.sanctum.level.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Overall Status Banner */}
        {crowdData && (
          <Card className={`temple-card ${
            crowdData.overall === 'low' ? 'bg-success text-success-foreground' :
            crowdData.overall === 'medium' ? 'bg-warning text-warning-foreground' :
            'bg-destructive text-destructive-foreground'
          }`}>
            <CardContent className="p-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">
                  OVERALL TEMPLE STATUS: {crowdData.overall.toUpperCase()}
                </h2>
                <div className="flex items-center justify-center gap-8 text-sm">
                  <div>
                    <strong>Recommended Entry:</strong> Gate {crowdData.gate2.waitTime < crowdData.gate1.waitTime ? '2' : '1'}
                  </div>
                  <div>
                    <strong>Best Time:</strong> {crowdData.overall === 'high' ? 'Early Morning or Late Evening' : 'Current Time is Good'}
                  </div>
                  <div>
                    <strong>Last Updated:</strong> {new Date(crowdData.lastUpdated).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        <Card className="temple-card">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-12 h-12 mx-auto bg-success rounded-full flex items-center justify-center mb-3">
                  <span className="text-2xl">🟢</span>
                </div>
                <h3 className="font-semibold text-success mb-1">LOW WAIT TIME</h3>
                <p className="text-sm text-muted-foreground">0-15 minutes • Best time to visit</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto bg-warning rounded-full flex items-center justify-center mb-3">
                  <span className="text-2xl">🟡</span>
                </div>
                <h3 className="font-semibold text-warning mb-1">MEDIUM WAIT TIME</h3>
                <p className="text-sm text-muted-foreground">15-30 minutes • Moderate crowd</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto bg-destructive rounded-full flex items-center justify-center mb-3">
                  <span className="text-2xl">🔴</span>
                </div>
                <h3 className="font-semibold text-destructive mb-1">HIGH WAIT TIME</h3>
                <p className="text-sm text-muted-foreground">30+ minutes • Consider visiting later</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LEDBoard;