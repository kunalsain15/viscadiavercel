// "use client"
// import Link from 'next/link';
// import React, { useState } from 'react';

// const CommonNavbar = () => {
//     const [activeDropdown, setActiveDropdown] = useState(null);
//     const [activeTab, setActiveTab] = useState('');
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//     const handleMouseEnter = (dropdown) => {
//         setActiveDropdown(dropdown);
//     };

//     const handleMouseLeave = () => {
//         setActiveDropdown(null);
//     };

//     const handleTabClick = (tabName) => {
//         setActiveTab(tabName);
//     };

//     const toggleMobileMenu = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//     };

//     return (
//         <div className="relative px-5 sm:px-10 py-1">
//             <nav className="bg-white relative z-50">
//                 <div className="mx-auto">
//                     <div className="flex justify-between items-center h-[72px] ">
//                         <div className="flex items-center">
//                             <div>
//                                 <img src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[54px]" alt="Flowbite Logo" />
//                             </div>
//                         </div>

//                         {/* Mobile menu button */}
//                         <button
//                             onClick={toggleMobileMenu}
//                             className="md:hidden p-2"
//                         >
//                             <div className="w-6 h-5 relative flex flex-col justify-between">
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                             </div>
//                         </button>

//                         {/* Desktop Menu */}
//                         <div className="hidden gap-4 md:flex items-center">
//                             {/* About Viscadia - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('about')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('About Viscadia')}
//                                     className={` py-8 text-base font-normal border-b-4 transition-colors duration-200 h-[72px] flex items-center 
//                                         ${activeTab === 'About Viscadia'
//                                             ? 'text-gray-900 font-normal border-b-4 border-black'
//                                             : 'text-[#BD302B] border-transparent hover:text-red-600 hover:border-b-4 hover:border-black'
//                                         }`}
//                                 >
//                                     About Viscadia
//                                 </button>
//                                 {activeDropdown === 'about' && (
//                                     <div className="absolute tracking-wide top-[80px] left-0 w-[280px] bg-white shadow-xl z-50">
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Our Story
//                                         </a>
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Our Mission
//                                         </a>
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Why Choose Viscadia
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Forecasting Expertise - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('forecasting')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Forecasting Expertise')}
//                                     className={`relative tracking-wide  py-8 text-base font-normal flex items-center h-[72px] border-b-4
// ${activeTab === 'Forecasting Expertise'
//                                             ? 'text-gray-900 border-black'
//                                             : 'text-[#BD302B] border-transparent hover:text-red-600 hover:border-black'
//                                         }`}
//                                 >
//                                     Forecasting Expertise
//                                 </button>

//                                 {activeDropdown === 'forecasting' && (
//                                     <div className="absolute tracking-wide top-[80px] left-0 w-[280px] bg-white shadow-xl z-50">
//                                         {/* Custom Forecasting Solutions */}
//                                         <div className="relative group">
//                                             <a
//                                                 href="#"
//                                                 className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                             >
//                                                 Custom Forecasting Solutions
//                                             </a>

//                                             {/* Sub-dropdown -> only shows on hover */}
//                                             <div className="absolute top-0 left-full hidden group-hover:block bg-white shadow-xl w-[220px]">
//                                                 {/* Market Research */}
//                                                 <div className="relative group/market">
//                                                     <a
//                                                         href="#"
//                                                         className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                                     >
//                                                         Market Research
//                                                     </a>

