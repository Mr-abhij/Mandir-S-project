import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Globe, 
  Clock, 
  MapPin, 
  Phone, 
  Info, 
  Navigation,
  Utensils,
  Wifi,
  Car,
  Shield,
  Heart,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { t, setLanguage, getCurrentLanguage } from '@/lib/i18n';

interface TempleInfo {
  timings: {
    morning: string;
    evening: string;
    special: string;
  };
  facilities: string[];
  routes: Array<{
    name: string;
    distance: string;
    mode: string;
    duration: string;
  }>;
  emergencyContacts: Array<{
    service: string;
    number: string;
    description: string;
  }>;
}

interface LiveUpdates {
  waitTime: number;
  crowdLevel: 'low' | 'medium' | 'high';
  nextSlotAvailable: string;
  specialAnnouncements: string[];
  weatherAlert?: string;
}

const PilgrimEngagementHub: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(getCurrentLanguage());
  const [templeInfo, setTempleInfo] = useState<TempleInfo>({
    timings: {
      morning: "05:00 AM - 12:00 PM",
      evening: "04:00 PM - 09:00 PM",
      special: "Aarti: 06:00 AM, 12:00 PM, 07:00 PM"
    },
    facilities: [
      "Free WiFi", "Drinking Water", "Restrooms", "Parking", 
      "Medical Aid", "Lost & Found", "Prasadam Counter", "Shoe Stand"
    ],
    routes: [
      { name: "Main Gate", distance: "0m", mode: "Walking", duration: "0 min" },
      { name: "Railway Station", distance: "2.5km", mode: "Auto/Bus", duration: "15 min" },
      { name: "Bus Stand", distance: "1.8km", mode: "Walking/Auto", duration: "10 min" },
      { name: "Airport", distance: "25km", mode: "Taxi/Bus", duration: "45 min" }
    ],
    emergencyContacts: [
      { service: "Temple Security", number: "100", description: "24/7 temple security assistance" },
      { service: "Police", number: "100", description: "Local police emergency" },
      { service: "Medical Emergency", number: "108", description: "Ambulance and medical aid" },
      { service: "Fire Department", number: "101", description: "Fire emergency services" },
      { service: "Tourist Helpline", number: "1363", description: "Tourism assistance and guidance" }
    ]
  });

  const [liveUpdates, setLiveUpdates] = useState<LiveUpdates>({
    waitTime: 25,
    crowdLevel: 'medium',
    nextSlotAvailable: "2:30 PM",
    specialAnnouncements: [
      "Special darshan for senior citizens from 6-8 AM",
      "Free prasadam distribution at 12 PM",
      "Evening aarti starts at 7 PM sharp"
    ],
    weatherAlert: "Light rain expected after 4 PM. Carry umbrellas."
  });

  const [isLoading, setIsLoading] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' }
  ];

  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode);
    setSelectedLanguage(langCode);
    // Force re-render by updating state
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  const refreshData = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLiveUpdates(prev => ({
        ...prev,
        waitTime: Math.floor(Math.random() * 60) + 10,
        crowdLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as any,
        nextSlotAvailable: new Date(Date.now() + Math.random() * 3600000).toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      }));
      setIsLoading(false);
    }, 1000);
  };

  const getStatusColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <Card>
          <CardContent className="text-center py-12">
            <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">{t('common.loading')}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Language Selector */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-6 h-6" />
                {t('temple.name')} - Pilgrim Information Hub
              </CardTitle>
              <CardDescription>
                Complete information for your spiritual journey
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={refreshData}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Live Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="text-center p-6">
            <Clock className="w-8 h-8 mx-auto text-blue-600 mb-2" />
            <div className="text-2xl font-bold text-blue-600">{liveUpdates.waitTime} min</div>
            <p className="text-sm text-muted-foreground">{t('temple.waitTime')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="text-center p-6">
            <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center">
              <Badge className={getStatusColor(liveUpdates.crowdLevel)}>
                {liveUpdates.crowdLevel}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground">{t('temple.crowdLevel')}</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="text-center p-6">
            <Navigation className="w-8 h-8 mx-auto text-green-600 mb-2" />
            <div className="text-lg font-bold text-green-600">{liveUpdates.nextSlotAvailable}</div>
            <p className="text-sm text-muted-foreground">Next Available Slot</p>
          </CardContent>
        </Card>
      </div>

      {/* Weather Alert */}
      {liveUpdates.weatherAlert && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{liveUpdates.weatherAlert}</AlertDescription>
        </Alert>
      )}

      {/* Main Information Tabs */}
      <Tabs defaultValue="timings" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="timings">{t('temple.timings')}</TabsTrigger>
          <TabsTrigger value="facilities">{t('temple.facilities')}</TabsTrigger>
          <TabsTrigger value="routes">{t('temple.routes')}</TabsTrigger>
          <TabsTrigger value="emergency">{t('navigation.emergency')}</TabsTrigger>
        </TabsList>

        {/* Temple Timings */}
        <TabsContent value="timings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {t('temple.timings')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h3 className="font-semibold text-orange-800 mb-2">Morning Darshan</h3>
                    <p className="text-orange-700">{templeInfo.timings.morning}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <h3 className="font-semibold text-purple-800 mb-2">Evening Darshan</h3>
                    <p className="text-purple-700">{templeInfo.timings.evening}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-800 mb-2">Special Timings</h3>
                    <p className="text-blue-700">{templeInfo.timings.special}</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-800 mb-2">Current Status</h3>
                    <p className="text-green-700">
                      Temple is currently open • Next slot: {liveUpdates.nextSlotAvailable}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Special Announcements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5" />
                Today's Special Announcements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {liveUpdates.specialAnnouncements.map((announcement, index) => (
                  <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-blue-800">{announcement}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Facilities */}
        <TabsContent value="facilities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                {t('temple.facilities')}
              </CardTitle>
              <CardDescription>
                Available amenities and services for pilgrims
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {templeInfo.facilities.map((facility, index) => (
                  <div key={index} className="p-4 text-center bg-gray-50 rounded-lg border">
                    <div className="w-8 h-8 mx-auto mb-2">
                      {facility.includes('WiFi') && <Wifi className="w-8 h-8 text-blue-600" />}
                      {facility.includes('Water') && <div className="w-8 h-8 bg-blue-600 rounded-full" />}
                      {facility.includes('Restroom') && <div className="w-8 h-8 bg-green-600 rounded-full" />}
                      {facility.includes('Parking') && <Car className="w-8 h-8 text-purple-600" />}
                      {facility.includes('Medical') && <Heart className="w-8 h-8 text-red-600" />}
                      {facility.includes('Security') && <Shield className="w-8 h-8 text-orange-600" />}
                      {facility.includes('Prasadam') && <Utensils className="w-8 h-8 text-yellow-600" />}
                      {facility.includes('Shoe') && <div className="w-8 h-8 bg-brown-600 rounded-full" />}
                    </div>
                    <p className="text-sm font-medium">{facility}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Routes */}
        <TabsContent value="routes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                {t('temple.routes')}
              </CardTitle>
              <CardDescription>
                How to reach the temple from various locations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templeInfo.routes.map((route, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{route.name}</h3>
                      <Badge variant="outline">{route.mode}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {route.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {route.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Emergency Contacts */}
        <TabsContent value="emergency" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                {t('emergency.title')}
              </CardTitle>
              <CardDescription>
                Important contact numbers for assistance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templeInfo.emergencyContacts.map((contact, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{contact.service}</h3>
                      <Button variant="outline" size="sm" asChild>
                        <a href={`tel:${contact.number}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          {contact.number}
                        </a>
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">{contact.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PilgrimEngagementHub;
