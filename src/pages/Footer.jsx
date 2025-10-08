import React from "react";
import { SiGodaddy } from "react-icons/si";
import { IoIosArrowDown } from "react-icons/io";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube, FaXTwitter, } from "react-icons/fa6";
import { LuMessageSquareMore } from "react-icons/lu";

const Footer = () => {
    return (
        <footer className="bg-black text-white px-6 max-w-7xl mx-auto py-12">

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">

                <div>
                    <h3 className="font-semibold mb-4">About GoDaddy</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white hover:underline">About Us</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Careers</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Contact Us</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Investor Relations</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Legal</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Trust Center</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Support</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white hover:underline">Product Support</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Report Abuse</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Resources</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Resources</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white hover:underline">Webmail</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">WHOIS</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">ICANN Confirmation</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Designers & Developers</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Redeem Code</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Product Catalog</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Business Name Generator</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Partner Programs</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white hover:underline">Affiliates</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Reseller Programs</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">GoDaddy Pro</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Account</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white hover:underline">Login to GoDaddy</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Renewals & Billing</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Create Account</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Shopping</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white hover:underline">Buy a Domain</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Websites</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Business Email</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">WordPress</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Hosting</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Web Security</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Logo Generator</a></li>
                        <li><a href="#" className="hover:text-white hover:underline">Phone Numbers</a></li>
                    </ul>
                </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between md:py-12 py-4 gap-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <h2 className="font-bold flex items-center gap-1 text-[22px] cursor-pointer"><SiGodaddy /><span>GoDaddy</span></h2>
                    <span className="text-sm text-white flex items-center justify-center gap-1 cursor-pointer">Pakistan - English <span className=" text-2xl"><IoIosArrowDown /></span></span>
                    <span className="text-sm text-white flex items-center justify-center gap-1 cursor-pointer">PKR Rs <span className=" text-2xl"><IoIosArrowDown /></span></span>
                </div>


                <div className="flex gap-6 text-gray-400 text-lg">
                    <a href="#" aria-label="Facebook" className=""><FaFacebookF className="cursor-pointer hover:bg-green-700 rounded-full p-2 w-8 h-8 bg-white" /></a>
                    <a href="#" aria-label="Instagram"><FaInstagram className="cursor-pointer hover:text-green-700 w-8 h-8" /></a>
                    <a href="#" aria-label="TikTok"><FaTiktok className="cursor-pointer hover:text-green-700 w-8 h-8" /></a>
                    <a href="#" aria-label="Twitter"><FaXTwitter className="cursor-pointer hover:text-green-700 w-8 h-8" /></a>
                    <a href="#" aria-label="YouTube"><FaYoutube className="cursor-pointer hover:text-green-700 w-8 h-8" /></a>
                </div>
            </div>
            {/* divider */}
            <div className="border-[1.5px] border-gray-700 my-10"></div>

            <div className="text-xs text-gray-400 space-y-2">
                <p>
                    Copyright © 1999 - 2025 GoDaddy Operating Company, LLC. All Rights
                    Reserved. The GoDaddy word mark is a registered trademark of GoDaddy
                    Operating Company, LLC in the US and other countries. The “GO” logo is
                    a registered trademark of GoDaddy.com, LLC in the US.
                </p>
                <p>
                    Use of this Site is subject to express terms of use. By using this
                    site, you signify that you agree to be bound by these{" "}
                    <a href="#" className="underline hover:text-white">
                        Universal Terms of Service
                    </a>
                    .
                </p>
            </div>
            <div className="flex items-center border-green-700 justify-end">
                <button className="fixed bottom-6 z-20 right-5  border-3 border-green-500 px-8 py-2
                 shadow-lg hover:bg-blue-700 transition duration-300 rounded-full text-black
                bg-white flex items-center gap-1 justify-center font-semibold"><span className="text-[20px]"><LuMessageSquareMore /></span> Contact Us</button>
            </div>
        </footer>
    );
};

export default Footer;