//                                                     {/* Sub-sub-dropdown */}
//                                                     <div className="absolute top-0 left-full hidden group-hover/market:block bg-white shadow-xl w-[240px]">
//                                                         <a
//                                                             href="#"
//                                                             className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                                         >
//                                                             Market Research Specialist
//                                                         </a>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         <a
//                                             href="#"
//                                             className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                         >
//                                             Forecasting in Therapeutic Areas
//                                         </a>
//                                         <a
//                                             href="#"
//                                             className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                         >
//                                             Who We Serve – Clients and Partners
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Case Studies & White Papers - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('casestudies')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Case Studies & White Papers')}
//                                     className={`relative tracking-wide  py-8 text-base font-normal flex items-center h-[72px] border-b-4
//             ${activeTab === 'Case Studies & White Papers'
//                                             ? 'text-gray-900 border-black'
//                                             : 'text-[#BD302B] border-transparent hover:text-red-600 hover:border-black'
//                                         }`}
//                                 >
//                                     Case Studies & White Papers
//                                 </button>
//                                 {activeDropdown === 'casestudies' && (
//                                     <div className="absolute tracking-wide top-[80px] left-0 w-[280px] bg-white shadow-xl z-50">
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Market Research
//                                         </a>
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Models and Platforms
//                                         </a>
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Cycle Support
//                                         </a>
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Demand Studies
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Leadership - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('leadership')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <Link href="/leadership/">
//                                     <span
//                                         onClick={() => handleTabClick('Leadership')}
//                                         className={`cursor-pointer relative  py-8 text-base font-normal flex items-center h-[72px] border-b-4
//                                             ${activeTab === 'Leadership'
//                                                 ? 'text-gray-900 border-black'
//                                                 : 'text-[#BD302B] border-transparent hover:text-red-600 hover:border-black'
//                                             }`}
//                                     >
//                                         Leadership
//                                     </span>
//                                 </Link>
//                                 {activeDropdown === 'leadership' && (
//                                     <div className="absolute tracking-wide top-[80px] left-0 w-[220px] bg-white shadow-xl z-50">
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Executive Team
//                                         </a>
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Advisory Board
//                                         </a>
//                                         <a href="#" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Board of Directors
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Events & Webinars - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('events')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Events & Webinars')}
//                                     className={`relative  py-8 text-base font-normal flex items-center h-[72px] border-b-4
//                                         ${activeTab === 'Events & Webinars'
//                                             ? 'text-gray-900 border-black'
//                                             : 'text-[#BD302B] border-transparent hover:text-red-600 hover:border-black'
//                                         }`}
//                                 >
//                                     Events & Webinars
//                                 </button>
//                                 {activeDropdown === 'events' && (
//                                     <div className="absolute top-[80px] left-0 w-[220px] bg-white shadow-xl z-50">
//                                         <Link href="/events" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Events
//                                         </Link>
//                                         <Link href="/webinars" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Webinars
//                                         </Link>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Join Viscadia - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('join')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Join Viscadia')}
//                                     className={`relative  py-8 text-base font-normal flex items-center h-[72px] border-b-4
//                                         ${activeTab === 'Join Viscadia'
//                                             ? 'text-gray-900 border-black'
//                                             : 'text-[#BD302B] border-transparent hover:text-red-600 hover:border-black'
//                                         }`}
//                                 >
//                                     Join Viscadia
//                                 </button>
//                                 {activeDropdown === 'join' && (
//                                     <div className="absolute top-[80px] left-0 w-[220px] bg-white shadow-xl z-50">
//                                         <Link href="/life-at-viscadia" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Life at Viscadia
//                                         </Link>
//                                         <Link href="/careers" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Careers
//                                         </Link>
//                                         <Link href="/join-viscadia" className="block px-4  py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Internship
//                                         </Link>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Desktop Contact Us Button */}
//                         <Link href="/contactus">
//                             <div className="hidden md:flex items-center ">
//                                 <button className="bg-white text-[#BD302B] border border-[#BD302B] px-5 py-1 text-base font-light hover:border-b-4 hover:border-black">
//                                     Contact Us
//                                 </button>
//                             </div>
//                         </Link>
//                     </div>
//                 </div>
//             </nav>
//         </div>
//     );
// };

// export default CommonNavbar;

// "use client"
// import Link from 'next/link';
// import React, { useState } from 'react';

// const CommonNavbar = () => {
//     const [activeDropdown, setActiveDropdown] = useState(null);
//     const [activeTab, setActiveTab] = useState('');
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//     const handleMouseEnter = (dropdown) => {
//         setActiveDropdown(dropdown);
//     };

//     const handleMouseLeave = () => {
//         setActiveDropdown(null);
//     };

//     const handleTabClick = (tabName) => {
//         setActiveTab(tabName);
//     };

//     const toggleMobileMenu = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//     };

//     return (
//         <div className="relative px-5 xl:px-10 py-1">
//             <nav className="bg-white relative z-50">
//                 <div className="mx-auto">
//                     <div className="flex  justify-between items-center h-[72px] ">
//                         <div className="flex items-center">
//                             <div>
//                                 <img src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[54px]" alt="Flowbite Logo" />
//                             </div>
//                         </div>

//                         {/* Mobile menu button */}
//                         <button
//                             onClick={toggleMobileMenu}
//                             className="md:hidden p-2"
//                         >
//                             <div className="w-6 h-5 relative flex flex-col justify-between">
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                             </div>
//                         </button>

//                         {/* Desktop Menu */}
//                         <div className="hidden gap-4 md:flex items-center">
//                             {/* About Viscadia - Dropdown */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('about')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('About Viscadia')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'About Viscadia'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     About Viscadia
//                                 </button>

