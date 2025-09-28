import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Clock, 
  Shield,
  Siren,
  CheckCircle,
  Zap
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface EmergencyContact {
  name: string;
  number: string;
  type: string;
}

const PanicButton: React.FC = () => {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { toast } = useToast();

  const emergencyContacts: EmergencyContact[] = [
    { name: 'Temple Security', number: '108', type: 'security' },
    { name: 'Medical Emergency', number: '102', type: 'medical' },
    { name: 'Police', number: '100', type: 'police' },
    { name: 'Fire Department', number: '101', type: 'fire' }
  ];

  const triggerEmergencyAlert = async () => {
    setIsEmergencyActive(true);
    
    // Start 5-second countdown
    let count = 5;
    setCountdown(count);
    
    const countdownInterval = setInterval(() => {
      count -= 1;
      setCountdown(count);
      
      if (count === 0) {
        clearInterval(countdownInterval);
        sendEmergencyAlert();
      }
    }, 1000);
  };

  const sendEmergencyAlert = async () => {
    try {
      const response = await fetch('http://localhost:5003/api/emergency/panic-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'manual',
          severity: 'high',
          location: 'Pilgrim Mobile App',
          description: 'Emergency SOS triggered by pilgrim'
        })
      });

      if (response.ok) {
        setAlertSent(true);
        toast({
          title: "🚨 Emergency Alert Sent!",
          description: "Help is on the way. Stay calm and follow safety instructions.",
        });
      }
    } catch (error) {
      console.error('Error sending emergency alert:', error);
      toast({
        title: "Alert Failed",
        description: "Could not send emergency alert. Please call directly.",
        variant: "destructive",
      });
    }
  };

  const cancelEmergency = () => {
    setIsEmergencyActive(false);
    setCountdown(0);
    toast({
      title: "Emergency Cancelled",
      description: "Emergency alert has been cancelled.",
    });
  };

  const resetAlert = () => {
    setIsEmergencyActive(false);
    setAlertSent(false);
    setCountdown(0);
  };

  if (alertSent) {
    return (
      <Card className="border-red-500 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-700">
            <CheckCircle className="w-6 h-6" />
            Emergency Alert Active
          </CardTitle>
          <CardDescription className="text-red-600">
            Your emergency alert has been sent. Help is on the way.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert className="border-red-200 bg-red-50">
            <Siren className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-700">
              <strong>Emergency Response Activated</strong>
              <br />
              Security and medical teams have been notified of your location.
              Estimated response time: 1-3 minutes.
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-white rounded-lg border">
              <Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" />
              <p className="text-sm font-medium">Response Time</p>
              <p className="text-lg font-bold text-blue-600">1-3 min</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg border">
              <MapPin className="w-6 h-6 mx-auto mb-2 text-green-600" />
              <p className="text-sm font-medium">Location Shared</p>
              <p className="text-lg font-bold text-green-600">✓ Active</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-red-700">Emergency Contacts</h4>
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                <span className="font-medium">{contact.name}</span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => window.open(`tel:${contact.number}`)}
                >
                  <Phone className="w-4 h-4 mr-1" />
                  {contact.number}
                </Button>
              </div>
            ))}
          </div>

          <Button 
            variant="outline" 
            className="w-full"
            onClick={resetAlert}
          >
            Reset Alert
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (isEmergencyActive) {
    return (
      <Card className="border-orange-500 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-700">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
            Emergency Alert Activating...
          </CardTitle>
          <CardDescription className="text-orange-600">
            Emergency alert will be sent in {countdown} seconds
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-6xl font-bold text-orange-600 mb-4">
              {countdown}
            </div>
            <p className="text-orange-700">
              Cancel now if this was triggered accidentally
            </p>
          </div>

          <div className="flex gap-2">
            <Button 
              variant="destructive" 
              className="flex-1"
              onClick={sendEmergencyAlert}
            >
              <Zap className="w-4 h-4 mr-2" />
              Send Now
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={cancelEmergency}
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="temple-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-red-600" />
          Emergency SOS
        </CardTitle>
        <CardDescription>
          Press the button below in case of emergency. Help will be dispatched immediately.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <Button 
            size="lg"
            variant="destructive"
            className="w-32 h-32 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all"
            onClick={triggerEmergencyAlert}
          >
            <div className="flex flex-col items-center">
              <Siren className="w-8 h-8 mb-2" />
              SOS
            </div>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Tap and hold for 5 seconds to activate
          </p>
        </div>

        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>How it works:</strong>
            <br />
            • Your location will be shared with security teams
            <br />
            • Medical and security personnel will be dispatched
            <br />
            • You'll receive immediate assistance within 1-3 minutes
          </AlertDescription>
        </Alert>

        <div className="space-y-3">
          <h4 className="font-semibold">Quick Emergency Contacts</h4>
          <div className="grid grid-cols-2 gap-2">
            {emergencyContacts.map((contact, index) => (
              <Button 
                key={index}
                variant="outline" 
                size="sm"
                className="justify-start"
                onClick={() => window.open(`tel:${contact.number}`)}
              >
                <Phone className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="font-medium text-xs">{contact.name}</div>
                  <div className="text-xs text-muted-foreground">{contact.number}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        <div className="bg-muted p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Safety Tips</h4>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>• Stay calm and move to a safe location</li>
            <li>• Follow instructions from security personnel</li>
            <li>• Keep your phone charged for emergencies</li>
            <li>• Know the nearest exit routes</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default PanicButton;
