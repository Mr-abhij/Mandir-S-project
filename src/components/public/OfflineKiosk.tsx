// Offline Kiosk Booking Component
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/lib/api';
import { Monitor, QrCode, User, Phone, FileText, Calendar, Printer, CheckCircle } from 'lucide-react';

const OfflineKiosk: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    idProof: '',
    slotTime: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [completedBooking, setCompletedBooking] = useState<any>(null);
  const { toast } = useToast();

  const timeSlots = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await api.bookToken(formData);
      setCompletedBooking(result.token);
      toast({
        title: "Token Booked Successfully! 🎫",
        description: "Please collect your printed QR token below.",
      });
      
      // Reset form
      setFormData({ name: '', phone: '', idProof: '', slotTime: '' });
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Please try again or contact temple staff.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const printToken = () => {
    // Mock print functionality
    toast({
      title: "Printing Token... 🖨️",
      description: "Please collect your token from the printer.",
    });
    setTimeout(() => {
      setCompletedBooking(null);
    }, 3000);
  };

  if (completedBooking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
        <Card className="temple-card max-w-md w-full">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto bg-success rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-success-foreground" />
            </div>
            <CardTitle className="temple-heading">Token Generated Successfully!</CardTitle>
            <CardDescription>Your darshan token is ready for printing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="w-32 h-32 mx-auto bg-primary rounded-lg flex items-center justify-center mb-4">
                <QrCode className="w-24 h-24 text-primary-foreground" />
              </div>
              <div className="space-y-2 text-sm">
                <p><strong>Token ID:</strong> {completedBooking.qrCode}</p>
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Slot:</strong> {formData.slotTime}</p>
                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              </div>
            </div>
            
            <Button 
              onClick={printToken}
              variant="temple"
              className="w-full text-lg h-14"
            >
              <Printer className="w-6 h-6 mr-3" />
              Print Token & Receipt
            </Button>
            
            <div className="text-center text-sm text-muted-foreground space-y-1">
              <p>📱 SMS with token details will be sent to {formData.phone}</p>
              <p>⏰ Please arrive 15 minutes before your slot time</p>
              <p>🎫 Keep your token safe for darshan entry</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        {/* Kiosk Header */}
        <Card className="temple-card bg-primary text-primary-foreground">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto bg-primary-foreground/20 rounded-full flex items-center justify-center mb-4">
              <Monitor className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold mb-2">🕉 Temple Kiosk</h1>
            <p className="text-primary-foreground/80">Self-Service Token Booking</p>
          </CardContent>
        </Card>

        {/* Booking Form */}
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="temple-heading flex items-center gap-2">
              <QrCode className="w-6 h-6" />
              Book Your Darshan Token
            </CardTitle>
            <CardDescription>
              Fill the form below to get your instant token
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2 text-base">
                  <User className="w-4 h-4" />
                  Full Name *
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                  className="temple-transition h-12 text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2 text-base">
                  <Phone className="w-4 h-4" />
                  Mobile Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                  className="temple-transition h-12 text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="idProof" className="flex items-center gap-2 text-base">
                  <FileText className="w-4 h-4" />
                  ID Proof Number *
                </Label>
                <Input
                  id="idProof"
                  type="text"
                  placeholder="Aadhaar/PAN/Passport"
                  value={formData.idProof}
                  onChange={(e) => handleInputChange('idProof', e.target.value)}
                  required
                  className="temple-transition h-12 text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-base">
                  <Calendar className="w-4 h-4" />
                  Preferred Time Slot *
                </Label>
                <Select onValueChange={(value) => handleInputChange('slotTime', value)}>
                  <SelectTrigger className="temple-transition h-12 text-lg">
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot} className="text-lg">
                        {slot} - {parseInt(slot) < 12 ? 'Morning' : parseInt(slot) < 17 ? 'Afternoon' : 'Evening'} Darshan
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                variant="temple" 
                className="w-full h-14 text-lg"
                disabled={isLoading}
              >
                {isLoading ? 'Processing...' : 'Generate Token 🎫'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="temple-card">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4 text-center">📋 Instructions</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">1</span>
                <p>Fill all required fields with valid information</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">2</span>
                <p>Select your preferred darshan time slot</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">3</span>
                <p>Print your QR token and keep it safe</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">4</span>
                <p>Arrive 15 minutes before your slot time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>Need help? Contact temple staff or scan QR code for mobile app</p>
        </div>
      </div>
    </div>
  );
};

export default OfflineKiosk;