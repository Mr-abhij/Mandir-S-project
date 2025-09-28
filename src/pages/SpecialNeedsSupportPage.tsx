import React from 'react';
import Navigation from '@/components/layout/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Heart, Phone, Calendar, CheckCircle, Users } from 'lucide-react';

const SpecialNeedsSupportPage = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    email: '',
    age: '',
    specialNeeds: '',
    assistanceType: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Priority booking confirmed for ${formData.name}! You'll receive dedicated support.`);
    setFormData({ name: '', phone: '', email: '', age: '', specialNeeds: '', assistanceType: '' });
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Navigation userType="pilgrim" />
        </div>
        <div className="lg:col-span-3">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <Card className="temple-card border-2 border-blue-200">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                <CardTitle className="temple-heading flex items-center gap-2 text-2xl">
                  <Heart className="w-8 h-8 text-red-500" />
                  Special Needs Support
                  <span className="ml-2 bg-blue-10 text-blue-800 px-2 py-1 rounded text-sm">🦽 Priority Service</span>
                </CardTitle>
                <p className="text-lg text-muted-foreground">
                  Dedicated support for elderly and differently-abled devotees with priority access and personalized assistance
                </p>
              </CardHeader>
            </Card>

            {/* Benefits */}
            <Card className="temple-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  What You Get with Priority Booking
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-medium text-green-800">Skip the Queue</h4>
                      <p className="text-sm text-green-600">Fast-track entry with minimal waiting</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <Users className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-medium text-blue-800">Personal Assistant</h4>
                      <p className="text-sm text-blue-600">Dedicated staff for guidance and support</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <Heart className="w-5 h-5 text-purple-600 mt-1" />
                    <div>
                      <h4 className="font-medium text-purple-800">Accessibility</h4>
                      <p className="text-sm text-purple-600">Wheelchair access and mobility aids</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                    <Phone className="w-5 h-5 text-orange-600 mt-1" />
                    <div>
                      <h4 className="font-medium text-orange-800">24/7 Support</h4>
                      <p className="text-sm text-orange-600">Dedicated helpline and assistance</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Form */}
            <Card className="temple-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-6 h-6" />
                  Priority Booking Form
                </CardTitle>
                <p className="text-muted-foreground">
                  Please provide your details for personalized assistance
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        value={formData.age}
                        onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                        placeholder="Age in years"
                        type="number"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="+91 XXXXX XXXXX"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="your.email@example.com"
                        type="email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialNeeds">Special Needs & Requirements</Label>
                    <Input
                      id="specialNeeds"
                      value={formData.specialNeeds}
                      onChange={(e) => setFormData(prev => ({ ...prev, specialNeeds: e.target.value }))}
                      placeholder="e.g., Wheelchair access, Visual impairment, Hearing aid, etc."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="assistanceType">Type of Assistance Needed</Label>
                    <Input
                      id="assistanceType"
                      value={formData.assistanceType}
                      onChange={(e) => setFormData(prev => ({ ...prev, assistanceType: e.target.value }))}
                      placeholder="e.g., Personal assistant, Wheelchair service, Priority queue, etc."
                    />
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between font-semibold">
                      <span>Priority Service:</span>
                      <span className="text-lg text-primary">FREE for Special Needs</span>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    variant="temple" 
                    className="w-full text-lg h-14"
                  >
                    <Heart className="w-5 h-5 mr-3" />
                    Book Priority Darshan with Special Assistance
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Support Information */}
            <Card className="temple-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">24/7 Special Needs Support</h3>
                    <p className="text-muted-foreground mb-3">
                      Our dedicated support team is available round the clock to assist you with any special requirements.
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Helpline:</strong> +91-XXXX-SPECIAL (24/7)</p>
                      <p><strong>WhatsApp:</strong> +91-XXXX-ASSIST</p>
                      <p><strong>Email:</strong> specialneeds@temple.org</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialNeedsSupportPage;
