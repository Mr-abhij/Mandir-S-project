import React from 'react';
import Navigation from '@/components/layout/Navigation';
import SmartRecommendations from '@/components/pilgrim/SmartRecommendations';

const SmartRecommendationsPage = () => {
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Navigation userType="pilgrim" />
        </div>
        <div className="lg:col-span-3">
          <SmartRecommendations />
        </div>
      </div>
    </div>
  );
};

export default SmartRecommendationsPage;