//                                 {activeDropdown === 'about' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Our Core Values
//                                         </a>
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Social Impact
//                                         </a>
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Latest News and Press Releases
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Forecasting Expertise - Dropdown */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('forecasting')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Forecasting Expertise')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'Forecasting Expertise'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Forecasting Expertise
//                                 </button>
//                                 {activeDropdown === 'forecasting' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         {/* Custom Forecasting Solutions */}
//                                         <div className="relative group/custom">
//                                             <a
//                                                 href="#"
//                                                 className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                             >
//                                                 Custom Forecasting Solutions
//                                             </a>

//                                             {/* Sub-dropdown -> only on hover */}
//                                             <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                                                 {/* Market Research */}
//                                                 <div className="relative group/market">
//                                                     <a
//                                                         href="#"
//                                                         className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                     >
//                                                         Market Research
//                                                     </a>
//                                                     <a
//                                                         href="#"
//                                                         className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                     >
//                                                         Models & Platform
//                                                     </a>
//                                                     <a
//                                                         href="#"
//                                                         className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                     >
//                                                         Cycle Support
//                                                     </a>
//                                                     {/* Sub-sub-dropdown */}
//                                                     <div className="absolute top-0 left-full hidden group-hover/market:block bg-white shadow-xl w-max z-50">
//                                                         <a
//                                                             href="#"
//                                                             className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                         >
//                                                             Demand Studies
//                                                         </a>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         {/* Other menu items */}
//                                         <a
//                                             href="#"
//                                             className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                         >
//                                             Forecasting in Therapeutic Areas
//                                         </a>
//                                         <a
//                                             href="#"
//                                             className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                         >
//                                             Who We Serve – Clients and Partners
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Case Studies & White Papers - Dropdown */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('casestudies')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Case Studies & White Papers')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'Case Studies & White Papers'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Case Studies & White Papers
//                                 </button>

//                                 {activeDropdown === 'casestudies' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Case Studies
//                                         </a>
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             White Papers
//                                         </a>

//                                     </div>
//                                 )}
//                             </div>

//                             {/* Leadership */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('leadership')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <Link href="/leadership/">
//                                     <span
//                                         onClick={() => handleTabClick('Leadership')}
//                                         className={`relative inline-block text-base font-normal
//         ${activeTab === 'Leadership'
//                                                 ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                                 : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                             }`}
//                                     >
//                                         Leadership
//                                     </span>
//                                 </Link>
//                             </div>

//                             {/* Events & Webinars */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter("events")}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick("Events & Webinars")}
//                                     className={`relative inline-block text-base font-normal
//         ${activeTab === "Events & Webinars"
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Events & Webinars
//                                 </button>

//                                 {activeDropdown === "events" && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         {/* EVENTS DROPDOWN */}
//                                         <div className="relative group/custom">
//                                             <a
//                                                 href="#"
//                                                 className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                             >
//                                                 Events
//                                             </a>

//                                             {/* SUB-DROPDOWN for Events */}
//                                             <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                                                 <a href="/events/intellus-institute-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">INTELLUS INSTITUTE 2025</a>
//                                                 <a href="/events/fpw-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">FPW 2025</a>
//                                                 <a href="/events/bio-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">BIO 2025</a>
//                                                 <a href="/events/pmsa-usa-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMSA USA 2025</a>
//                                                 <a href="/events/pmrc-eu-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMRC EU 2025</a>
//                                                 <a href="/events/intellus-summit-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">INTELLUS SUMMIT 2025</a>
//                                                 <a href="/events/pmrc-usa-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMRC USA 2025</a>
//                                                 <a href="/events/npp-2024" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">NPP 2024</a>
//                                             </div>
//                                         </div>

//                                         {/* WEBINARS DROPDOWN */}
//                                         <div className="relative group/custom">
//                                             <a
//                                                 href="#"
//                                                 className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                             >
//                                                 Webinars
//                                             </a>

//                                             {/* SUB-DROPDOWN for Webinars */}
//                                             <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                                                 <a href="/webinars/unpacking-vaccine-forecasting" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Unpacking Vaccine Forecasting: Key Market</a>
//                                                 <a href="/webinars/the-devil-in-details" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">The Devil is in the Details – A Checklist</a>
//                                                 <a href="/webinars/strategies-developing-global" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Strategies for Developing Successful Global</a>
//                                                 <a href="/webinars/forecasting-cervical-cancer" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Forecasting Cervical Cancer</a>
//                                                 <a href="/webinars/incorporating-risk-forecasts" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Incorporating Risk in Early-Stage Forecasts</a>
//                                                 <a href="/webinars/begin-with-end" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Begin with the End in Mind</a>
//                                                 <a href="/webinars/estimating-bolus-patients" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Estimating Bolus Patients</a>
//                                                 <a href="/webinars/breast-cancer-forecasting" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Breast Cancer Forecasting</a>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Join Viscadia */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('join')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Join Viscadia')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'Join Viscadia'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Join Viscadia
//                                 </button>

