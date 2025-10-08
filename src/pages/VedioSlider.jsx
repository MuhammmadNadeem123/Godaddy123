import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const VideoSlider = () => {
  const [activeSlide, setActiveSlide] = useState(1);
  const swiperRef = useRef(null);

  const slides = [
    {
      id: 1,
      type: 'image',
      content: (
        <div className="relative bg-gray-100 rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700"></div>
          <div className="relative p-8 h-64 flex flex-col justify-center items-center text-white">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Product Showcase</h3>
            <p className="text-center text-sm opacity-90">Discover amazing products</p>
          </div>
        </div>
      )
    },
    {
      id: 2,
      type: 'video',
      content: (
        <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl">
          {/* Laptop Mockup */}
          <div className="relative mx-auto w-80 h-48 bg-gray-800 rounded-lg p-4 shadow-inner">
            <div className="bg-white rounded w-full h-full flex flex-col">
              {/* Browser Header */}
              <div className="bg-gray-100 px-4 py-2 rounded-t flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="flex-1 bg-white rounded px-3 py-1 ml-4 text-xs text-gray-600">
                  GoDaddy Airo
                </div>
              </div>
              
              {/* Video Content */}
              <div className="flex-1 p-6 flex flex-col items-center justify-center">
                <h2 className="text-lg font-bold mb-4 text-center">What style of logo do you like?</h2>
                
                {/* Logo Options */}
                <div className="flex space-x-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">G</span>
                    </div>
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 bg-black/80 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">M</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Video Caption */}
          <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
            <p className="text-sm text-gray-800 font-medium">
              In the blink of AI, Goggins had a stunning logo that made him go whoa-ho!
            </p>
          </div>
        </div>
      )
    },
    {
      id: 3,
      type: 'image',
      content: (
        <div className="relative bg-gray-100 rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-blue-700"></div>
          <div className="relative p-8 h-64 flex flex-col justify-center items-center text-white">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Success Story</h3>
            <p className="text-center text-sm opacity-90">See the results</p>
          </div>
        </div>
      )
    },
       {
      id: 4,
      type: 'image',
      content: (
        <div className="relative bg-gray-100 rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-blue-700"></div>
          <div className="relative p-8 h-64 flex flex-col justify-center items-center text-white">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Success Story</h3>
            <p className="text-center text-sm opacity-90">See the results</p>
          </div>
        </div>
      )
    }
  ];

  const handleSlideChange = (swiper) => {
    setActiveSlide(swiper.activeIndex);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-black mb-4">
          Watch how GoDaddy got Goggins gogglin'
        </h1>
      </div>

      {/* Main Slider */}
      <div className="relative">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          centeredSlides={true}
          initialSlide={1}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          pagination={{
            clickable: true,
            el: '.swiper-pagination-custom',
          }}
          onSlideChange={handleSlideChange}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          className="video-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className={`transition-all duration-300 ${
                activeSlide === slide.id - 1 ? 'scale-110 z-10' : 'scale-90 opacity-70'
              }`}>
                {slide.content}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-gray-100 rounded-full p-3 shadow-lg transition-all duration-300 -ml-4">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-gray-100 rounded-full p-3 shadow-lg transition-all duration-300 -mr-4">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="flex justify-center mt-12 space-x-4">
        <button className="swiper-button-prev-custom bg-white hover:bg-gray-100 rounded-full p-3 shadow-lg transition-all duration-300">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="swiper-button-next-custom bg-white hover:bg-gray-100 rounded-full p-3 shadow-lg transition-all duration-300">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Custom Pagination */}
      <div className="swiper-pagination-custom flex justify-center mt-6"></div>
    </div>
  );
};

export default VideoSlider;