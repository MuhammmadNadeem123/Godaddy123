import React, { useState } from "react";
import { TbArrowLeftRhombusFilled } from "react-icons/tb";

const TabNavigation = ({ tabs, activeTab, onChange }) => {
  return (
    
   <div>
    <h1 className="text-center mb-8 md:text-4xl text-2xl font-bold">What's first up for your business?</h1>
     <div className="flex justify-center mb-8">
      <div className="inline-flex gap-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`md:px-8 md:py-4 px-2 py-1 text-[12px]  rounded-full md:text-sm font-medium transition-shadow transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 ${
              activeTab === t.id
                ? "bg-black text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
   </div>
  );
};

/* Left card for Domains tab (mint big card with search mock) */
const DomainsLeftCard = () => {
  return (
    <div className="rounded-lg overflow-hidden p-8 bg-[#e6f6f4] flex flex-col justify-between h-full">
      <div>
        {/* Search mock */}
        <div className="max-w-[300px] mx-auto mb-6">
          <div className="bg-white rounded-2xl shadow-md p-5">
            <div className="flex items-center gap-3  bg-white rounded-full border border-gray-100 px-4 py-2">
              <input
                className="flex-1 text-lg placeholder-gray-400 focus:outline-none"
                placeholder="happy-fox"
                aria-label="domain search"
              />
              <button className="p-2 rounded-full">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M21 21l-4.35-4.35" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="10.5" cy="10.5" r="6.5" stroke="#111827" strokeWidth="1.5" />
                </svg>
              </button>
            </div>

            <ul className="mt-4 space-y-2 text-gray-600">
              <li className="flex items-center justify-between">
                <div>
                  <span className="font-medium">happy-fox</span>
                  <span className="text-black font-semibold">.com</span>
                </div>
                <div className="text-gray-400">Add</div>
              </li>
              <li className="text-gray-400">happy-fox.shop</li>
              <li className="text-gray-400">happy-fox.store</li>
            </ul>
          </div>

          {/* floating badge */}
          <div className="relative -mt-6">
            <div className="absolute md:right-[-5rem] -right-9 top-[-1rem] bg-white shadow-lg rounded-xl md:px-6 md:py-4 px-4 py-2 flex flex-col items-center gap-1 ">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="md:w-10 md:h-10 w-6 h-6 p-1 border-2 text-[1.5rem] rounded-full border-green-500">
                <path d="M20 6L9 17l-5-5" stroke="#06b6d4" className="" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"  />
              </svg>
              <div className="md:text-sm text-[12px] font-medium">Domain Secured</div>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-6">Domains</h3>
        <p className="text-gray-600 mb-6">Get started with the perfect domain, which comes with free domain privacy protection forever.</p>
      </div>

      <div>
        <button className="px-5 py-3 bg-black text-white rounded-md font-semibold">Search Domains</button>
      </div>
    </div>
  );
};

/* Right card for Domains tab (.co promo) */
const DomainsRightCard = () => {
  return (
    <div className="rounded-lg overflow-hidden p-8 bg-[#f4f3ec] h-full flex flex-col justify-between">
      <div className="w-full flex justify-center mb-6">
        <div className="relative rounded-lg w-full h-full object-cover">
          <img src="/Godaddy-24.jpg" alt="domain promo" className="rounded-lg w-full h-full object-cover" />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">.co for Rs1/1st year</h3>
        <p className="text-gray-600 mb-6">Ensure your company and website stand out with a .co domain. 3-year purchase required. Additional year(s) Rs11,999.</p>
        <button className="px-5 py-3 bg-black text-white rounded-md font-semibold">Get Started</button>
      </div>
    </div>
  );
};

/* Recommended panels layout that matches the second screenshot */
const RecommendedLeftBig = () => {
  return (
    <div className="rounded-lg overflow-hidden p-8 bg-[#efe9e6] h-full flex flex-col justify-between">
      <div className="max-w-3xl">
        <div className="bg-white rounded-lg  shadow p-4 mb-6">
          <img src="/godaddy-3.webp" alt="recommended" className="w-full h-56 object-cover rounded-md" />
          <div className="absolute -mt-12 ml-6">
            {/* Floating bubble mock */}
            <div className="bg-black text-white px-6 py-3 rounded-full inline-block">saintwool.com</div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-3">Professional Email Rs219 per user/mo</h3>
        <p className="text-gray-600 mb-6">Earn trust from your customers with an email address that matches your domain.</p>
      </div>

      <div>
        <button className="px-5 py-3 bg-black text-white rounded-md font-semibold">Get Started</button>
      </div>
    </div>
  );
};