//                                 {activeDropdown === 'join' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         <Link href="/life-at-viscadia" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Life at Viscadia
//                                         </Link>
//                                         <Link href="/careers" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Careers
//                                         </Link>

//                                     </div>
//                                 )}
//                             </div>

//                         </div>

//                         {/* Desktop Contact Us Button */}
//                         <Link href="/contactus">
//                             <div className="hidden md:flex items-center ">
//                                 <button className="bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light">
//                                     Contact Us
//                                 </button>
//                             </div>
//                         </Link>
//                     </div>
//                 </div>
//             </nav>
//         </div>
//     );
// };

// export default CommonNavbar;

// "use client"
// import Link from 'next/link';
// import React, { useState } from 'react';

// const CommonNavbar = () => {
//     const [activeDropdown, setActiveDropdown] = useState(null);
//     const [activeTab, setActiveTab] = useState('');
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//     const handleMouseEnter = (dropdown) => {
//         setActiveDropdown(dropdown);
//     };

//     const handleMouseLeave = () => {
//         setActiveDropdown(null);
//     };

//     const handleTabClick = (tabName) => {
//         setActiveTab(tabName);
//     };

//     const toggleMobileMenu = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//     };

//     return (
//         <div className="relative px-5 xl:px-10 py-1">
//             <nav className="bg-white relative z-50">
//                 <div className="mx-auto">
//                     <div className="flex justify-between items-center h-[72px]">
//                         <div className="flex items-center">
//                             <div>
//                                 <img src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[54px]" alt="Flowbite Logo" />
//                             </div>
//                         </div>
//                         {/* Mobile menu button */}
//                         <button
//                             onClick={toggleMobileMenu}
//                             className="md:hidden p-2"
//                         >
//                             <div className="w-6 h-5 relative flex flex-col justify-between">
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                             </div>
//                         </button>
//                         {/* Desktop Menu */}
//                         <div className="hidden gap-4 md:flex items-center">
//                             {/* About Viscadia - Dropdown */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('about')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('About Viscadia')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'About Viscadia'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     About Viscadia
//                                 </button>
//                                 {activeDropdown === 'about' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Our Core Values
//                                         </a>
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Social Impact
//                                         </a>
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Latest News and Press Releases
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>
//                             {/* Forecasting Expertise - Dropdown */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('forecasting')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Forecasting Expertise')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'Forecasting Expertise'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Forecasting Expertise
//                                 </button>
//                                 {activeDropdown === 'forecasting' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         {/* Custom Forecasting Solutions */}
//                                         <div className="relative group/custom">
//                                             <a
//                                                 href="#"
//                                                 className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                             >
//                                                 Custom Forecasting Solutions
//                                             </a>
//                                             {/* Sub-dropdown -> only on hover */}
//                                             <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                                                 {/* Market Research */}
//                                                 <div className="relative group/market">
//                                                     <a
//                                                         href="#"
//                                                         className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                     >
//                                                         Market Research
//                                                     </a>
//                                                     <a
//                                                         href="#"
//                                                         className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                     >
//                                                         Models & Platform
//                                                     </a>
//                                                     <a
//                                                         href="#"
//                                                         className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                     >
//                                                         Cycle Support
//                                                     </a>
//                                                     {/* Sub-sub-dropdown */}
//                                                     <div className="absolute top-0 left-full hidden group-hover/market:block bg-white shadow-xl w-max z-50">
//                                                         <a
//                                                             href="#"
//                                                             className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                                         >
//                                                             Demand Studies
//                                                         </a>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                         {/* Other menu items */}
//                                         <a
//                                             href="#"
//                                             className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                         >
//                                             Forecasting in Therapeutic Areas
//                                         </a>
//                                         <a
//                                             href="#"
//                                             className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                         >
//                                             Who We Serve – Clients and Partners
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>
//                             {/* Case Studies & White Papers - Dropdown */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('casestudies')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Case Studies & White Papers')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'Case Studies & White Papers'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Case Studies & White Papers
//                                 </button>
//                                 {activeDropdown === 'casestudies' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Case Studies
//                                         </a>
//                                         <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             White Papers
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>
//                             {/* Leadership */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('leadership')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <Link href="/leadership/">
//                                     <span
//                                         onClick={() => handleTabClick('Leadership')}
//                                         className={`relative inline-block text-base font-normal
//         ${activeTab === 'Leadership'
//                                                 ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                                 : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                             }`}
//                                     >
//                                         Leadership
//                                     </span>
//                                 </Link>
//                             </div>
//                             {/* Events & Webinars */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('events')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Events & Webinars')}
//                                     className={`relative inline-block text-base font-normal
//         ${activeTab === 'Events & Webinars'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Events & Webinars
//                                 </button>
//                                 {activeDropdown === 'events' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         {/* EVENTS DROPDOWN */}
//                                         <div className="relative group/custom">
//                                             <a
//                                                 href="#"
//                                                 className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                             >
//                                                 Events
//                                             </a>
//                                             {/* SUB-DROPDOWN for Events */}
//                                             <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                                                 <a href="/events/intellus-institute-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">INTELLUS INSTITUTE 2025</a>
//                                                 <a href="/events/fpw-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">FPW 2025</a>
//                                                 <a href="/events/bio-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">BIO 2025</a>
//                                                 <a href="/events/pmsa-usa-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMSA USA 2025</a>
//                                                 <a href="/events/pmrc-eu-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMRC EU 2025</a>
//                                                 <a href="/events/intellus-summit-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">INTELLUS SUMMIT 2025</a>
//                                                 <a href="/events/pmrc-usa-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMRC USA 2025</a>
//                                                 <a href="/events/npp-2024" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">NPP 2024</a>
//                                             </div>
//                                         </div>
//                                         {/* WEBINARS DROPDOWN */}
//                                         <div className="relative group/custom">
//                                             <a
//                                                 href="#"
//                                                 className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
//                                             >
//                                                 Webinars
//                                             </a>
//                                             {/* SUB-DROPDOWN for Webinars */}
//                                             <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                                                 <a href="/webinars/unpacking-vaccine-forecasting" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Unpacking Vaccine Forecasting: Key Market</a>
//                                                 <a href="/webinars/the-devil-in-details" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">The Devil is in the Details – A Checklist</a>
//                                                 <a href="/webinars/strategies-developing-global" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Strategies for Developing Successful Global</a>
//                                                 <a href="/webinars/forecasting-cervical-cancer" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Forecasting Cervical Cancer</a>
//                                                 <a href="/webinars/incorporating-risk-forecasts" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Incorporating Risk in Early-Stage Forecasts</a>
//                                                 <a href="/webinars/begin-with-end" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Begin with the End in Mind</a>
//                                                 <a href="/webinars/estimating-bolus-patients" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Estimating Bolus Patients</a>
//                                                 <a href="/webinars/breast-cancer-forecasting" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Breast Cancer Forecasting</a>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>
//                             {/* Join Viscadia */}
//                             <div
//                                 className="relative group"
//                                 onMouseEnter={() => handleMouseEnter('join')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Join Viscadia')}
//                                     className={`relative inline-block text-base font-normal
//       ${activeTab === 'Join Viscadia'
//                                             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                                             : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                                         }`}
//                                 >
//                                     Join Viscadia
//                                 </button>
//                                 {activeDropdown === 'join' && (
//                                     <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                                         <Link href="/life-at-viscadia" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Life at Viscadia
//                                         </Link>
//                                         <Link href="/careers" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
//                                             Careers
//                                         </Link>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                         {/* Desktop Contact Us Button */}
//                         <Link href="/contactus">
//                             <div className="hidden md:flex items-center">
//                                 <button className="bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light">
//                                     Contact Us
//                                 </button>
//                             </div>
//                         </Link>
//                     </div>
//                     {/* Mobile Menu */}
//                     {isMobileMenuOpen && (
//                         <div className="md:hidden bg-white shadow-xl z-50">
//                             <div className="flex flex-col items-start p-4">
//                                 {/* About Viscadia */}
//                                 <div className="w-full">
//                                     <button
//                                         onClick={() => handleTabClick('About Viscadia')}
//                                         className={`w-full text-left py-2 text-base font-normal ${activeTab === 'About Viscadia' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
//                                     >
//                                         About Viscadia
//                                     </button>
//                                     {activeTab === 'About Viscadia' && (
//                                         <div className="pl-4">
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Our Core Values</a>
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Social Impact</a>
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Latest News and Press Releases</a>
//                                         </div>
//                                     )}
//                                 </div>
//                                 {/* Forecasting Expertise */}
//                                 <div className="w-full">
//                                     <button
//                                         onClick={() => handleTabClick('Forecasting Expertise')}
//                                         className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Forecasting Expertise' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
//                                     >
//                                         Forecasting Expertise
//                                     </button>
//                                     {activeTab === 'Forecasting Expertise' && (
//                                         <div className="pl-4">
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Custom Forecasting Solutions</a>
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Forecasting in Therapeutic Areas</a>
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Who We Serve – Clients and Partners</a>
//                                         </div>
//                                     )}
//                                 </div>
//                                 {/* Case Studies & White Papers */}
//                                 <div className="w-full">
//                                     <button
//                                         onClick={() => handleTabClick('Case Studies & White Papers')}
//                                         className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Case Studies & White Papers' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
//                                     >
//                                         Case Studies & White Papers
//                                     </button>
//                                     {activeTab === 'Case Studies & White Papers' && (
//                                         <div className="pl-4">
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Case Studies</a>
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">White Papers</a>
//                                         </div>
//                                     )}
//                                 </div>
//                                 {/* Leadership */}
//                                 <Link href="/leadership/">
//                                     <span
//                                         onClick={() => handleTabClick('Leadership')}
//                                         className={`block py-2 text-base font-normal ${activeTab === 'Leadership' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
//                                     >
//                                         Leadership
//                                     </span>
//                                 </Link>
//                                 {/* Events & Webinars */}
//                                 <div className="w-full">
//                                     <button
//                                         onClick={() => handleTabClick('Events & Webinars')}
//                                         className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Events & Webinars' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
//                                     >
//                                         Events & Webinars
//                                     </button>
//                                     {activeTab === 'Events & Webinars' && (
//                                         <div className="pl-4">
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Events</a>
//                                             <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Webinars</a>
//                                         </div>
//                                     )}
//                                 </div>
//                                 {/* Join Viscadia */}
//                                 <div className="w-full">
//                                     <button
//                                         onClick={() => handleTabClick('Join Viscadia')}
//                                         className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Join Viscadia' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
//                                     >
//                                         Join Viscadia
//                                     </button>
//                                     {activeTab === 'Join Viscadia' && (
//                                         <div className="pl-4">
//                                             <Link href="/life-at-viscadia" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Life at Viscadia</Link>
//                                             <Link href="/careers" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Careers</Link>
//                                         </div>
//                                     )}
//                                 </div>
//                                 {/* Contact Us */}
//                                 <Link href="/contactus">
//                                     <button className="w-full bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light mt-2">
//                                         Contact Us
//                                     </button>
//                                 </Link>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </nav>
//         </div>
//     );
// };

