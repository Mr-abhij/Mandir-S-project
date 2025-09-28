// 🤖 AI Temple Assistant Chatbot - WOW Feature!
import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, User, Send, Sparkles, Clock, MapPin, Phone, Heart, Volume2 } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const TempleAssistantBot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: '🙏 Namaste! I\'m your AI Temple Assistant. I can help you with temple timings, rituals, directions, offerings, and spiritual guidance. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Temple knowledge base
  const templeKnowledge = {
    timings: {
      keywords: ['timing', 'time', 'open', 'close', 'hours', 'schedule'],
      response: '🕐 Temple Timings:\n• Morning: 5:00 AM - 12:00 PM\n• Evening: 4:00 PM - 9:00 PM\n• Special Darshan: 6:00 AM - 7:00 AM (VIP)\n• Aarti Times: 6:30 AM, 12:00 PM, 7:00 PM'
    },
    offerings: {
      keywords: ['offering', 'prasad', 'donation', 'seva', 'puja', 'ritual'],
      response: '🌺 Temple Offerings:\n• Flower Garlands: ₹50-200\n• Coconut & Fruits: ₹100\n• Special Abhishek: ₹500\n• Anna Prasad: ₹25 per person\n• Archana: ₹51\n• All offerings are blessed by the deity'
    },
    directions: {
      keywords: ['direction', 'location', 'address', 'reach', 'transport', 'bus', 'train'],
      response: '🗺️ How to Reach:\n• Address: Sacred Temple Complex, Temple Road\n• By Bus: Routes 101, 205, 309\n• By Train: Temple Junction (2 km)\n• By Car: Parking available (₹20/day)\n• Auto/Taxi: Available 24/7'
    },
    rules: {
      keywords: ['rule', 'dress', 'code', 'allowed', 'prohibited', 'mobile', 'camera'],
      response: '📋 Temple Guidelines:\n• Dress Code: Traditional/Modest clothing\n• Remove footwear at entrance\n• Mobile phones allowed (silent mode)\n• Photography: Allowed in outer areas only\n• No leather items inside\n• Maintain silence in sanctum'
    },
    festivals: {
      keywords: ['festival', 'celebration', 'event', 'special', 'occasion'],
      response: '🎉 Upcoming Festivals:\n• Maha Shivaratri: Special night prayers\n• Diwali: Grand celebration with lights\n• Navratri: 9-day festival with cultural programs\n• Monthly Ekadashi: Special fasting day\n• Check our calendar for exact dates!'
    },
    spiritual: {
      keywords: ['blessing', 'prayer', 'spiritual', 'peace', 'meditation', 'mantra'],
      response: '🕉️ Spiritual Guidance:\n• Start with "Om Namah Shivaya" mantra\n• Best meditation time: Early morning\n• Offer water to Shiva Linga for blessings\n• Circumambulate (pradakshina) 3 times\n• Seek inner peace through devotion\n• "Faith moves mountains" 🙏'
    },
    facilities: {
      keywords: ['facility', 'amenity', 'toilet', 'water', 'food', 'rest', 'wheelchair'],
      response: '🏛️ Temple Facilities:\n• Clean restrooms available\n• Drinking water stations\n• Prasad counter\n• Rest areas with seating\n• Wheelchair accessibility\n• First aid station\n• Lost & found counter'
    },
    contact: {
      keywords: ['contact', 'phone', 'help', 'emergency', 'support'],
      response: '📞 Contact Information:\n• Temple Office: +91-XXXX-XXXXXX\n• Emergency: +91-XXXX-XXXXXX\n• WhatsApp Support: +91-XXXX-XXXXXX\n• Email: info@templemanagement.org\n• 24/7 Help Desk available'
    }
  };

  const quickQuestions = [
    "What are the temple timings?",
    "How to reach the temple?",
    "What offerings can I make?",
    "Temple dress code?",
    "Upcoming festivals?",
    "Spiritual guidance"
  ];

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Check for greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('namaste')) {
      return '🙏 Namaste! Welcome to our sacred temple. I\'m here to guide you on your spiritual journey. What would you like to know?';
    }
    
    // Check for thanks
    if (message.includes('thank') || message.includes('thanks')) {
      return '🙏 You\'re most welcome! May the divine bless you. Feel free to ask anything else about the temple. Om Shanti! ✨';
    }
    
    // Search knowledge base
    for (const [category, data] of Object.entries(templeKnowledge)) {
      if (data.keywords.some(keyword => message.includes(keyword))) {
        return data.response;
      }
    }
    
    // Default response with suggestions
    return `🤔 I understand you're asking about "${userMessage}". While I may not have specific information about that, I can help you with:

🕐 Temple timings and schedules
🌺 Offerings and rituals  
🗺️ Directions and transport
📋 Temple rules and guidelines
🎉 Festivals and events
🕉️ Spiritual guidance
🏛️ Facilities and amenities
📞 Contact information

Please ask me about any of these topics! 🙏`;
  };

  const speakMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text.replace(/[🕐🌺🗺️📋🎉🕉️🏛️📞🙏✨]/g, ''));
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.lang = 'en-IN';
      speechSynthesis.speak(utterance);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = getAIResponse(inputMessage);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // 1-2 seconds delay
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="temple-card h-[600px] flex flex-col">
        <CardHeader className="pb-4">
          <CardTitle className="temple-heading flex items-center gap-2">
            <Bot className="w-6 h-6" />
            AI Temple Assistant
            <Badge variant="secondary" className="ml-2">🤖 Smart AI</Badge>
          </CardTitle>
          <CardDescription>
            Get instant answers about temple timings, rituals, directions, and spiritual guidance
          </CardDescription>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col space-y-4">
          {/* Quick Questions */}
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleQuickQuestion(question)}
                className="text-xs"
              >
                {question}
              </Button>
            ))}
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.type === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.type === 'user'
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : 'bg-muted'
                    }`}
                  >
                    <div className="whitespace-pre-line text-sm">
                      {message.content}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="text-xs opacity-70">
                        {message.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                      {message.type === 'bot' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => speakMessage(message.content)}
                          className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
                        >
                          <Volume2 className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>

                  {message.type === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-accent-foreground" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="flex gap-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about temple timings, rituals, directions..."
              className="flex-1"
              disabled={isTyping}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              variant="temple"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TempleAssistantBot;
