import React from 'react'
import { RiGlobalLine } from "react-icons/ri";
import { BsStars } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";
import { BiConversation } from "react-icons/bi";
import { BiSolidPencil } from "react-icons/bi";
export default function Airo() {
    return (
        <section className="bg-white md:py-6 p-2">
            <h1 className='font-bold md:text-4xl md:py-10 md:px-14 px-4 py-2'>Airo every day, all the way</h1>
            {/* Semi-transparent overlay */}
            <div className="relative w-full md:py-18 p-6 bg-cover bg-center max-w-[1230px] mx-auto rounded-4xl
             bg-[url('/godaddy-25.webp')]">
                <div className="absolute inset-0"></div>
                <div className="md:grid md:grid-cols-4 ">
                    <div className="md:col-span-2 text-white pl-4 py-4">
                        <h2 className='md:absolute md:bottom-12 text-white'>Walton Goggins</h2>
                        <h3 className='md:absolute md:bottom-6 text-white'>Actor / Business Owner, GogginsGoggles.com</h3>
                    </div>
                    {/* Content overlay */}
                    <div className="relative md:col-span-2 z-10  bg-white p-4 rounded-2xl md:p-10">
                        {/* Title */}
                        <p className='md:text-2xl font-bold text-left text-sm'>“It's my job to make you
                            believe I can do anything. But when it came to building my website, GoDaddy
                            Airo™ stepped in and turned my vision into reality.”</p>
                        <div className='py-4'>
                            <span>Products used by</span>
                            <p className='font-semibold'>Walton Goggins Goggle Glasses:</p>
                        </div>

                        <div className='flex flex-wrap gap-2 max-w-[500px] mx-auto '>
                            <div>
                                 <p className='flex items-center gap-2 p-2 '><span className=' rounded bg-blue-200 p-2'><RiGlobalLine /></span><span className='hover:text-green-300 hover:underline cursor-pointer font-semibold hover:scale-105 transition'>Domain Name</span></p>
                                 <p className='flex items-center gap-2 p-2 '><span className=' rounded bg-blue-200 p-2'><BsStars /></span><span className='hover:text-green-300 hover:underline cursor-pointer font-semibold hover:scale-105 transition'>Airo™ Plus Logo</span></p>
                                 <p className='flex items-center gap-2 p-2 '><span className=' rounded bg-blue-200 p-2'><MdOutlineEmail /></span><span className='hover:text-green-300 hover:underline cursor-pointer font-semibold hover:scale-105 transition'> Business Email</span></p>
                                 <p className='flex items-center gap-2 p-2 '><span className=' rounded bg-blue-200 p-2'><BiConversation /></span><span className='hover:text-green-300 hover:underline cursor-pointer font-semibold hover:scale-105 transition'>Conversations</span></p>
                                 <p className='flex items-center gap-2 p-2 '><span className=' rounded bg-blue-200 p-2'><BiSolidPencil /></span><span className='hover:text-green-300 hover:underline cursor-pointer font-semibold hover:scale-105 transition'>GoDaddy Studio</span></p>
                            </div>
                            <div className='px-6'>
                                <img src="/godaddy-20.webp" alt="godaddy" className='w-[300px] lg:mx-6 pr-2
                                 lg:absolute lg:bottom-12 lg:right-0.5' />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
