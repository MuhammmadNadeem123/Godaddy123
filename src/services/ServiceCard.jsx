import React from 'react';
import Card from '../component/Ul/Card';
import Button from '../component/Ul/Button';

const ServiceCard = ({ 
  service, 
  children, 
  className = '',
  showRecommended = false 
}) => {
  return (
    <Card 
      bgColor={service.bgColor} 
      className={`relative ${className}`}
    >
      {/* Recommended Badge */}
      {showRecommended && service.recommended && (
        <div className="absolute top-4 left-4 bg-teal-500 text-white text-xs px-2 py-1 rounded font-medium">
          RECOMMENDED
        </div>
      )}
      
      {/* Visual Element */}
      <div className="mb-6">
        {children}
      </div>
      
      {/* Content */}
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          {service.title}
        </h2>
        <div className="text-xl font-bold text-gray-900 mb-4">
          {service.price}
        </div>
        <p className="text-gray-700 mb-6 text-sm sm:text-base">
          {service.description}
        </p>
        <Button onClick={() => console.log(`Clicked ${service.title}`)}>
          {service.buttonText}
        </Button>
      </div>
    </Card>
  );
};

export default ServiceCard;