// // Live Crowd Status Component
// import React, { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Progress } from '@/components/ui/progress';
// import { api, CrowdStatus as CrowdStatusType } from '@/lib/api';
// import { Users, Clock, MapPin, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

// const CrowdStatus: React.FC = () => {
//   const [crowdData, setCrowdData] = useState<CrowdStatusType | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

//   const fetchCrowdStatus = async () => {
//     setIsLoading(true);
//     try {
//       const data = await api.getCrowdStatus();
//       setCrowdData(data);
//       setLastUpdated(new Date());
//     } catch (error) {
//       console.error('Failed to fetch crowd status:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCrowdStatus();
    
//     // Auto-refresh every 30 seconds
//     const interval = setInterval(fetchCrowdStatus, 30000);
//     return () => clearInterval(interval);
//   }, []);

//   const getStatusColor = (level: 'low' | 'medium' | 'high') => {
//     switch (level) {
//       case 'low':
//         return 'bg-success text-success-foreground';
//       case 'medium':
//         return 'bg-warning text-warning-foreground';
//       case 'high':
//         return 'bg-destructive text-destructive-foreground';
//     }
//   };

//   const getProgressValue = (count: number) => {
//     // Assuming max capacity of 100 for visualization
//     return Math.min((count / 100) * 100, 100);
//   };

//   const areas = [
//     { key: 'gate1', name: 'Gate 1 - Main Entrance', icon: MapPin },
//     { key: 'gate2', name: 'Gate 2 - Side Entrance', icon: MapPin },
//     { key: 'hall', name: 'Main Hall', icon: Users },
//     { key: 'sanctum', name: 'Inner Sanctum', icon: Users },
//   ];

//   if (isLoading && !crowdData) {
//     return (
//       <div className="max-w-4xl mx-auto">
//         <Card className="temple-card">
//           <CardContent className="text-center py-12">
//             <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
//             <p className="text-muted-foreground">Loading live crowd data...</p>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto space-y-6">
//       <Card className="temple-card">
//         <CardHeader>
//           <div className="flex items-center justify-between">
//             <div>
//               <CardTitle className="temple-heading flex items-center gap-2">
//                 <Users className="w-6 h-6" />
//                 Live Crowd Status
//               </CardTitle>
//               <CardDescription>
//                 Real-time temple occupancy and wait times
//               </CardDescription>
//             </div>
//             <div className="flex items-center gap-4">
//               <div className="text-right">
//                 <p className="text-sm text-muted-foreground">Last updated</p>
//                 <p className="text-sm font-medium">{lastUpdated.toLocaleTimeString()}</p>
//               </div>
//               <Button 
//                 variant="outline" 
//                 size="sm"
//                 onClick={fetchCrowdStatus}
//                 disabled={isLoading}
//               >
//                 <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//       </Card>

//       {crowdData && (
//         <>
//           {/* Overall Status */}
//           <Card className="temple-card">
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h3 className="text-lg font-semibold mb-2">Overall Temple Status</h3>
//                   <p className="text-muted-foreground">Current crowd density level</p>
//                 </div>
//                 <Badge className={`${getStatusColor(crowdData.overall)} text-lg px-4 py-2`}>
//                   {crowdData.overall.toUpperCase()}
//                 </Badge>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Area-wise Status */}
//           <div className="grid md:grid-cols-2 gap-6">
//             {areas.map((area) => {
//               const areaData = crowdData[area.key as keyof CrowdStatusType] as any;
//               const Icon = area.icon;
              
//               return (
//                 <Card key={area.key} className="temple-card">
//                   <CardContent className="p-6">
//                     <div className="flex items-start justify-between mb-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 temple-gradient rounded-lg flex items-center justify-center">
//                           <Icon className="w-5 h-5 text-primary-foreground" />
//                         </div>
//                         <div>
//                           <h3 className="font-semibold">{area.name}</h3>
//                           <p className="text-sm text-muted-foreground">
//                             {areaData.count} people present
//                           </p>
//                         </div>
//                       </div>
//                       <Badge className={getStatusColor(areaData.level)}>
//                         {areaData.level}
//                       </Badge>
//                     </div>
                    
//                     <div className="space-y-3">
//                       <div>
//                         <div className="flex justify-between text-sm mb-1">
//                           <span>Occupancy</span>
//                           <span>{areaData.count}/100</span>
//                         </div>
//                         <Progress 
//                           value={getProgressValue(areaData.count)} 
//                           className="h-2"
//                         />
//                       </div>
                      
//                       <div className="flex items-center justify-between pt-2 border-t border-border">
//                         <div className="flex items-center gap-2">
//                           <Clock className="w-4 h-4 text-muted-foreground" />
//                           <span className="text-sm font-medium">Wait Time</span>
//                         </div>
//                         <div className="flex items-center gap-1">
//                           <span className="text-lg font-bold text-primary">
//                             {areaData.waitTime}
//                           </span>
//                           <span className="text-sm text-muted-foreground">mins</span>
//                           {areaData.waitTime < 15 ? (
//                             <TrendingDown className="w-4 h-4 text-success ml-1" />
//                           ) : (
//                             <TrendingUp className="w-4 h-4 text-warning ml-1" />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </div>

