import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';  // Corrected import from 'swiper'
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';  // Assuming lucide-react is installed
import { useState } from 'react';
// import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

import videoSlide1 from '/godaddy-1.webp';  
import videoSlide2 from '/godaddy-1.webp';
import videoSlide3 from '/godaddy-1.webp';

const slides = [
  {
    id: 1,
    image: videoSlide1,
    title: 'Build Your Dream Website',
  },
  {
    id: 2,
    image: videoSlide2,
    title: 'Launch in Minutes',
  },
  {
    id: 3,
    image: videoSlide3,
    title: 'Grow Your Business',
  },
];

const VideoSlider = () => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-foreground">
        Watch how GoDaddy got<br />Goggins gogalin'
      </h2>

      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination]}  // Correct module usage
          spaceBetween={24} // Space between slides
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 2.5,
            },
          }}
          onSwiper={setSwiperInstance}
          className="!pb-16"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="group relative overflow-hidden rounded-2xl shadow-slide hover:shadow-slide-hover transition-all duration-300 aspect-video cursor-pointer">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                <button
                  className="absolute inset-0 flex items-center justify-center"
                  aria-label={`Play ${slide.title}`}
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-6 h-6 md:w-8 md:h-8 text-primary fill-primary ml-1" />
                  </div>
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
            Goggins made a super-sweet website so fast it blew his noggin.
          </p>
          
          <div className="flex gap-2">
            <button
              onClick={() => swiperInstance?.slidePrev()}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-foreground flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
              onClick={() => swiperInstance?.slideNext()}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-foreground flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSlider;