/* Left card for WordPress tab */
const WordPressLeftCard = () => {
  return (
    <div className="rounded-lg overflow-hidden p-8 bg-[#e7f0ee] flex flex-col justify-between h-full">
      <div>
        <div className="relative bg-white rounded-lg shadow md:max-w-[400px] md:mx-auto p-4 mb-6">
          <img src="/godaddy-3.webp" alt="wordpress hosting" className="rounded-lg w-full h-56 object-cover" />
          {/* Floating badge */}
          <div className="flex items-center gap-2 absolute -right-12 bottom-6 bg-white px-4 py-2 rounded-full shadow font-semibold">
            <TbArrowLeftRhombusFilled  className="rounded-full w-8 h-8 bg-[#11eddb]"/>
          <div >
            AI Suggestion
          </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-3">Hosting for WordPress Rs999/mo</h3>
        <p className="text-gray-600 mb-6">
          Let AI quickly build a fully-managed website that's always up to date, with no worries.
        </p>
      </div>

       <div>
        <button className="px-5 py-3 bg-black text-white rounded-md font-semibold">Explore Plans and pricing </button>
      </div>
    </div>
  );
};

/* Right card for WordPress tab */
const WordPressRightCard = () => {
  return (
    <div className="rounded-lg overflow-hidden p-8 bg-[#e6eef9] flex flex-col justify-between h-full">
      <div>
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <img src="/godaddy-1.webp" alt="SSL Certificate" className="rounded-lg w-full h-56 object-cover" />
        </div>

        <h3 className="text-2xl font-bold mb-3">SSL Certificates Rs10,999/yr</h3>
        <p className="text-gray-600 mb-6">
          Help keep sensitive data secure on your site and boost search ranking with an SSL Certificate.
        </p>
      </div>

       <div>
        <button className="px-5 py-3 bg-black text-white rounded-md font-semibold">Secure Your Data</button>
      </div>
    </div>
  );
};


const RecommendedRightTop = () => {
  return (
    <div className="rounded-lg overflow-hidden p-6 bg-[#dbeff8] h-full flex flex-col justify-between">
      <div>
        <img src="/godaddy-1.webp" alt="websites" className="rounded-md w-full h-36 object-cover mb-4" />
        <h4 className="text-xl font-semibold">Websites Rs1,099/mo</h4>
        <p className="text-gray-600 mb-4">Start for free and quickly design a beautiful, mobile-friendly site.</p>
      </div>

       <div>
        <button className="px-5 py-3 bg-black text-white rounded-md font-semibold">Create Your Site</button>
      </div>
    </div>
  );
};

const RecommendedRightBottom = () => {
  return (
    <div className="rounded-lg overflow-hidden p-6 bg-[#eaf3ef] h-full flex flex-col justify-between">
      <div>
        <img src="/godaddy-3.webp" alt="hosting" className="rounded-md w-full h-36 object-cover mb-4" />
        <h4 className="text-xl font-semibold">Web Hosting Rs999/mo</h4>
        <p className="text-gray-600 mb-4">Get fast load times and 99.9% uptime guaranteed.</p>
      </div>

       <div>
        <button className="px-5 py-3 bg-black text-white rounded-md font-semibold">View Plans And planing</button>
      </div>
    </div>
  );
};

const TabsSection = () => {
  const [activeTab, setActiveTab] = useState("domains");

  const tabs = [
    { id: "domains", label: "Domains" },
    { id: "recommended", label: "Recommended" },
    { id: "wordpress", label: "WordPress and Security" },
  ];

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-white mb-6">What's first up for your business?</h2>

        <TabNavigation tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        {/* Panels */}
        {activeTab === "domains" && (
          <div className="grid grid-cols-1 h-full max-w-7xl mx-auto lg:grid-cols-6 gap-6">
            <div className="lg:col-span-3">
              <DomainsLeftCard />
            </div>
            <div className="lg:col-span-3">
              <DomainsRightCard />
            </div>
          </div>
        )}

        {activeTab === "recommended" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <RecommendedLeftBig />
            </div>
            <div className="lg:col-span-5 grid grid-rows-2 gap-6">
              <RecommendedRightTop />
              <RecommendedRightBottom />
            </div>
          </div>
        )}

       {activeTab === "wordpress" && (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div className="lg:col-span-7">
      <WordPressLeftCard />
    </div>
    <div className="lg:col-span-5">
      <WordPressRightCard />
    </div>
  </div>
)}

        
      </div>
    </section>
  );
};

export default TabsSection;
