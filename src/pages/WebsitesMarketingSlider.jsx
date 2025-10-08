import React, { useEffect, useState } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
const WebsitesMarketingSlider = () => {
    const slides = [
        {
            id: 1,
            src: "/godaddy-1.webp", 
            alt: "Google Ad Example",
        },
        {
            id: 2,
            src: "/godaddy-26.webp", 
            alt: "Mobile Winter Sale Example",
        },
        {
            id: 3,
            src: "/godaddy-27.webp", 
            alt: "Social Media Post Example",
        },
    ];

    const [current, setCurrent] = useState(0);

    // Auto-slide every 30s
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 30000);
        return () => clearInterval(interval);
    }, [slides.length]);

    return (
        <section className="w-full bg-white py-10">
            {/* Heading */}
            <h2 className="text-2xl md:text-4xl font-semibold text-center mb-8">
                Grow your brand with Websites + Marketing.
            </h2>

            {/* Slider */}
            <div className="relative w-full max-w-6xl mx-auto overflow-hidden">
                <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {slides.map((slide) => (
                        <div
                            key={slide.id}
                            className="min-w-full flex justify-center p-2  items-center"
                        >
                            <img
                                src={slide.src}
                                alt={slide.alt}
                                className="w-full max-h-[400px] object-cover rounded-lg shadow-md"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Dots Navigation */}
            {/* <div className="flex justify-center mt-4 space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full ${
              current === idx ? "bg-black" : "bg-gray-400"
            }`}
          />
        ))}
      </div> */}

            {/* Bottom Features Section */}
            <div className="grid md:grid-cols-3 gap-6 mt-10 px-4 md:px-0 max-w-6xl mx-auto">
                <div className="text-center md:text-left p-4 rounded-2xl hover:bg-gray-300">
                    <h3 className="font-bold text-[22px]">
                        Get online fast. No design skills needed.
                    </h3>
                    <p className="text-sm md:text-[18px] mt-2">
                        Build your site in minutes. Choose from 100s of beautiful,
                        mobile-friendly templates with our Website Builder, many with
                        ecommerce features.
                    </p>
                </div>
                <div className="text-center md:text-left p-4 rounded-2xl hover:bg-gray-300">
                    <h3 className="font-bold text-[22px]">
                        Build trust with email that matches your domain.
                    </h3>
                    <p className="text-sm md:text-[18px] mt-2">
                        Help boost your credibility with customers with free Professional
                        Email that’s identical to your domain name.
                    </p>
                </div>
                <div className="text-center md:text-left p-4 rounded-2xl hover:bg-gray-300">
                    <h3 className="font-bold text-[22px]">Engage with marketing tools.</h3>
                    <p className="text-sm md:text-[18px] mt-2">
                        Help your audience find you with built-in SEO and promote your
                        business with social media and email marketing tools.
                    </p>
                </div>


            </div>
            <div className="flex items-center justify-center py-4">
                <button
                    className=" relative group bg-black text-white px-14 py-3 rounded 
                    flex items-center justify-center cursor-pointer"
                >
                    {/* Default Button Text */}
                    <span className="transition-all duration-300 group-hover:opacity-0 font-semibold">
                        Start For Free
                    </span>

                    {/* Text + Icon on Hover */}
                    <span
                        className="absolute inset-0 flex items-center justify-center opacity-0 
                        group-hover:opacity-100 transition-all duration-10"
                    >
                        <span className="flex justify-center items-center gap-2">
                            <span className="font-semibold">Start For Free</span>
                            <FaLongArrowAltRight size={18} />
                        </span>
                    </span>
                </button>
            </div>
        </section>
    );
};

export default WebsitesMarketingSlider;
