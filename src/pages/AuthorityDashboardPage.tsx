import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Dashboard from '@/components/authority/Dashboard';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Lock } from 'lucide-react';

const AuthorityDashboardPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authority-token');
    
    if (!token) {
      // No token found, redirect to login
      navigate('/authority');
    } else {
      // Token exists, user is authenticated
      setIsAuthenticated(true);
    }
    
    setIsLoading(false);
  }, [navigate]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="temple-card">
          <CardContent className="p-8 text-center">
            <Shield className="w-12 h-12 mx-auto mb-4 text-primary" />
            <p className="text-lg">Verifying authentication...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show access denied if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="temple-card">
          <CardContent className="p-8 text-center">
            <Lock className="w-12 h-12 mx-auto mb-4 text-destructive" />
            <h2 className="text-xl font-bold mb-2">Access Denied</h2>
            <p className="text-muted-foreground">Redirecting to login...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // User is authenticated, show dashboard
  return <Dashboard />;
};

export default AuthorityDashboardPage;