// export default CommonNavbar;



"use client"
import Link from 'next/link';
import React, { useState } from 'react';


const CommonNavbar = () => {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [activeTab, setActiveTab] = useState('');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleMouseEnter = (dropdown) => {
        setActiveDropdown(dropdown);
    };

    const handleMouseLeave = () => {
        setActiveDropdown(null);
    };

    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <div className="relative px-5 xl:px-10 py-1">
            <nav className="bg-white relative z-50">
                <div className="mx-auto">
                    <div className="flex justify-between xl:items-center ">
                        <div className="flex xl:items-center">
                            <div>
                                <img src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full  xl:h-[54px]" alt="Flowbite Logo" />
                            </div>
                        </div>
                        {/* Mobile menu button */}
                        <button
                            onClick={toggleMobileMenu}
                            className="md:hidden p-2"
                        >
                            <div className="w-6 h-5 relative flex flex-col justify-between">
                                <span className="block h-0.5 bg-gray-600"></span>
                                <span className="block h-0.5 bg-gray-600"></span>
                                <span className="block h-0.5 bg-gray-600"></span>
                            </div>
                        </button>
                        {/* Desktop Menu */}
                       <div className='flex items-center h-full'>
                         <div className=" gap-4 flex flex-wrap h-[80px] py-3 justify-center items-center ">
                            {/* About Viscadia - Dropdown */}
                            <div
                                className="relative group"
                                onMouseEnter={() => handleMouseEnter('about')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('About Viscadia')}
                                    className={`relative inline-block text-base font-normal
      ${activeTab === 'About Viscadia'
                                            ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                                            : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                                        }`}
                                >
                                    About Viscadia
                                </button>
                                {activeDropdown === 'about' && (
                                    <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                                        <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Our Core Values
                                        </a>
                                        <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Social Impact
                                        </a>
                                        <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Latest News and Press Releases
                                        </a>
                                    </div>
                                )}
                            </div>
                            {/* Forecasting Expertise - Dropdown */}
                            <div
                                className="relative group"
                                onMouseEnter={() => handleMouseEnter('forecasting')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('Forecasting Expertise')}
                                    className={`relative inline-block text-base font-normal
      ${activeTab === 'Forecasting Expertise'
                                            ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                                            : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                                        }`}
                                >
                                    Forecasting Expertise
                                </button>
                                {activeDropdown === 'forecasting' && (
                                    <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                                        {/* Custom Forecasting Solutions */}
                                        <div className="relative group/custom">
                                            <a
                                                href="#"
                                                className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                            >
                                                Custom Forecasting Solutions
                                            </a>
                                            {/* Sub-dropdown -> only on hover */}
                                            <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
                                                {/* Market Research */}
                                                <div className="relative group/market">
                                                    <a
                                                        href="#"
                                                        className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                                    >
                                                        Market Research
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                                    >
                                                        Models & Platform
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                                    >
                                                        Cycle Support
                                                    </a>
                                                    {/* Sub-sub-dropdown */}
                                                    <div className="absolute top-0 left-full hidden group-hover/market:block bg-white shadow-xl w-max z-50">
                                                        <a
                                                            href="#"
                                                            className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                                        >
                                                            Demand Studies
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Other menu items */}
                                        <a
                                            href="#"
                                            className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                        >
                                            Forecasting in Therapeutic Areas
                                        </a>
                                        <a
                                            href="#"
                                            className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                        >
                                            Who We Serve – Clients and Partners
                                        </a>
                                    </div>
                                )}
                            </div>
                            {/* Case Studies & White Papers - Dropdown */}
                            <div
                                className="relative group"
                                onMouseEnter={() => handleMouseEnter('casestudies')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('Case Studies & White Papers')}
                                    className={`relative inline-block text-base font-normal
      ${activeTab === 'Case Studies & White Papers'
                                            ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                                            : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                                        }`}
                                >
                                    Case Studies & White Papers
                                </button>
                                {activeDropdown === 'casestudies' && (
                                    <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                                        <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Case Studies
                                        </a>
                                        <a href="#" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            White Papers
                                        </a>
                                    </div>
                                )}
                            </div>
                            {/* Leadership */}
                            <div
                                className="relative group"
                                onMouseEnter={() => handleMouseEnter('leadership')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <Link href="/leadership/">
                                    <span
                                        onClick={() => handleTabClick('Leadership')}
                                        className={`relative inline-block text-base font-normal
        ${activeTab === 'Leadership'
                                                ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                                                : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                                            }`}
                                    >
                                        Leadership
                                    </span>
                                </Link>
                            </div>
                            {/* Events & Webinars */}
                            <div
                                className="relative group"
                                onMouseEnter={() => handleMouseEnter('events')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('Events & Webinars')}
                                    className={`relative inline-block text-base font-normal
        ${activeTab === 'Events & Webinars'
                                            ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                                            : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                                        }`}
                                >
                                    Events & Webinars
                                </button>
                                {activeDropdown === 'events' && (
                                    <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                                        {/* EVENTS DROPDOWN */}
                                        <div className="relative group/custom">
                                            <a
                                                href="#"
                                                className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                            >
                                                Events
                                            </a>
                                            {/* SUB-DROPDOWN for Events */}
                                            <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
                                                <a href="/events/intellus-institute-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">INTELLUS INSTITUTE 2025</a>
                                                <a href="/events/fpw-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">FPW 2025</a>
                                                <a href="/events/bio-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">BIO 2025</a>
                                                <a href="/events/pmsa-usa-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMSA USA 2025</a>
                                                <a href="/events/pmrc-eu-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMRC EU 2025</a>
                                                <a href="/events/intellus-summit-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">INTELLUS SUMMIT 2025</a>
                                                <a href="/events/pmrc-usa-2025" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">PMRC USA 2025</a>
                                                <a href="/events/npp-2024" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">NPP 2024</a>
                                            </div>
                                        </div>
                                        {/* WEBINARS DROPDOWN */}
                                        <div className="relative group/custom">
                                            <a
                                                href="#"
                                                className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B] whitespace-nowrap"
                                            >
                                                Webinars
                                            </a>
                                            {/* SUB-DROPDOWN for Webinars */}
                                            <div className="absolute top-0 left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
                                                <a href="/webinars/unpacking-vaccine-forecasting" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Unpacking Vaccine Forecasting: Key Market</a>
                                                <a href="/webinars/the-devil-in-details" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">The Devil is in the Details – A Checklist</a>
                                                <a href="/webinars/strategies-developing-global" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Strategies for Developing Successful Global</a>
                                                <a href="/webinars/forecasting-cervical-cancer" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Forecasting Cervical Cancer</a>
                                                <a href="/webinars/incorporating-risk-forecasts" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Incorporating Risk in Early-Stage Forecasts</a>
                                                <a href="/webinars/begin-with-end" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Begin with the End in Mind</a>
                                                <a href="/webinars/estimating-bolus-patients" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Estimating Bolus Patients</a>
                                                <a href="/webinars/breast-cancer-forecasting" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Breast Cancer Forecasting</a>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            {/* Join Viscadia */}
                            <div
                                className="relative group"
                                onMouseEnter={() => handleMouseEnter('join')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('Join Viscadia')}
                                    className={`relative inline-block text-base font-normal
      ${activeTab === 'Join Viscadia'
                                            ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                                            : 'text-[#BD302B] group-hover:text-red-600 group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                                        }`}
                                >
                                    Join Viscadia
                                </button>
                                {activeDropdown === 'join' && (
                                    <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                                        <Link href="/life-at-viscadia" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Life at Viscadia
                                        </Link>
                                        <Link href="/careers" className="block px-4 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Careers
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* Desktop Contact Us Button */}
                        <Link href="/contactus">
                            <div className=" md:block none  xl:items-center ms-4">
                                <button className="bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light">
                                    Contact Us
                                </button>
                            </div>
                        </Link>
                       </div>
                    </div>
                    {/* Mobile Menu with Smooth Transition */}
                    {isMobileMenuOpen && (
                        <div className="md:hidden bg-white shadow-xl z-50 ">
                            <div className="flex flex-col items-start p-4">
                                {/* About Viscadia */}
                                <div className="w-full">
                                    <button
                                        onClick={() => handleTabClick('About Viscadia')}
                                        className={`w-full text-left py-2 text-base font-normal ${activeTab === 'About Viscadia' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
                                    >
                                        About Viscadia
                                    </button>
                                    {activeTab === 'About Viscadia' && (
                                        <div className="pl-4">
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Our Core Values</a>
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Social Impact</a>
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Latest News and Press Releases</a>
                                        </div>
                                    )}
                                </div>
                                {/* Forecasting Expertise */}
                                <div className="w-full">
                                    <button
                                        onClick={() => handleTabClick('Forecasting Expertise')}
                                        className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Forecasting Expertise' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
                                    >
                                        Forecasting Expertise
                                    </button>
                                    {activeTab === 'Forecasting Expertise' && (
                                        <div className="pl-4">
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Custom Forecasting Solutions</a>
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Forecasting in Therapeutic Areas</a>
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Who We Serve – Clients and Partners</a>
                                        </div>
                                    )}
                                </div>
                                {/* Case Studies & White Papers */}
                                <div className="w-full">
                                    <button
                                        onClick={() => handleTabClick('Case Studies & White Papers')}
                                        className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Case Studies & White Papers' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
                                    >
                                        Case Studies & White Papers
                                    </button>
                                    {activeTab === 'Case Studies & White Papers' && (
                                        <div className="pl-4">
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Case Studies</a>
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">White Papers</a>
                                        </div>
                                    )}
                                </div>
                                {/* Leadership */}
                                <Link href="/leadership/">
                                    <span
                                        onClick={() => handleTabClick('Leadership')}
                                        className={`block py-2 text-base font-normal ${activeTab === 'Leadership' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
                                    >
                                        Leadership
                                    </span>
                                </Link>
                                {/* Events & Webinars */}
                                <div className="w-full">
                                    <button
                                        onClick={() => handleTabClick('Events & Webinars')}
                                        className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Events & Webinars' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
                                    >
                                        Events & Webinars
                                    </button>
                                    {activeTab === 'Events & Webinars' && (
                                        <div className="pl-4">
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Events</a>
                                            <a href="#" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Webinars</a>
                                        </div>
                                    )}
                                </div>
                                {/* Join Viscadia */}
                                <div className="w-full">
                                    <button
                                        onClick={() => handleTabClick('Join Viscadia')}
                                        className={`w-full text-left py-2 text-base font-normal ${activeTab === 'Join Viscadia' ? 'text-gray-900' : 'text-[#BD302B] hover:text-red-600'}`}
                                    >
                                        Join Viscadia
                                    </button>
                                    {activeTab === 'Join Viscadia' && (
                                        <div className="pl-4">
                                            <Link href="/life-at-viscadia" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Life at Viscadia</Link>
                                            <Link href="/careers" className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]">Careers</Link>
                                        </div>
                                    )}
                                </div>
                                {/* Contact Us */}
                                <Link href="/contactus">
                                    <button className="w-full  bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light mt-2">
                                        Contact Us
                                    </button>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
};

export default CommonNavbar;