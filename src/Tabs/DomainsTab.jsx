import React from 'react';
import Card from '../component/Ul/Card';
import SearchBar from '../component/Ul/Card';
import Button from '../component/Ul/Button';

const DomainsTab = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Panel - Domain Search */}
      <Card 
        bgColor="bg-gradient-to-br from-cyan-100 to-teal-100" 
        className="relative overflow-hidden"
      >
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar placeholder={data.searchPlaceholder} />
        </div>

        {/* Domain Suggestions */}
        <div className="space-y-3 mb-6">
          {data.suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 bg-white rounded-lg shadow-sm ${
                suggestion.available ? 'border-2 border-green-200' : 'opacity-60'
              }`}
            >
              <span className={`font-medium ${suggestion.available ? 'text-gray-900' : 'text-gray-500'}`}>
                {suggestion.name}
              </span>
              {suggestion.available && (
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Promotion Popup */}
        {data.promotion.show && (
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center space-x-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">{data.promotion.icon}</span>
            </div>
            <span className="text-sm font-medium text-gray-900">{data.promotion.text}</span>
          </div>
        )}

        {/* Content */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {data.title}
          </h2>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            {data.subtitle}
          </p>
          <Button>{data.buttonText}</Button>
        </div>
      </Card>

      {/* Right Panel - .co Promotion */}
      <Card bgColor="bg-gray-100">
        {/* Browser Window Graphic */}
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gray-200 px-4 py-2 flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-100 to-pink-100 relative">
              <div className="flex items-center justify-between">
                <div className="w-16 h-16 bg-orange-300 rounded-lg opacity-60"></div>
                <div className="w-12 h-12 bg-pink-300 rounded-full opacity-60"></div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white rounded-full px-8 py-4 shadow-lg flex items-center space-x-4">
                  <div className="w-16 h-1 bg-gray-300 rounded"></div>
                  <span className="text-2xl font-bold text-black">.co</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            .co for ₹1/1st year
          </h2>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Ensure your company and website stand out with a .co domain. 3-year purchase required. Additional year(s) ₹11,999.
          </p>
          <Button>Get Started</Button>
        </div>
      </Card>
    </div>
  );
};

export default DomainsTab;