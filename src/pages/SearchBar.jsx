import React from 'react';
import { IoSearchOutline } from "react-icons/io5";

const SearchBar = () => {
    return (
        <div className="w-full flex justify-center bg-white p-4">
            <div className="w-full max-w-6xl rounded-2xl bg-gray-100 shadow-md flex items-center p-2 space-x-2 md:space-x-4">
                <div className="w-full flex items-center space-x-2 md:space-x-4">

                    {/* Search Icon and Input */}
                    <div className="flex items-center flex-grow bg-white w-[70%] rounded-2xl px-4 py-2 space-x-1 md:space-x-4">
                        <span className='text-xl hidden lg:inline text-gray-400'>
                            <IoSearchOutline />
                        </span>
                        <input
                            type="text"
                            placeholder="Type the domain you want"
                            className="flex-grow outline-none text-gray-700 placeholder-gray-500 md:text-2xl text-sm font-bold"
                        />

                        {/* Desktop Button */}
                        <button className="hidden md:inline-block bg-teal-700 text-white px-4 py-5 rounded-md font-semibold">
                            Search Domains
                        </button>

                        {/* Mobile Icon Button */}
                        <button className="md:hidden text-white bg-teal-700 px-4 py-2 rounded">
                            <IoSearchOutline className="text-xl" />
                        </button>
                    </div>

                    {/* Domain Suggestion */}
                    <div className="hidden md:hidden lg:flex md:gap-4 items-center px-3 py-1 rounded-md font-sans">
                        <span className="text-gray-500 text-[18px] font-bold">.online</span>
                        <div>
                            <div className="text-sm font-bold text-black">₹281*/1st yr.</div>
                            <div className="text-xs text-black leading-none">Stay relevant online.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};    

export default SearchBar;
