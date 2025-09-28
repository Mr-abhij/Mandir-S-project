// 🎤 Voice-Powered Booking Form - WOW Feature!
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/lib/api';
import { Mic, MicOff, QrCode, User, Phone, FileText, Calendar, Volume2, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface VoiceBookingFormProps {
  onBookingComplete?: (booking: any) => void;
}

const VoiceBookingForm: React.FC<VoiceBookingFormProps> = ({ onBookingComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    idProof: '',
    slotTime: '',
    memberCount: 1
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [currentField, setCurrentField] = useState<string>('');
  const [voiceInstructions, setVoiceInstructions] = useState('');
  const { toast } = useToast();

  // Check if speech recognition is supported
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setVoiceSupported(true);
    }
  }, []);

  const timeSlots = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const startVoiceRecognition = (field: string) => {
    if (!voiceSupported) {
      toast({
        title: "Voice not supported",
        description: "Your browser doesn't support voice recognition",
        variant: "destructive"
      });
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    setIsListening(true);
    setCurrentField(field);
    
    // Set voice instructions based on field
    const instructions = {
      name: "Please say your full name clearly",
      phone: "Please say your phone number digit by digit",
      email: "Please say your email address",
      idProof: "Please say your ID proof number",
      slotTime: "Please say your preferred time like 'morning 9 AM' or 'evening 6 PM'",
      memberCount: "Please say the number of people"
    };
    
    setVoiceInstructions(instructions[field as keyof typeof instructions] || "Please speak clearly");
    
    // Speak the instruction
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(instructions[field as keyof typeof instructions]);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase().trim();
      
      let processedValue = transcript;
      
      // Process different field types
      switch (field) {
        case 'name':
          processedValue = transcript.split(' ').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' ');
          break;
          
        case 'phone':
          // Extract numbers from speech
          processedValue = transcript.replace(/\D/g, '');
          if (processedValue.length === 10) {
            processedValue = `+91${processedValue}`;
          }
          break;
          
        case 'email':
          processedValue = transcript.replace(/\s+/g, '').replace(/at/g, '@').replace(/dot/g, '.');
          break;
          
        case 'slotTime':
          // Convert spoken time to 24-hour format
          const timeMap: {[key: string]: string} = {
            'morning 6': '06:00', 'morning 7': '07:00', 'morning 8': '08:00', 'morning 9': '09:00',
            'morning 10': '10:00', 'morning 11': '11:00', 'noon': '12:00', 'afternoon 1': '13:00',
            'afternoon 2': '14:00', 'afternoon 3': '15:00', 'afternoon 4': '16:00',
            'evening 5': '17:00', 'evening 6': '18:00', 'evening 7': '19:00'
          };
          
          for (const [spoken, time] of Object.entries(timeMap)) {
            if (transcript.includes(spoken)) {
              processedValue = time;
              break;
            }
          }
          break;
          
        case 'memberCount':
          const numbers = transcript.match(/\d+/);
          if (numbers) {
            processedValue = numbers[0];
          }
          break;
      }
      
      setFormData(prev => ({ ...prev, [field]: processedValue }));
      
      toast({
        title: "Voice captured! 🎤",
        description: `${field}: ${processedValue}`,
      });
    };

    recognition.onerror = (event: any) => {
      toast({
        title: "Voice recognition error",
        description: "Please try again or type manually",
        variant: "destructive"
      });
    };

    recognition.onend = () => {
      setIsListening(false);
      setCurrentField('');
      setVoiceInstructions('');
    };

    recognition.start();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Convert slotTime to ISO format
      const today = new Date();
      const [hours, minutes] = formData.slotTime.split(':');
      const slotDateTime = new Date(today);
      slotDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      const bookingData = {
        ...formData,
        slotTime: slotDateTime.toISOString()
      };

      const response = await fetch('http://localhost:5000/api/book-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        throw new Error('Booking failed');
      }

      const result = await response.json();
      
      toast({
        title: "🎉 Token Booked Successfully!",
        description: `Token ID: ${result.token_id}. ${result.email_sent ? 'Email sent!' : ''}`,
      });

      if (onBookingComplete) {
        onBookingComplete(result);
      }
      
      // Reset form
      setFormData({ name: '', phone: '', email: '', idProof: '', slotTime: '', memberCount: 1 });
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

  return (
    <div className="max-w-md mx-auto">
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="temple-heading flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Voice-Powered Booking
            {voiceSupported && <Badge variant="secondary" className="ml-2">🎤 AI Voice</Badge>}
          </CardTitle>
          <CardDescription>
            Book your darshan token using voice commands or manual input
          </CardDescription>
          {isListening && (
            <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg">
              <Volume2 className="w-4 h-4 animate-pulse text-primary" />
              <span className="text-sm text-primary font-medium">{voiceInstructions}</span>
            </div>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </Label>
              <div className="flex gap-2">
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                  className="temple-transition flex-1"
                />
                {voiceSupported && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => startVoiceRecognition('name')}
                    disabled={isListening}
                    className={currentField === 'name' ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {isListening && currentField === 'name' ? 
                      <MicOff className="w-4 h-4 animate-pulse" /> : 
                      <Mic className="w-4 h-4" />
                    }
                  </Button>
                )}
              </div>
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </Label>
              <div className="flex gap-2">
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                  className="temple-transition flex-1"
                />
                {voiceSupported && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => startVoiceRecognition('phone')}
                    disabled={isListening}
                    className={currentField === 'phone' ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {isListening && currentField === 'phone' ? 
                      <MicOff className="w-4 h-4 animate-pulse" /> : 
                      <Mic className="w-4 h-4" />
                    }
                  </Button>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Email (Optional)
              </Label>
              <div className="flex gap-2">
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="temple-transition flex-1"
                />
                {voiceSupported && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => startVoiceRecognition('email')}
                    disabled={isListening}
                    className={currentField === 'email' ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {isListening && currentField === 'email' ? 
                      <MicOff className="w-4 h-4 animate-pulse" /> : 
                      <Mic className="w-4 h-4" />
                    }
                  </Button>
                )}
              </div>
            </div>

            {/* ID Proof Field */}
            <div className="space-y-2">
              <Label htmlFor="idProof" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                ID Proof Number
              </Label>
              <div className="flex gap-2">
                <Input
                  id="idProof"
                  type="text"
                  placeholder="Aadhaar/PAN/Driving License"
                  value={formData.idProof}
                  onChange={(e) => handleInputChange('idProof', e.target.value)}
                  required
                  className="temple-transition flex-1"
                />
                {voiceSupported && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => startVoiceRecognition('idProof')}
                    disabled={isListening}
                    className={currentField === 'idProof' ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {isListening && currentField === 'idProof' ? 
                      <MicOff className="w-4 h-4 animate-pulse" /> : 
                      <Mic className="w-4 h-4" />
                    }
                  </Button>
                )}
              </div>
            </div>

            {/* Time Slot Field */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Preferred Time Slot
              </Label>
              <div className="flex gap-2">
                <Select value={formData.slotTime} onValueChange={(value) => handleInputChange('slotTime', value)}>
                  <SelectTrigger className="temple-transition flex-1">
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot} ({parseInt(slot) < 12 ? 'AM' : 'PM'})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {voiceSupported && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => startVoiceRecognition('slotTime')}
                    disabled={isListening}
                    className={currentField === 'slotTime' ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {isListening && currentField === 'slotTime' ? 
                      <MicOff className="w-4 h-4 animate-pulse" /> : 
                      <Mic className="w-4 h-4" />
                    }
                  </Button>
                )}
              </div>
            </div>

            {/* Member Count Field */}
            <div className="space-y-2">
              <Label htmlFor="memberCount" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Number of Members
              </Label>
              <div className="flex gap-2">
                <Input
                  id="memberCount"
                  type="number"
                  min="1"
                  max="10"
                  placeholder="1"
                  value={formData.memberCount}
                  onChange={(e) => handleInputChange('memberCount', e.target.value)}
                  required
                  className="temple-transition flex-1"
                />
                {voiceSupported && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => startVoiceRecognition('memberCount')}
                    disabled={isListening}
                    className={currentField === 'memberCount' ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {isListening && currentField === 'memberCount' ? 
                      <MicOff className="w-4 h-4 animate-pulse" /> : 
                      <Mic className="w-4 h-4" />
                    }
                  </Button>
                )}
              </div>
            </div>

            <Button 
              type="submit" 
              variant="temple" 
              className="w-full temple-transition"
              disabled={isLoading || isListening}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  Booking Token...
                </>
              ) : (
                <>
                  <QrCode className="w-4 h-4 mr-2" />
                  Book Darshan Token
                </>
              )}
            </Button>
          </form>

          {!voiceSupported && (
            <div className="mt-4 p-3 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                💡 Voice recognition not supported in your browser. Please use manual input.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VoiceBookingForm;
