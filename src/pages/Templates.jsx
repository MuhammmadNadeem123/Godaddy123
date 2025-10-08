import React, { useState } from "react";
import Marquee from "react-fast-marquee";
import { FaLongArrowAltRight } from "react-icons/fa";
import { IoIosPlay } from "react-icons/io";
import { TbPlayerPause } from "react-icons/tb";

const Templates = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    { id: 1, src: "/godaddy-11.webp", alt: "Slide 1" },
    { id: 2, src: "/godaddy-8.webp", alt: "Slide 2" },
    { id: 3, src: "/godaddy-7.webp", alt: "Slide 3" },
    { id: 4, src: "/godaddy-10.webp", alt: "Slide 4" },
    { id: 5, src: "/godaddy-12.webp", alt: "Slide 5" },
    { id: 6, src: "/godaddy-9.webp", alt: "Slide 3" },
    { id: 7, src: "/godaddy-13.webp", alt: "Slide 4" },
  ];

  const handleStop = () => setIsPlaying(false);
  const handlePlay = () => setIsPlaying(true);

  return (
    <div className="w-full py-10 overflow bg-[#F5F7F8]">
      <h1 className="text-center font-bold md:text-5xl text-3xl py-6">Templates designed to sell</h1>
      <h4 className="text-center px-2 md:pb-12 pb-4 font-semibold">
        Choose from 100s of designs for every idea and industry.
      </h4>

      {/* Marquee component */}
      <div className="relative w-full">
        <Marquee
          speed={50}
          pauseOnHover
          gradient={false}
          play={isPlaying}
          direction="left"
          className="overflow-hidden"
        >
          {slides.map((slide, idx) => {
           
            return (
              <div
                key={slide.id}
                className="flex-shrink-0 mx-4 relative group cursor-pointer"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className={` h-[450px] w-full rounded-2xl object-cover transition-transform 
                    duration-500`}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 
                group-hover:opacity-60 hover:bg-opacity-50 hover:bg-gray-900 rounded-2xl 
                transition-all duration-300">
                  <div className="space-x-4">
                    <div>
                      <button className="bg-white font-bold text-black px-10 cursor-pointer 
                      py-2 rounded-lg">
                        Start Editing
                      </button>
                    </div>
                    <div>
                      <button className="text-white font-bold text-center cursor-pointer px-12 
                      py-2 rounded-lg">
                        Preview
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Marquee>

        {/* Play/Pause Control Buttons */}
      </div>

      {/* Additional Content */}
      <div className="grid grid-cols-5 items-center justify-center md:my-8 my-4">
        <div className="col-span-3 flex items-center justify-end">
          <button
            className=" relative group bg-black text-white md:px-14 px-6 py-3 rounded 
                           flex items-center justify-center cursor-pointer"
          >
            {/* Default Button Text */}
            <span className="transition-all duration-300 text-sm md:text-[1rem] group-hover:opacity-0 font-semibold">
              Browser All Templates
            </span>

            {/* Text + Icon on Hover */}
            <span
              className="absolute inset-0 flex items-center justify-center opacity-0 
                               group-hover:opacity-100 transition-all duration-10"
            >
              <span className="flex justify-center items-center gap-2">
                <span className="font-semibold text-sm md:text-[1rem]"> Browser All Templates</span>
                <FaLongArrowAltRight size={18} />
              </span>
            </span>
          </button>
        </div>
        <div className="col-span-2 flex items-center justify-end mr-5">
          {isPlaying ? (
            <button
              onClick={handleStop}
              className="w-8 h-8 flex items-center justify-center bg-gray-600 text-white rounded-full hover:bg-black cursor-pointer transition"
            >
              <TbPlayerPause />
            </button>
          ) : (
            <button
              onClick={handlePlay}
              className="w-8 h-8 bg-gray-600 flex items-center justify-center text-white rounded-full hover:bg-black cursor-pointer transition"
            >
              <IoIosPlay />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Templates;
