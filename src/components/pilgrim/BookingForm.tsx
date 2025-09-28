// // QR Token Booking Form Component
// import React, { useState } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { useToast } from '@/hooks/use-toast';
// import { api } from '@/lib/api';
// import { QrCode, Calendar, User, Phone, FileText } from 'lucide-react';

// const BookingForm: React.FC = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     phone: '',
//     idProof: '',
//     slotTime: ''
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [qrToken, setQrToken] = useState<string | null>(null);
//   const { toast } = useToast();

//   const timeSlots = [
//     '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
//     '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
//   ];

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const result = await api.bookToken(formData);
//       setQrToken(result.token.qrCode);
//       toast({
//         title: "Token Booked Successfully! 🎫",
//         description: "Your darshan token has been generated. Please save the QR code.",
//       });
      
//       // Reset form
//       setFormData({ name: '', phone: '', idProof: '', slotTime: '' });
//     } catch (error) {
//       toast({
//         title: "Booking Failed",
//         description: "Please try again later.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleInputChange = (field: string, value: string) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   if (qrToken) {
//     return (
//       <div className="max-w-md mx-auto">
//         <Card className="temple-card text-center">
//           <CardHeader>
//             <CardTitle className="temple-heading flex items-center justify-center gap-2">
//               <QrCode className="w-6 h-6" />
//               Token Generated
//             </CardTitle>
//             <CardDescription>Your darshan token is ready!</CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             <div className="w-48 h-48 mx-auto temple-gradient rounded-lg flex items-center justify-center">
//               <div className="bg-background p-4 rounded-lg">
//                 <QrCode className="w-32 h-32 text-primary" />
//                 <p className="text-xs mt-2 font-mono text-center">{qrToken}</p>
//               </div>
//             </div>
            
//             <div className="space-y-2 text-left">
//               <p><strong>Name:</strong> {formData.name}</p>
//               <p><strong>Slot:</strong> {formData.slotTime}</p>
//               <p><strong>Token ID:</strong> {qrToken}</p>
//             </div>
            
//             <div className="flex gap-2">
//               <Button 
//                 variant="temple" 
//                 className="flex-1"
//                 onClick={() => {
//                   // Mock download functionality
//                   toast({ title: "QR Code Downloaded 📱" });
//                 }}
//               >
//                 Download QR
//               </Button>
//               <Button 
//                 variant="outline" 
//                 onClick={() => setQrToken(null)}
//               >
//                 Book Another
//               </Button>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-md mx-auto">
//       <Card className="temple-card">
//         <CardHeader>
//           <CardTitle className="temple-heading flex items-center gap-2">
//             <QrCode className="w-6 h-6" />
//             Book Darshan Token
//           </CardTitle>
//           <CardDescription>
//             Reserve your slot for a peaceful darshan experience
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="name" className="flex items-center gap-2">
//                 <User className="w-4 h-4" />
//                 Full Name
//               </Label>
//               <Input
//                 id="name"
//                 type="text"
//                 placeholder="Enter your full name"
//                 value={formData.name}
//                 onChange={(e) => handleInputChange('name', e.target.value)}
//                 required
//                 className="temple-transition"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="phone" className="flex items-center gap-2">
//                 <Phone className="w-4 h-4" />
//                 Phone Number
//               </Label>
//               <Input
//                 id="phone"
//                 type="tel"
//                 placeholder="+91 XXXXX XXXXX"
//                 value={formData.phone}
//                 onChange={(e) => handleInputChange('phone', e.target.value)}
//                 required
//                 className="temple-transition"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="idProof" className="flex items-center gap-2">
//                 <FileText className="w-4 h-4" />
//                 ID Proof Number
//               </Label>
//               <Input
//                 id="idProof"
//                 type="text"
//                 placeholder="Aadhaar/PAN/Passport number"
//                 value={formData.idProof}
//                 onChange={(e) => handleInputChange('idProof', e.target.value)}
//                 required
//                 className="temple-transition"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label className="flex items-center gap-2">
//                 <Calendar className="w-4 h-4" />
//                 Preferred Time Slot
//               </Label>
//               <Select onValueChange={(value) => handleInputChange('slotTime', value)}>
//                 <SelectTrigger className="temple-transition">
//                   <SelectValue placeholder="Select time slot" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {timeSlots.map((slot) => (
//                     <SelectItem key={slot} value={slot}>
//                       {slot} - Morning/Evening Darshan
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             <Button 
//               type="submit" 
//               variant="temple" 
//               className="w-full"
//               disabled={isLoading}
//             >
//               {isLoading ? 'Booking Token...' : 'Book Token 🎫'}
//             </Button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default BookingForm;

