import React from 'react';
import ServiceCard from '../services/ServiceCard';
import ServiceInterface from '../services/ServicesInterface';

const WordPressTab = ({ data }) => {
  const services = data.services;
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <ServiceCard service={services[0]}>
        <ServiceInterface imageType={services[0].image} />
      </ServiceCard>

      <ServiceCard service={services[1]} showRecommended>
        <ServiceInterface imageType={services[1].image} />
      </ServiceCard>
    </div>
  );
};

export default WordPressTab;