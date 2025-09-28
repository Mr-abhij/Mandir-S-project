import React from 'react';
import Navigation from '@/components/layout/Navigation';
import PilgrimageAnalytics from '@/components/pilgrim/PilgrimageAnalytics';

const PilgrimageAnalyticsPage = () => {
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Navigation userType="pilgrim" />
        </div>
        <div className="lg:col-span-3">
          <PilgrimageAnalytics />
        </div>
      </div>
    </div>
  );
};

export default PilgrimageAnalyticsPage;
