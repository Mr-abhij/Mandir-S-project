import React from 'react';
import Navigation from '@/components/layout/Navigation';
import CrowdStatus from '@/components/pilgrim/CrowdStatus';

const CrowdStatusPage = () => {
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Navigation userType="pilgrim" />
        </div>
        <div className="lg:col-span-3">
          <CrowdStatus />
        </div>
      </div>
    </div>
  );
};

export default CrowdStatusPage;