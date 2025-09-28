import React from 'react';
import { Badge } from '@/components/ui/badge';
import { CrowdStatus } from '@/lib/api';

interface TempleMapProps {
  crowdData: CrowdStatus | null;
  getStatusColor: (level: 'low' | 'medium' | 'high') => string;
}

const TempleMap: React.FC<TempleMapProps> = ({ crowdData, getStatusColor }) => {
  return (
    <div className="relative h-80 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg border-2 border-orange-200 overflow-hidden">
      {/* Temple Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-100 to-orange-200 opacity-30"></div>
      
      {/* Temple Structure - Tirupati Style */}
      <svg viewBox="0 0 400 320" className="w-full h-full absolute inset-0">
        {/* Main Temple Building */}
        <rect x="150" y="120" width="100" height="80" fill="#8B4513" stroke="#654321" strokeWidth="2" />
        
        {/* Temple Dome */}
        <ellipse cx="200" cy="120" rx="60" ry="30" fill="#DAA520" stroke="#B8860B" strokeWidth="2" />
        
        {/* Temple Spire */}
        <polygon points="200,90 180,120 220,120" fill="#FFD700" stroke="#FFA500" strokeWidth="2" />
        
        {/* Entrance Steps */}
        <rect x="170" y="200" width="60" height="15" fill="#696969" stroke="#555" strokeWidth="1" />
        <rect x="165" y="215" width="70" height="15" fill="#696969" stroke="#555" strokeWidth="1" />
        <rect x="160" y="230" width="80" height="15" fill="#696969" stroke="#555" strokeWidth="1" />
        
        {/* Side Buildings */}
        <rect x="80" y="140" width="60" height="60" fill="#CD853F" stroke="#A0522D" strokeWidth="2" />
        <rect x="260" y="140" width="60" height="60" fill="#CD853F" stroke="#A0522D" strokeWidth="2" />
        
        {/* Pillars */}
        <rect x="185" y="150" width="8" height="50" fill="#8B4513" />
        <rect x="207" y="150" width="8" height="50" fill="#8B4513" />
        
        {/* Trees around temple */}
        <circle cx="50" cy="180" r="20" fill="#228B22" />
        <circle cx="350" cy="180" r="20" fill="#228B22" />
        <circle cx="100" cy="280" r="15" fill="#228B22" />
        <circle cx="300" cy="280" r="15" fill="#228B22" />
        
        {/* Pathways */}
        <path d="M 0 250 Q 200 240 400 250" stroke="#D2B48C" strokeWidth="8" fill="none" />
        <path d="M 200 250 L 200 300" stroke="#D2B48C" strokeWidth="6" fill="none" />
      </svg>
      
      {/* Area Labels and Crowd Status */}
      
      {/* Gate 1 - Main Entrance */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <Badge className={getStatusColor(crowdData?.gate1.level || 'low')}>
          Main Gate: {crowdData?.gate1.count || 0} people
        </Badge>
      </div>
      
      {/* Gate 2 - Side Entrance */}
      <div className="absolute top-4 left-4">
        <Badge className={getStatusColor(crowdData?.gate2.level || 'low')}>
          Side Gate: {crowdData?.gate2.count || 0}
        </Badge>
      </div>
      
      {/* Hall - Waiting Area */}
      <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
        <Badge className={getStatusColor(crowdData?.hall.level || 'low')}>
          Hall: {crowdData?.hall.count || 0}
        </Badge>
      </div>
      
      {/* Sanctum - Inner Temple */}
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2">
        <Badge className={getStatusColor(crowdData?.sanctum.level || 'low')}>
          Sanctum: {crowdData?.sanctum.count || 0}
        </Badge>
      </div>
      
      {/* Temple Name */}
      <div className="absolute top-2 right-4">
        <div className="bg-white/90 px-3 py-1 rounded-lg shadow-md">
          <h3 className="text-sm font-bold text-orange-800">Sri Venkateswara Temple</h3>
          <p className="text-xs text-orange-600">Tirupati Style Layout</p>
        </div>
      </div>
      
      {/* Legend */}
      <div className="absolute bottom-2 right-2 bg-white/90 p-2 rounded-lg shadow-md">
        <div className="text-xs space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success rounded"></div>
            <span>Low Crowd</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-warning rounded"></div>
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-destructive rounded"></div>
            <span>High Crowd</span>
          </div>
        </div>
      </div>
      
      {/* Animated Elements for Live Feel */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating particles for ambiance */}
        <div className="absolute top-10 left-10 w-1 h-1 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-20 w-1 h-1 bg-yellow-400 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-20 left-20 w-1 h-1 bg-yellow-400 rounded-full animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};

export default TempleMap;
