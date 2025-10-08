import React, { useState } from "react";
import Marquee from "react-fast-marquee";
import { LuDot } from "react-icons/lu";

export default function TextSlider() {
     const [isPlaying, setIsPlaying] = useState(true);
    
      const slides = [
        { id: 1, text: "WEBSITES THAT WRITE THEMSELVES" },
        { id: 2, text: "Social Made Simple" },
        { id: 3, text: "TRUSTED WORLDWIDE" },
        { id: 4, text: "GoDaddy is a great business partner." },
        { id: 5, text: "GROW YOUR OWN BUSINESS" },
      ];
  return (
    <div className="w-full bg-[rgb(166,255,248)]">
      <div className="relative w-full">
        <Marquee
          speed={50}
          pauseOnHover
          gradient={false}
          play={isPlaying}
          direction="left"
          className="overflow-hidden"
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="flex-shrink-0 mx-8 relative group cursor-pointer"
            >
              <p className="text-[26px] flex items-center justify-center font-bold text-gray-800 px-6 h-[100px] rounded-2xl group-hover:scale-105">
                {slide.text} <span className="font-bold w-6 h-6"> <LuDot /></span>
              </p>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  )
}
