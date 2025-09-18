// Authority Login Component
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/lib/api';
import { Shield, User, Lock, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface AuthorityLoginProps {
  onLogin: (token: string) => void;
}

const AuthorityLogin: React.FC<AuthorityLoginProps> = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await api.adminLogin(credentials.username, credentials.password);
      
      if (result.success) {
        localStorage.setItem('authority-token', result.token);
        onLogin(result.token);
        toast({
          title: "Login Successful 🔐",
          description: "Welcome to the Authority Dashboard",
        });
        navigate('/authority/dashboard');
      }
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Invalid username or password. Try admin/temple123",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Pilgrim App
          </Link>
        </div>

        <Card className="temple-card">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto temple-gradient rounded-full flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="temple-heading">Authority Login</CardTitle>
            <CardDescription>
              Access the temple management dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={credentials.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  required
                  className="temple-transition"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  required
                  className="temple-transition"
                />
              </div>

              <Button 
                type="submit" 
                variant="temple" 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In to Dashboard'}
              </Button>
            </form>

            <div className="mt-6 p-4 rounded-lg bg-muted">
              <h4 className="font-semibold text-sm mb-2">Demo Credentials:</h4>
              <p className="text-xs text-muted-foreground">Username: <code>admin</code></p>
              <p className="text-xs text-muted-foreground">Password: <code>temple123</code></p>
            </div>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold mb-2">Authority Dashboard Features</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>📊 Real-time crowd monitoring</p>
              <p>🎫 Token management & statistics</p>
              <p>🗺️ Interactive temple map</p>
              <p>🚨 Emergency alert system</p>
              <p>📈 AI-powered insights</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthorityLogin;