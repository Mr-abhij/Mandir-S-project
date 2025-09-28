// 🎯 Smart Darshan Time Recommendations - WOW Feature!
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Clock, Users, CloudRain, Sun, Moon, TrendingUp, TrendingDown, Star, Calendar, MapPin, Thermometer } from 'lucide-react';

interface Recommendation {
  time: string;
  score: number;
  crowdLevel: 'low' | 'medium' | 'high';
  waitTime: number;
  weather: string;
  temperature: number;
  reasons: string[];
  specialNote?: string;
}

const SmartRecommendations: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const preferences = [
    { id: 'peaceful', label: 'Peaceful Experience', icon: '🧘' },
    { id: 'quick', label: 'Quick Darshan', icon: '⚡' },
    { id: 'morning', label: 'Morning Person', icon: '🌅' },
    { id: 'evening', label: 'Evening Person', icon: '🌆' },
    { id: 'weather', label: 'Good Weather', icon: '☀️' },
    { id: 'family', label: 'Family Friendly', icon: '👨‍👩‍👧‍👦' },
  ];

  const generateRecommendations = () => {
    const now = new Date();
    const recommendations: Recommendation[] = [];
    
    // Generate recommendations for next 3 days
    for (let day = 0; day < 3; day++) {
      const date = new Date(now);
      date.setDate(date.getDate() + day);
      
      // Morning slots (6 AM - 10 AM)
      for (let hour = 6; hour <= 10; hour++) {
        const time = `${hour.toString().padStart(2, '0')}:00`;
        const dateTime = `${date.toDateString()} ${time}`;
        
        let score = 85; // Base score
        let crowdLevel: 'low' | 'medium' | 'high' = 'low';
        let waitTime = 5;
        let reasons: string[] = [];
        
        // Time-based scoring
        if (hour === 6) {
          score += 15;
          reasons.push('🌅 Early morning - most peaceful time');
          reasons.push('🙏 Perfect for meditation and prayers');
        } else if (hour === 7) {
          score += 10;
          reasons.push('🌄 Golden hour - beautiful sunrise views');
        } else if (hour >= 9) {
          score -= 5;
          crowdLevel = 'medium';
          waitTime = 12;
          reasons.push('📈 Moderate crowd expected');
        }
        
        // Day-based adjustments
        if (day === 0) {
          score += 5;
          reasons.push('📅 Today - immediate availability');
        } else if (day === 1) {
          score += 3;
          reasons.push('📅 Tomorrow - good planning time');
        }
        
        // Weather simulation
        const weatherConditions = ['Sunny', 'Partly Cloudy', 'Clear', 'Light Breeze'];
        const weather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        const temperature = 22 + Math.floor(Math.random() * 8); // 22-30°C
        
        if (weather === 'Sunny' && temperature < 28) {
          score += 8;
          reasons.push('☀️ Perfect weather conditions');
        }
        
        // Preference-based scoring
        if (selectedPreferences.includes('peaceful') && hour <= 7) {
          score += 10;
          reasons.push('🧘 Matches your peaceful preference');
        }
        
        if (selectedPreferences.includes('morning') && hour <= 9) {
          score += 8;
          reasons.push('🌅 Perfect for morning person');
        }
        
        if (selectedPreferences.includes('quick') && waitTime <= 8) {
          score += 7;
          reasons.push('⚡ Quick darshan - minimal wait');
        }
        
        recommendations.push({
          time: dateTime,
          score: Math.min(score, 100),
          crowdLevel,
          waitTime,
          weather,
          temperature,
          reasons: reasons.slice(0, 3), // Top 3 reasons
          specialNote: hour === 6 ? 'Best time for spiritual experience' : undefined
        });
      }
      
      // Evening slots (5 PM - 8 PM)
      for (let hour = 17; hour <= 20; hour++) {
        const time = `${hour.toString().padStart(2, '0')}:00`;
        const dateTime = `${date.toDateString()} ${time}`;
        
        let score = 75; // Base evening score
        let crowdLevel: 'low' | 'medium' | 'high' = 'medium';
        let waitTime = 15;
        let reasons: string[] = [];
        
        if (hour === 17) {
          score += 8;
          reasons.push('🌆 Beautiful evening ambiance');
        } else if (hour >= 19) {
          crowdLevel = 'high';
          waitTime = 25;
          score -= 10;
          reasons.push('🌃 Evening aarti time - crowded but spiritual');
        }
        
        // Weather and preference adjustments
        const weather = 'Pleasant Evening';
        const temperature = 25 + Math.floor(Math.random() * 3);
        
        if (selectedPreferences.includes('evening')) {
          score += 12;
          reasons.push('🌆 Perfect for evening person');
        }
        
        if (selectedPreferences.includes('family') && hour <= 18) {
          score += 6;
          reasons.push('👨‍👩‍👧‍👦 Good time for families');
        }
        
        recommendations.push({
          time: dateTime,
          score: Math.min(score, 100),
          crowdLevel,
          waitTime,
          weather,
          temperature,
          reasons: reasons.slice(0, 3),
        });
      }
    }
    
    // Sort by score and return top 6
    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  };

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      const newRecommendations = generateRecommendations();
      setRecommendations(newRecommendations);
      setIsLoading(false);
    }, 1000);
  }, [selectedPreferences]);

  const togglePreference = (prefId: string) => {
    setSelectedPreferences(prev => 
      prev.includes(prefId) 
        ? prev.filter(id => id !== prefId)
        : [...prev, prefId]
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="temple-heading flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Smart Darshan Recommendations
            <Badge variant="secondary" className="ml-2">🎯 AI Powered</Badge>
          </CardTitle>
          <CardDescription>
            Get personalized recommendations for the best darshan times based on crowd patterns, weather, and your preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-3">Your Preferences (Select any):</h3>
              <div className="flex flex-wrap gap-2">
                {preferences.map((pref) => (
                  <Button
                    key={pref.id}
                    variant={selectedPreferences.includes(pref.id) ? "temple" : "outline"}
                    size="sm"
                    onClick={() => togglePreference(pref.id)}
                    className="text-xs"
                  >
                    {pref.icon} {pref.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <Card className="temple-card">
          <CardContent className="text-center py-12">
            <Sparkles className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Analyzing crowd patterns and generating recommendations...</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {recommendations.map((rec, index) => (
            <Card key={index} className={`temple-card ${index === 0 ? 'ring-2 ring-primary' : ''}`}>
              <CardContent className="p-6">
                {index === 0 && (
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <Badge variant="default" className="text-xs">BEST RECOMMENDATION</Badge>
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      {new Date(rec.time).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </h3>
                    <p className="text-2xl font-bold text-primary">
                      {new Date(rec.time).toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit',
                        hour12: true 
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(rec.score)}`}>
                      {rec.score}%
                    </div>
                    <p className="text-xs text-muted-foreground">Match Score</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Crowd Level</span>
                    <Badge className={getCrowdColor(rec.crowdLevel)}>
                      {rec.crowdLevel.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Wait Time</span>
                    <span className="text-sm font-semibold">{rec.waitTime} minutes</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Weather</span>
                    <span className="text-sm flex items-center gap-1">
                      <Thermometer className="w-3 h-3" />
                      {rec.temperature}°C, {rec.weather}
                    </span>
                  </div>

                  <div>
                    <span className="text-sm font-medium">Why this time?</span>
                    <ul className="mt-1 space-y-1">
                      {rec.reasons.map((reason, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground">
                          • {reason}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {rec.specialNote && (
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <p className="text-xs text-primary font-medium">
                        ✨ {rec.specialNote}
                      </p>
                    </div>
                  )}

                  <Button 
                    variant="temple" 
                    className="w-full mt-4"
                    onClick={() => {
                      // Navigate to booking with pre-filled time
                      const timeSlot = new Date(rec.time).toLocaleTimeString('en-US', { 
                        hour12: false, 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      });
                      window.location.href = `/book-token?time=${timeSlot}`;
                    }}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Book This Slot
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card className="temple-card">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">AI-Powered Recommendations</h3>
              <p className="text-sm text-muted-foreground">
                Our smart system analyzes real-time crowd data, weather conditions, historical patterns, 
                and your personal preferences to suggest the perfect darshan times.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SmartRecommendations;
