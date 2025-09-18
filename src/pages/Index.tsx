import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode, Users, BarChart3, Bell, Monitor, Shield } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Hero Section */}
        <Card className="temple-card text-center">
          <CardContent className="p-12">
            <div className="w-20 h-20 mx-auto temple-gradient rounded-full flex items-center justify-center mb-6">
              <span className="text-3xl">🕉</span>
            </div>
            <h1 className="temple-heading text-4xl mb-4">Smart Pilgrim Queue Management</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Experience peaceful darshan with AI-powered crowd management and digital tokens
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/book-token">
                <Button variant="temple" size="lg">
                  <QrCode className="w-5 h-5 mr-2" />
                  Book Token
                </Button>
              </Link>
              <Link to="/crowd-status">
                <Button variant="outline" size="lg">
                  <Users className="w-5 h-5 mr-2" />
                  Live Crowd Status
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/book-token">
            <Card className="temple-card h-full hover:scale-105 transition-transform">
              <CardHeader>
                <QrCode className="w-12 h-12 text-primary mb-2" />
                <CardTitle>Digital Token Booking</CardTitle>
                <CardDescription>Reserve your darshan slot and get QR tokens instantly</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/crowd-status">
            <Card className="temple-card h-full hover:scale-105 transition-transform">
              <CardHeader>
                <Users className="w-12 h-12 text-primary mb-2" />
                <CardTitle>Live Crowd Monitor</CardTitle>
                <CardDescription>Real-time temple occupancy and wait time updates</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/forecast">
            <Card className="temple-card h-full hover:scale-105 transition-transform">
              <CardHeader>
                <BarChart3 className="w-12 h-12 text-primary mb-2" />
                <CardTitle>AI Crowd Forecast</CardTitle>
                <CardDescription>Intelligent predictions for optimal visit planning</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/alerts">
            <Card className="temple-card h-full hover:scale-105 transition-transform">
              <CardHeader>
                <Bell className="w-12 h-12 text-primary mb-2" />
                <CardTitle>Smart Alerts</CardTitle>
                <CardDescription>Personalized notifications and recommendations</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/public/led-board">
            <Card className="temple-card h-full hover:scale-105 transition-transform">
              <CardHeader>
                <Monitor className="w-12 h-12 text-primary mb-2" />
                <CardTitle>LED Information Board</CardTitle>
                <CardDescription>Public display for wait times and announcements</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/authority">
            <Card className="temple-card h-full hover:scale-105 transition-transform">
              <CardHeader>
                <Shield className="w-12 h-12 text-primary mb-2" />
                <CardTitle>Authority Dashboard</CardTitle>
                <CardDescription>Management portal for temple administrators</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
