// 📊 Personal Pilgrimage Analytics Dashboard - WOW Feature!
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Calendar, Clock, Heart, Star, Trophy, Phone, User, MapPin, Gift } from 'lucide-react';

interface PilgrimageStats {
  totalVisits: number;
  totalDuration: number;
  favoriteTime: string;
  longestStreak: number;
  currentStreak: number;
  averageWaitTime: number;
  totalDonations: number;
  spiritualLevel: number;
  achievements: string[];
  monthlyVisits: { month: string; visits: number }[];
  timePreferences: { time: string; count: number }[];
}

const PilgrimageAnalytics: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [stats, setStats] = useState<PilgrimageStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showStats, setShowStats] = useState(false);

  // Mock data generation based on phone number
  const generateStats = (phoneNumber: string): PilgrimageStats => {
    const seed = phoneNumber.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const random = (min: number, max: number) => Math.floor((seed * 9301 + 49297) % 233280 / 233280 * (max - min + 1)) + min;
    
    const totalVisits = random(5, 50);
    const currentYear = new Date().getFullYear();
    
    return {
      totalVisits,
      totalDuration: random(totalVisits * 30, totalVisits * 120), // minutes
      favoriteTime: ['06:00 AM', '07:00 AM', '08:00 AM', '06:00 PM', '07:00 PM'][random(0, 4)],
      longestStreak: random(3, 15),
      currentStreak: random(0, 7),
      averageWaitTime: random(5, 25),
      totalDonations: random(500, 5000),
      spiritualLevel: Math.min(random(totalVisits * 2, totalVisits * 4), 100),
      achievements: [
        'Early Bird 🌅',
        'Devotee 🙏',
        'Regular Visitor 📅',
        'Generous Heart 💝',
        'Peaceful Soul 🧘'
      ].slice(0, random(2, 5)),
      monthlyVisits: [
        { month: 'Jan', visits: random(0, 8) },
        { month: 'Feb', visits: random(0, 8) },
        { month: 'Mar', visits: random(0, 8) },
        { month: 'Apr', visits: random(0, 8) },
        { month: 'May', visits: random(0, 8) },
        { month: 'Jun', visits: random(0, 8) },
        { month: 'Jul', visits: random(0, 8) },
        { month: 'Aug', visits: random(0, 8) },
        { month: 'Sep', visits: random(0, 8) },
        { month: 'Oct', visits: random(0, 8) },
        { month: 'Nov', visits: random(0, 8) },
        { month: 'Dec', visits: random(0, 8) },
      ],
      timePreferences: [
        { time: 'Morning (6-9 AM)', count: random(0, totalVisits/2) },
        { time: 'Mid-Day (10-2 PM)', count: random(0, totalVisits/3) },
        { time: 'Evening (5-8 PM)', count: random(0, totalVisits/2) },
      ]
    };
  };

  const handleAnalyze = async () => {
    if (!phone.trim()) return;
    
    setIsLoading(true);
    setTimeout(() => {
      const generatedStats = generateStats(phone);
      setStats(generatedStats);
      setShowStats(true);
      setIsLoading(false);
    }, 2000);
  };

  const getSpiritualLevelText = (level: number) => {
    if (level >= 90) return { text: 'Enlightened Soul', color: 'text-purple-600', emoji: '🌟' };
    if (level >= 75) return { text: 'Devoted Pilgrim', color: 'text-blue-600', emoji: '🙏' };
    if (level >= 50) return { text: 'Regular Devotee', color: 'text-green-600', emoji: '🕉️' };
    if (level >= 25) return { text: 'Growing Faith', color: 'text-yellow-600', emoji: '🌱' };
    return { text: 'New Pilgrim', color: 'text-gray-600', emoji: '👶' };
  };

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c'];

  if (!showStats) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="temple-heading flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Personal Pilgrimage Analytics
              <Badge variant="secondary" className="ml-2">📊 AI Insights</Badge>
            </CardTitle>
            <CardDescription>
              Discover your spiritual journey with personalized analytics and insights
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Enter Your Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="temple-transition"
                />
              </div>
              
              <Button 
                onClick={handleAnalyze}
                disabled={!phone.trim() || isLoading}
                variant="temple"
                className="w-full"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                    Analyzing Your Journey...
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Analyze My Pilgrimage Journey
                  </>
                )}
              </Button>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <h3 className="font-semibold mb-2">What You'll Discover:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• 📈 Your visit patterns and frequency</li>
                <li>• ⏰ Preferred darshan times</li>
                <li>• 🏆 Spiritual achievements and milestones</li>
                <li>• 💝 Donation history and impact</li>
                <li>• 🎯 Personalized recommendations</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!stats) return null;

  const spiritualLevel = getSpiritualLevelText(stats.spiritualLevel);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="temple-card">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary">{stats.totalVisits}</div>
            <p className="text-sm text-muted-foreground">Total Visits</p>
          </CardContent>
        </Card>
        
        <Card className="temple-card">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">{Math.floor(stats.totalDuration / 60)}h {stats.totalDuration % 60}m</div>
            <p className="text-sm text-muted-foreground">Total Time</p>
          </CardContent>
        </Card>
        
        <Card className="temple-card">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600">{stats.currentStreak}</div>
            <p className="text-sm text-muted-foreground">Current Streak</p>
          </CardContent>
        </Card>
        
        <Card className="temple-card">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">₹{stats.totalDonations}</div>
            <p className="text-sm text-muted-foreground">Total Donations</p>
          </CardContent>
        </Card>
      </div>

      {/* Spiritual Level */}
      <Card className="temple-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">Spiritual Level</h3>
              <p className="text-sm text-muted-foreground">Based on your pilgrimage journey</p>
            </div>
            <div className="text-right">
              <div className={`text-xl font-bold ${spiritualLevel.color}`}>
                {spiritualLevel.emoji} {spiritualLevel.text}
              </div>
              <p className="text-sm text-muted-foreground">{stats.spiritualLevel}% Complete</p>
            </div>
          </div>
          <Progress value={stats.spiritualLevel} className="h-3" />
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Monthly Visit Pattern
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.monthlyVisits}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="visits" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Time Preferences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={stats.timePreferences}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ time, percent }) => `${time}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={60}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {stats.timePreferences.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Spiritual Achievements
          </CardTitle>
          <CardDescription>
            Milestones you've unlocked on your pilgrimage journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {stats.achievements.map((achievement, index) => (
              <Badge key={index} variant="secondary" className="text-sm py-2 px-4">
                {achievement}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card className="temple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5" />
            Personal Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800">Favorite Time</h4>
              <p className="text-blue-600">{stats.favoriteTime}</p>
              <p className="text-xs text-blue-500 mt-1">You prefer this time for darshan</p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800">Average Wait</h4>
              <p className="text-green-600">{stats.averageWaitTime} minutes</p>
              <p className="text-xs text-green-500 mt-1">Your typical waiting time</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-800">Longest Streak</h4>
              <p className="text-purple-600">{stats.longestStreak} days</p>
              <p className="text-xs text-purple-500 mt-1">Your best consecutive visit record</p>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-orange-800">Devotion Score</h4>
              <p className="text-orange-600">{Math.floor(stats.totalVisits * 1.5 + stats.totalDonations / 100)}</p>
              <p className="text-xs text-orange-500 mt-1">Based on visits and contributions</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        <Button variant="temple" onClick={() => window.location.href = '/book-token'}>
          <Calendar className="w-4 h-4 mr-2" />
          Book Next Visit
        </Button>
        <Button variant="outline" onClick={() => setShowStats(false)}>
          <User className="w-4 h-4 mr-2" />
          Check Another Number
        </Button>
      </div>
    </div>
  );
};

export default PilgrimageAnalytics;
