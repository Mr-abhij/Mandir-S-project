import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Accessibility, 
  Volume2, 
  Eye, 
  Type, 
  Contrast, 
  Users, 
  Phone, 
  Heart, 
  VolumeX
} from 'lucide-react';

const AccessibilityHub: React.FC = () => {
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);
  const [textToSpeech, setTextToSpeech] = useState(false);
  const [assistanceRequest, setAssistanceRequest] = useState({
    name: '',
    phone: '',
    assistanceType: '',
    location: '',
    description: ''
  });

  const accessibilityServices = [
    {
      id: 'wheelchair',
      name: 'Wheelchair Assistance',
      description: 'Free wheelchair service and accessible routes',
      icon: Accessibility,
      available: true,
      color: 'bg-blue-500'
    },
    {
      id: 'visual',
      name: 'Visual Assistance',
      description: 'Audio guidance and tactile support',
      icon: Eye,
      available: true,
      color: 'bg-green-500'
    },
    {
      id: 'hearing',
      name: 'Hearing Assistance',
      description: 'Sign language interpreters available',
      icon: Volume2,
      available: true,
      color: 'bg-purple-500'
    },
    {
      id: 'elderly',
      name: 'Senior Citizen Support',
      description: 'Priority service for elderly devotees',
      icon: Heart,
      available: true,
      color: 'bg-orange-500'
    },
    {
      id: 'mobility',
      name: 'Mobility Support',
      description: 'Assistance for limited mobility',
      icon: Users,
      available: true,
      color: 'bg-red-500'
    },
    {
      id: 'emergency',
      name: 'Emergency Medical',
      description: '24/7 medical assistance available',
      icon: Phone,
      available: true,
      color: 'bg-pink-500'
    }
  ];

  const handleFontSizeChange = (size: number) => {
    setFontSize(size);
    document.documentElement.style.fontSize = `${size}px`;
  };

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
    if (!highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  };

  const toggleTextToSpeech = () => {
    setTextToSpeech(!textToSpeech);
    if (!textToSpeech && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('Text to speech enabled. I will now read content aloud for you.');
      speechSynthesis.speak(utterance);
    }
  };

  const speakText = (text: string) => {
    if (textToSpeech && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    }
  };

  const handleAssistanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Assistance request submitted for ${assistanceRequest.name}. Our team will contact you shortly.`);
    setAssistanceRequest({
      name: '',
      phone: '',
      assistanceType: '',
      location: '',
      description: ''
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="temple-heading flex items-center gap-2 text-2xl">
            <Accessibility className="w-8 h-8 text-blue-600" />
            Accessibility Hub
            <Badge variant="secondary" className="ml-2">♿ Inclusive Access</Badge>
          </CardTitle>
          <p className="text-lg text-muted-foreground">
            Comprehensive accessibility features and assistance for all devotees
          </p>
        </CardHeader>
      </Card>

      {/* Accessibility Controls */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="w-6 h-6" />
            Accessibility Controls
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Font Size Control */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Font Size Adjustment</Label>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFontSizeChange(14)}
                className={fontSize === 14 ? 'bg-primary text-primary-foreground' : ''}
              >
                Small
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFontSizeChange(16)}
                className={fontSize === 16 ? 'bg-primary text-primary-foreground' : ''}
              >
                Normal
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFontSizeChange(20)}
                className={fontSize === 20 ? 'bg-primary text-primary-foreground' : ''}
              >
                Large
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFontSizeChange(24)}
                className={fontSize === 24 ? 'bg-primary text-primary-foreground' : ''}
              >
                Extra Large
              </Button>
            </div>
          </div>

          {/* High Contrast */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Visual Accessibility</Label>
            <div className="flex items-center gap-4">
              <Button
                variant={highContrast ? "default" : "outline"}
                onClick={toggleHighContrast}
                className="flex items-center gap-2"
              >
                <Contrast className="w-4 h-4" />
                {highContrast ? 'Disable' : 'Enable'} High Contrast
              </Button>
            </div>
          </div>

          {/* Text to Speech */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Audio Accessibility</Label>
            <div className="flex items-center gap-4">
              <Button
                variant={textToSpeech ? "default" : "outline"}
                onClick={toggleTextToSpeech}
                className="flex items-center gap-2"
              >
                {textToSpeech ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                {textToSpeech ? 'Disable' : 'Enable'} Text-to-Speech
              </Button>
              {textToSpeech && (
                <Button
                  variant="outline"
                  onClick={() => speakText('This is a test of the text to speech feature. All content on this page can be read aloud.')}
                  className="flex items-center gap-2"
                >
                  <Volume2 className="w-4 h-4" />
                  Test Voice
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Services */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-6 h-6" />
            Available Accessibility Services
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accessibilityServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card key={service.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-12 h-12 rounded-full ${service.color} flex items-center justify-center`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{service.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{service.description}</p>
                        <Badge variant={service.available ? "default" : "secondary"} className="text-xs">
                          {service.available ? '✅ Available' : '❌ Unavailable'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Assistance Request Form */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="w-6 h-6" />
            Request Assistance
          </CardTitle>
          <p className="text-muted-foreground">
            Need help? Submit a request and our accessibility team will assist you.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAssistanceSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={assistanceRequest.name}
                  onChange={(e) => setAssistanceRequest(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={assistanceRequest.phone}
                  onChange={(e) => setAssistanceRequest(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assistanceType">Type of Assistance *</Label>
                <Input
                  id="assistanceType"
                  value={assistanceRequest.assistanceType}
                  onChange={(e) => setAssistanceRequest(prev => ({ ...prev, assistanceType: e.target.value }))}
                  placeholder="e.g., Wheelchair, Visual guidance, etc."
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Current Location</Label>
                <Input
                  id="location"
                  value={assistanceRequest.location}
                  onChange={(e) => setAssistanceRequest(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="e.g., Main entrance, Queue area, etc."
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Additional Details</Label>
              <Input
                id="description"
                value={assistanceRequest.description}
                onChange={(e) => setAssistanceRequest(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Please describe your specific needs or requirements"
              />
            </div>

            <Button type="submit" variant="temple" className="w-full">
              <Phone className="w-4 h-4 mr-2" />
              Request Assistance
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card className="temple-card">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Phone className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">24/7 Accessibility Support</h3>
              <p className="text-muted-foreground mb-3">
                Our accessibility team is available round the clock to assist you.
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Accessibility Helpline:</strong> +91-XXXX-ACCESS (24/7)</p>
                <p><strong>Emergency Medical:</strong> +91-XXXX-MEDICAL</p>
                <p><strong>WhatsApp Support:</strong> +91-XXXX-HELP</p>
                <p><strong>Email:</strong> accessibility@temple.org</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccessibilityHub;
