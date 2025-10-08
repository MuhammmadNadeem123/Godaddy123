import React from 'react';
import ServiceCard from '../services/ServiceCard';
import ServiceInterface from '../services/ServicesInterface';

const RecommendedTab = ({ data }) => {
  const services = data.services;
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Professional Email - Takes up 2 columns */}
      <div className="lg:col-span-2">
        <ServiceCard service={services[0]}>
          <ServiceInterface imageType={services[0].image} />
        </ServiceCard>
      </div>

      {/* Right Column - Websites and Hosting */}
      <div className="space-y-6">
        <ServiceCard service={services[1]}>
          <ServiceInterface imageType={services[1].image} />
        </ServiceCard>

        <ServiceCard service={services[2]}>
          <ServiceInterface imageType={services[2].image} />
        </ServiceCard>
      </div>
    </div>
  );
};

export default RecommendedTab;