//           {/* Recommendations */}
//           <Card className="temple-card">
//             <CardContent className="p-6">
//               <h3 className="font-semibold mb-4 flex items-center gap-2">
//                 <TrendingUp className="w-5 h-5 text-primary" />
//                 Smart Recommendations
//               </h3>
//               <div className="grid gap-3">
//                 {crowdData.gate2.waitTime < crowdData.gate1.waitTime && (
//                   <div className="p-3 rounded-lg bg-success/10 border border-success/20">
//                     <p className="text-sm font-medium text-success-foreground">
//                       💡 Gate 2 has shorter wait times ({crowdData.gate2.waitTime} mins vs {crowdData.gate1.waitTime} mins)
//                     </p>
//                   </div>
//                 )}
//                 {crowdData.overall === 'high' && (
//                   <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
//                     <p className="text-sm font-medium text-warning-foreground">
//                       ⏰ Consider visiting during early morning or late evening for better experience
//                     </p>
//                   </div>
//                 )}
//                 {crowdData.sanctum.level === 'low' && (
//                   <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
//                     <p className="text-sm font-medium text-primary">
//                       🙏 Perfect time for peaceful darshan at the Inner Sanctum
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </CardContent>
//           </Card>
//         </>
//       )}
//     </div>
//   );
// };

// export default CrowdStatus;


// Live Crowd Status Component
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { api, CrowdStatus as CrowdStatusType } from '@/lib/api';
import { Users, Clock, MapPin, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

const CrowdStatus: React.FC = () => {
  const [crowdData, setCrowdData] = useState<CrowdStatusType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchCrowdStatus = async () => {
    setIsLoading(true);
    try {
      const data = await api.getCrowdStatus();
      const defaultData: CrowdStatusType = {
        overall: 'low',
        gate1: { count: 0, level: 'low', waitTime: 0 },
        gate2: { count: 0, level: 'low', waitTime: 0 },
        hall: { count: 0, level: 'low', waitTime: 0 },
        sanctum: { count: 0, level: 'low', waitTime: 0 },
        lastUpdated: new Date().toISOString(), // ✅ include lastUpdated
      };
      setCrowdData(data || defaultData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch crowd status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCrowdStatus();
    const interval = setInterval(fetchCrowdStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (level: 'low' | 'medium' | 'high' | string) => {
    switch (level) {
      case 'low':
        return 'bg-success text-success-foreground';
      case 'medium':
        return 'bg-warning text-warning-foreground';
      case 'high':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getProgressValue = (count?: number) => {
    if (!count || count <= 0) return 0;
    return Math.min((count / 100) * 100, 100);
  };

  const areas = [
    { key: 'gate1', name: 'Gate 1 - Main Entrance', icon: MapPin },
    { key: 'gate2', name: 'Gate 2 - Side Entrance', icon: MapPin },
    { key: 'hall', name: 'Main Hall', icon: Users },
    { key: 'sanctum', name: 'Inner Sanctum', icon: Users },
  ];

  if (isLoading && !crowdData) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="temple-card">
          <CardContent className="text-center py-12">
            <RefreshCw className="w-8 h-8 mx-auto animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Loading live crowd data...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="temple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="temple-heading flex items-center gap-2">
                <Users className="w-6 h-6" />
                Live Crowd Status
              </CardTitle>
              <CardDescription>
                Real-time temple occupancy and wait times
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last updated</p>
                <p className="text-sm font-medium">{lastUpdated.toLocaleTimeString()}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={fetchCrowdStatus}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {crowdData && (
        <>
          {/* Overall Status */}
          <Card className="temple-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Overall Temple Status</h3>
                  <p className="text-muted-foreground">Current crowd density level</p>
                </div>
                <Badge className={`${getStatusColor(crowdData.overall)} text-lg px-4 py-2`}>
                  {crowdData.overall?.toUpperCase() || 'N/A'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Area-wise Status */}
          <div className="grid md:grid-cols-2 gap-6">
            {areas.map((area) => {
              const areaData = (crowdData[area.key as keyof CrowdStatusType] as any) || {};
              const Icon = area.icon;
              
              return (
                <Card key={area.key} className="temple-card">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 temple-gradient rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{area.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {areaData.count || 0} people present
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(areaData.level)}>
                        {areaData.level || 'N/A'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Occupancy</span>
                          <span>{areaData.count || 0}/100</span>
                        </div>
                        <Progress 
                          value={getProgressValue(areaData.count)} 
                          className={`h-2 ${areaData.count && areaData.count > 0 ? '' : 'bg-gray-200'}`}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Wait Time</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-lg font-bold text-primary">
                            {areaData.waitTime || 0}
                          </span>
                          <span className="text-sm text-muted-foreground">mins</span>
                          {(areaData.waitTime || 0) < 15 ? (
                            <TrendingDown className="w-4 h-4 text-success ml-1" />
                          ) : (
                            <TrendingUp className="w-4 h-4 text-warning ml-1" />
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Recommendations */}
          <Card className="temple-card">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Smart Recommendations
              </h3>
              <div className="grid gap-3">
                {crowdData.gate2?.waitTime < crowdData.gate1?.waitTime && (
                  <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                    <p className="text-sm font-medium text-success-foreground">
                      💡 Gate 2 has shorter wait times ({crowdData.gate2?.waitTime || 0} mins vs {crowdData.gate1?.waitTime || 0} mins)
                    </p>
                  </div>
                )}
                {crowdData.overall === 'high' && (
                  <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                    <p className="text-sm font-medium text-warning-foreground">
                      ⏰ Consider visiting during early morning or late evening for better experience
                    </p>
                  </div>
                )}
                {crowdData.sanctum?.level === 'low' && (
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm font-medium text-primary">
                      🙏 Perfect time for peaceful darshan at the Inner Sanctum
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default CrowdStatus;

