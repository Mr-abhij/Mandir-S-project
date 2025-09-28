// My Tokens Page Component
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { api, Token } from '@/lib/api';
import { CalendarCheck, QrCode, Clock, CheckCircle, AlertCircle } from 'lucide-react';

// Helper: Normalize phone number
const normalizePhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return '+91' + digits;
  if (digits.length === 12 && digits.startsWith('91')) return '+' + digits;
  if (digits.length === 13 && digits.startsWith('91')) return '+' + digits;
  return '+91' + digits.slice(-10);
};

const MyTokens: React.FC = () => {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [phone, setPhone] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const { toast } = useToast();

  const searchTokens = async () => {
    const normalizedPhone = normalizePhone(phone.trim());
    if (!normalizedPhone) {
      toast({ title: "Please enter a phone number", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      const tokensData = await api.getMyTokens(normalizedPhone);
      setTokens(tokensData);
      setHasSearched(true);

      if (tokensData.length === 0) {
        toast({
          title: "No tokens found",
          description: "No tokens found for this phone number.",
        });
      }
    } catch {
      toast({
        title: "Error fetching tokens",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckIn = async (tokenId: string) => {
    try {
      await api.checkInToken(tokenId);
      toast({
        title: "Checked In Successfully ✅",
        description: "You can now proceed to the darshan queue.",
      });

      setTokens(prev =>
        prev.map(t =>
          t.id === tokenId ? { ...t, status: 'checked-in' as const } : t
        )
      );
    } catch {
      toast({
        title: "Check-in Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    }
  };

  const getStatusIcon = (status: Token['status']) => {
    switch (status) {
      case 'upcoming': return <Clock className="w-4 h-4" />;
      case 'checked-in': return <AlertCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getStatusVariant = (status: Token['status']) => {
    switch (status) {
      case 'upcoming': return 'default';
      case 'checked-in': return 'secondary';
      case 'completed': return 'outline';
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const dateStr = date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    const timeStr = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    const time24 = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    return `${dateStr} at ${time24} (${timeStr})`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Search Form */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="temple-heading flex items-center gap-2">
            <CalendarCheck className="w-6 h-6" />
            My Darshan Tokens
          </CardTitle>
          <CardDescription>View and manage your booked tokens</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="temple-transition"
              />
            </div>
            <div className="flex items-end">
              <Button 
                onClick={searchTokens}
                disabled={isLoading}
                variant="temple"
              >
                {isLoading ? 'Searching...' : 'Search Tokens'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tokens List */}
      {hasSearched && (
        <div className="grid gap-4">
          {tokens.length === 0 ? (
            <Card className="temple-card">
              <CardContent className="text-center py-12">
                <QrCode className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Tokens Found</h3>
                <p className="text-muted-foreground">
                  You haven't booked any tokens yet or entered an incorrect phone number.
                </p>
              </CardContent>
            </Card>
          ) : (
            tokens.map((token) => (
              <Card key={token.id} className="temple-card">
                <CardContent className="p-6 flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 temple-gradient rounded-lg flex items-center justify-center">
                        <QrCode className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Token #{token.id}</h3>
                        <p className="text-sm text-muted-foreground">QR: {token.qrCode}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Slot Time</p>
                        <p className="font-medium">{formatDateTime(token.slotTime)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Booked On</p>
                        <p className="font-medium">{formatDateTime(token.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-3">
                    <Badge variant={getStatusVariant(token.status)} className="flex items-center gap-1">
                      {getStatusIcon(token.status)}
                      {token.status.charAt(0).toUpperCase() + token.status.slice(1)}
                    </Badge>

                    {token.status === 'upcoming' && (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleCheckIn(token.id)}
                      >
                        Check In
                      </Button>
                    )}

                    {token.status === 'checked-in' && (
                      <Badge variant="secondary" className="bg-warning text-warning-foreground">
                        Ready for Darshan
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default MyTokens;
