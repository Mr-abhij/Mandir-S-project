import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthorityLogin from '@/components/authority/AuthorityLogin';

const AuthorityPage = () => {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if user is coming from a logout or fresh visit
    const token = localStorage.getItem('authority-token');
    const isLogout = location.state?.logout;
    
    if (isLogout) {
      // Clear token on logout
      localStorage.removeItem('authority-token');
      setAuthToken(null);
    } else if (token) {
      // Validate token exists and redirect if valid
      setAuthToken(token);
      navigate('/authority/dashboard');
    }
    
    setIsLoading(false);
  }, [navigate, location.state]);

  const handleLogin = (token: string) => {
    setAuthToken(token);
    localStorage.setItem('authority-token', token);
  };

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Checking authentication...</div>
      </div>
    );
  }

  // If authenticated and not from logout, redirect
  if (authToken && !location.state?.logout) {
    return null; // Will redirect via useEffect
  }

  return <AuthorityLogin onLogin={handleLogin} />;
};

export default AuthorityPage;