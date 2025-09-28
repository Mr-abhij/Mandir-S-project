import React from 'react';
import Navigation from '@/components/layout/Navigation';
import PilgrimEngagementHub from '@/components/pilgrim/PilgrimEngagementHub';

const PilgrimEngagementPage: React.FC = () => {
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Navigation userType="pilgrim" />
        </div>
        <div className="lg:col-span-3">
          <PilgrimEngagementHub />
        </div>
      </div>
    </div>
  );
};

export default PilgrimEngagementPage;
