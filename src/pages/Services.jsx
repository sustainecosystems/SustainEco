import React from 'react';
import ServicesGlance from '../components/ServicesGlance';
import CoreServicesSection from '../components/CoreService';
import EngagementModels from '../components/EngagementModels';

const Services = () => {
  return (
    <div className="pt-20">
      <ServicesGlance />
      <CoreServicesSection />
      <EngagementModels />
    </div>
  );
};

export default Services;