// QR Token Booking Form Component
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/lib/api';
import { QrCode, Calendar, User, Phone, FileText, Users, Mail } from 'lucide-react';

interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  idProof: string;
  slotTime: string;
  memberCount: number;
}

// Helper: Normalize phone number to +91XXXXXXXXXX
const normalizePhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return '+91' + digits;
  if (digits.length === 12 && digits.startsWith('91')) return '+' + digits;
  if (digits.length === 13 && digits.startsWith('91')) return '+' + digits;
  return '+91' + digits.slice(-10);
};

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    idProof: '',
    slotTime: '',
    memberCount: 1
  });
  const [isLoading, setIsLoading] = useState(false);
  const [qrToken, setQrToken] = useState<string | null>(null);
  const [confirmedData, setConfirmedData] = useState<BookingFormData | null>(null);
  const { toast } = useToast();

  const timeSlots = [
    { value: '06:00', label: '06:00 (6:00 AM)' },
    { value: '07:00', label: '07:00 (7:00 AM)' },
    { value: '08:00', label: '08:00 (8:00 AM)' },
    { value: '09:00', label: '09:00 (9:00 AM)' },
    { value: '10:00', label: '10:00 (10:00 AM)' },
    { value: '11:00', label: '11:00 (11:00 AM)' },
    { value: '12:00', label: '12:00 (12:00 PM)' },
    { value: '13:00', label: '13:00 (1:00 PM)' },
    { value: '14:00', label: '14:00 (2:00 PM)' },
    { value: '15:00', label: '15:00 (3:00 PM)' },
    { value: '16:00', label: '16:00 (4:00 PM)' },
    { value: '17:00', label: '17:00 (5:00 PM)' },
    { value: '18:00', label: '18:00 (6:00 PM)' },
    { value: '19:00', label: '19:00 (7:00 PM)' },
    { value: '20:00', label: '20:00 (8:00 PM)' }
  ];

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({ 
      ...prev, 
      [field]: field === 'memberCount' ? parseInt(value) || 1 : value 
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!formData.slotTime) throw new Error('Please select a time slot');

      // Convert slotTime to ISO format with today's date
      const today = new Date();
      const [hours, minutes] = formData.slotTime.split(':').map(Number);
      const slotDateTime = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate(),
        hours,
        minutes
      ).toISOString();

      const payload = {
        name: formData.name.trim(),
        phone: normalizePhone(formData.phone),
        email: formData.email.trim() || undefined, // Send email only if provided
        idProof: formData.idProof.trim(),
        slotTime: slotDateTime,
        memberCount: formData.memberCount
      };

      const result = await api.bookToken(payload);

      if (!result || !result.qr_base64) throw new Error('QR code generation failed');

      setQrToken(result.qr_base64);
      setConfirmedData(formData);

      // Show success message with email confirmation
      const emailMessage = result.email_sent 
        ? "📧 Email confirmation sent with QR code and details!"
        : formData.email 
          ? "⚠️ Email could not be sent, but your booking is confirmed."
          : "📱 Booking confirmed! QR code generated below.";

      toast({
        title: "Token Booked Successfully! 🎫",
        description: `Your darshan token has been generated. ${emailMessage}`,
      });

      setFormData({ name: '', phone: '', email: '', idProof: '', slotTime: '', memberCount: 1 });
    } catch (error: any) {
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // QR Token Display
  if (qrToken && confirmedData) {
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
              <img src={qrToken} alt="QR Code" className="w-32 h-32" />
            </div>
            <div className="space-y-2 text-left">
              <p><strong>Name:</strong> {confirmedData.name}</p>
              <p><strong>Members:</strong> {confirmedData.memberCount}</p>
              <p><strong>Slot:</strong> {confirmedData.slotTime}</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="temple"
                className="flex-1"
                onClick={() => toast({ title: "QR Code Downloaded 📱" })}
              >
                Download QR
              </Button>
              <Button
                variant="outline"
                onClick={() => { setQrToken(null); setConfirmedData(null); }}
              >
                Book Another
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Booking Form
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
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address (Optional)
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                📧 Receive booking confirmation with QR code via email
              </p>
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
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="memberCount" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Number of Members
              </Label>
              <Input
                id="memberCount"
                type="number"
                min="1"
                max="10"
                placeholder="1"
                value={formData.memberCount}
                onChange={(e) => handleInputChange('memberCount', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Preferred Time Slot
              </Label>
              <Select onValueChange={(value) => handleInputChange('slotTime', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map(slot => (
                    <SelectItem key={slot.value} value={slot.value}>
                      {slot.label} - Darshan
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

