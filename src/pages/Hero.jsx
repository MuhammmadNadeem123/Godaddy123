import React, { useEffect, useRef, useState } from "react";
import { SiGodaddy } from "react-icons/si";

export default function Hero() {
  const section1Ref = useRef(null);
  const [showSection2, setShowSection2] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If section1 is less than 25% visible → show section2
        if (entry.intersectionRatio < 0.40) {
          setShowSection2(true);
        } else {
          setShowSection2(false);
        }
      },
      {
        threshold: [0.25, 0.75], // fires when visibility crosses 25% or 75%
      }
    );

    if (section1Ref.current) {
      observer.observe(section1Ref.current);
    }

    return () => {
      if (section1Ref.current) {
        observer.unobserve(section1Ref.current);
      }
    };
  }, []);

  return (
    <div className="w-full h-full relative max-w-7xl mx-auto">
      {/* Fixed Background Video */}
      <video
        className="sticky top-0 left-0 w-full h-screen object-cover -z-20"
        autoPlay
        muted
        loop
        playsInline
        poster="https://img1.wsimg.com/cdnassets/transform/535b3177-615d-4925-944f-2a7a52c40509/motion-marquee-sb-desktop-poster-test"
      >
        <source
          src="https://img1.wsimg.com/cdnassets/m/23e3a616b75358c1/original/motion-marquee-sb-desktop-opt-test.webm"
          type="video/webm"
        />
        <source
          src="https://img1.wsimg.com/cdnassets/m/459564bc427ccea6/original/motion-marquee-sb-desktop-test.mp4"
          type="video/mp4"
        />
      </video>

      {/* Fixed Overlay */}
      <div className="fixed top-4 left-0 w-full h-full bg-black/50 -z-10" />

      
      <div className="relative z-10 text-white px-4">
     
        <section ref={section1Ref} className="h-screen flex flex-col items-center justify-center text-center">
          <p className="flex items-center gap-2 text-3xl font-bold">
            <SiGodaddy />
            <span className="relative">
              GoDaddy Airo
              <sup className="text-[5px] ml-1 top-[-12px] right-1">TM</sup>
            </span>
          </p>
          <h1 className="text-2xl md:text-5xl font-bold leading-tight mb-4">
            Get a .com for only Rs1* /1st yr — <br />includes Airo™
          </h1>
          <p className="text-sm md:text-lg mb-10">
            3-year purchase required. Additional years Rs4,999*
          </p>

          {/* Floating Search Box */}
          <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row items-center w-full max-w-[800px] p-4 text-black">
            <div className="flex-1 text-left">
              <p className="text-xs text-purple-600 font-semibold mb-1">
                GODADDY AIRO™
              </p>
              <h2 className="text-xl font-bold">.com Domains</h2>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3 mt-3 md:mt-0">
              <div>
                <p className="text-lg font-bold">Rs1* /1st yr</p>
                <p className="text-xs text-gray-500">3-year purchase required</p>
              </div>
              <button className="bg-black text-white px-13 py-4 rounded-lg font-medium hover:bg-gray-800">
                Find Your .com
              </button>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section
          className={`h-screen flex flex-col items-center justify-center px-6 transition-all duration-700 ${showSection2 ? "opacity-100" : "opacity-0"
            }`}
        >
          <div className="text-center text-xl md:text-5xl leading-normal max-w-6xl">
            <p
              className={`transition-all duration-700 delay-100 ${showSection2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
            >
              I had no idea what I was doing when I
            </p>
            <p
              className={`transition-all duration-700 delay-300 ${showSection2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
            >
              started Walton Goggins Goggle
            </p>
            <p
              className={`transition-all duration-700 delay-500 ${showSection2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
            >
              Glasses. But GoDaddy Airo™ made me
            </p>
            <p
              className={`transition-all duration-700 delay-700 ${showSection2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
            >
              look like a big-time business boss.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
