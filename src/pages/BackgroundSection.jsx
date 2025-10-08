import React from "react";
import { SiGodaddy } from "react-icons/si";
import { FaLongArrowAltRight } from "react-icons/fa";
// BackgroundSection Component
const BackgroundSection = () => {
    return (
        <section
            className="relative w-full md:py-18 p-6 bg-cover bg-center"
            style={{ backgroundImage: "url('/godaddy-19.avif')" }}>
            {/* Semi-transparent overlay */}
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="md:grid md:grid-cols-4">
                <div className="md:col-span-2 pl-14">
                    <h2>Suraiya J.</h2>
                    <h3>GoDaddy Guide</h3>
                </div>
                {/* Content overlay */}
                <div className="relative md:col-span-2 z-10 flex items-center justify-center flex-col text-center px-4 md:px-12">
                    {/* Title */}
                    <a href="/" className="flex items-center justify-between text-4xl pt-8 font-bold md:pb-14">
                        <SiGodaddy />
                        <span className="ml-2 md:text-2xl text-[16px] ">GoDaddy <span className="font-semibold">Guides</span> </span>
                    </a>
                    <h2 className="text-2xl md:text-5xl md:font-bold font-semibold leading-tight mb-4">Why go with GoDaddy?</h2>

                    {/* Description Text */}
                    <p className="text-sm md:text-xl text-justify max-w-xl mb-6">
                        Because we know that even the best technology is only as good as the people
                        behind it. That's why we offer expert support, plus a lot more.
                    </p>

                    {/* Button */}
                    <div className="flex items-center justify-center">
                        <button
                            className=" relative group bg-black text-white md:px-12 px-6 py-2 md:py-4 rounded 
                            cursor-pointer"
                        >
                            {/* Default Button Text */}
                            <span className="transition-all duration-300 text-sm md:text-[1rem] group-hover:opacity-0 font-semibold">
                                Get Help
                            </span>

                            {/* Text + Icon on Hover */}
                            <span
                                className="absolute inset-0 flex items-center justify-center opacity-0 
                                               group-hover:opacity-100 transition-all duration-10"
                            >
                                <span className="flex justify-center items-center gap-2">
                                    <span className="font-semibold text-sm md:text-[1rem]">Get Help</span>
                                    <FaLongArrowAltRight size={18} />
                                </span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BackgroundSection;
