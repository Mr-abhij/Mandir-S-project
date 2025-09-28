// Main navigation component for the temple system
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CalendarCheck, Users, BarChart3, Bell, Settings, QrCode, Monitor, Route, Globe, Accessibility, Shield, Siren, Bot, Target, PieChart, Heart } from 'lucide-react';

interface NavigationProps {
  userType?: 'pilgrim' | 'authority' | 'public';
}

const Navigation: React.FC<NavigationProps> = ({ userType = 'pilgrim' }) => {
  const location = useLocation();

  const pilgrimNavItems = [
    { path: '/book-token', label: 'Voice Booking', icon: QrCode },
    { path: '/smart-recommendations', label: 'Smart Recommendations', icon: Target },
    { path: '/temple-assistant', label: 'AI Assistant', icon: Bot },
    { path: '/my-tokens', label: 'My Tokens', icon: CalendarCheck },
    { path: '/pilgrimage-analytics', label: 'My Analytics', icon: PieChart },
    { path: '/crowd-status', label: 'Live Crowd', icon: Users },
    { path: '/forecast', label: 'AI Forecast', icon: BarChart3 },
    { path: '/alerts', label: 'Alerts', icon: Bell },
    { path: '/traffic', label: 'Traffic & Mobility', icon: Route },
    { path: '/pilgrim-info', label: 'Temple Info', icon: Globe },
    { path: '/accessibility', label: 'Accessibility', icon: Accessibility },
    { path: '/special-needs', label: 'Special Needs Support', icon: Heart },
    { path: '/emergency-sos', label: 'Emergency SOS', icon: Siren },
  ];

  const authorityNavItems = [
    { path: '/authority/dashboard', label: 'Dashboard', icon: Monitor },
    { path: '/authority/crowd-management', label: 'Crowd Control', icon: Users },
    { path: '/authority/emergency-safety', label: 'Emergency & Safety', icon: Shield },
    { path: '/authority/settings', label: 'Settings', icon: Settings },
  ];

  const publicNavItems = [
    { path: '/public/led-board', label: 'LED Board', icon: Monitor },
    { path: '/public/kiosk', label: 'Offline Kiosk', icon: QrCode },
  ];

  const getNavItems = () => {
    switch (userType) {
      case 'authority':
        return authorityNavItems;
      case 'public':
        return publicNavItems;
      default:
        return pilgrimNavItems;
    }
  };

  const navItems = getNavItems();

  return (
    <Card className="temple-card sticky top-4">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 temple-gradient rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">🕉</span>
          </div>
          <h2 className="temple-heading text-xl">
            {userType === 'authority' ? 'Authority Panel' : 
             userType === 'public' ? 'Public Services' : 'Smart Pilgrim'}
          </h2>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link key={item.path} to={item.path} className="block">
                <Button
                  variant={isActive ? 'temple' : 'ghost'}
                  className="w-full justify-start gap-3 h-12"
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        {userType === 'pilgrim' && (
          <div className="mt-6 pt-4 border-t border-border">
            <Link to="/authority">
              <Button variant="outline" className="w-full">
                Authority Login
              </Button>
            </Link>
          </div>
        )}
      </div>
    </Card>
  );
};

export default Navigation;