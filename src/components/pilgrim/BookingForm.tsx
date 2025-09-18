// QR Token Booking Form Component
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/lib/api';
import { QrCode, Calendar, User, Phone, FileText } from 'lucide-react';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    idProof: '',
    slotTime: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [qrToken, setQrToken] = useState<string | null>(null);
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
      setQrToken(result.token.qrCode);
      toast({
        title: "Token Booked Successfully! 🎫",
        description: "Your darshan token has been generated. Please save the QR code.",
      });
      
      // Reset form
      setFormData({ name: '', phone: '', idProof: '', slotTime: '' });
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (qrToken) {
    return (
      <div className="max-w-md mx-auto">
        <Card className="temple-card text-center">
          <CardHeader>
            <CardTitle className="temple-heading flex items-center justify-center gap-2">
              <QrCode className="w-6 h-6" />
              Token Generated
            </CardTitle>
            <CardDescription>Your darshan token is ready!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="w-48 h-48 mx-auto temple-gradient rounded-lg flex items-center justify-center">
              <div className="bg-background p-4 rounded-lg">
                <QrCode className="w-32 h-32 text-primary" />
                <p className="text-xs mt-2 font-mono text-center">{qrToken}</p>
              </div>
            </div>
            
            <div className="space-y-2 text-left">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Slot:</strong> {formData.slotTime}</p>
              <p><strong>Token ID:</strong> {qrToken}</p>
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="temple" 
                className="flex-1"
                onClick={() => {
                  // Mock download functionality
                  toast({ title: "QR Code Downloaded 📱" });
                }}
              >
                Download QR
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setQrToken(null)}
              >
                Book Another
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="temple-heading flex items-center gap-2">
            <QrCode className="w-6 h-6" />
            Book Darshan Token
          </CardTitle>
          <CardDescription>
            Reserve your slot for a peaceful darshan experience
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
                className="temple-transition"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
                className="temple-transition"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="idProof" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                ID Proof Number
              </Label>
              <Input
                id="idProof"
                type="text"
                placeholder="Aadhaar/PAN/Passport number"
                value={formData.idProof}
                onChange={(e) => handleInputChange('idProof', e.target.value)}
                required
                className="temple-transition"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Preferred Time Slot
              </Label>
              <Select onValueChange={(value) => handleInputChange('slotTime', value)}>
                <SelectTrigger className="temple-transition">
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot} - Morning/Evening Darshan
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button 
              type="submit" 
              variant="temple" 
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Booking Token...' : 'Book Token 🎫'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingForm;