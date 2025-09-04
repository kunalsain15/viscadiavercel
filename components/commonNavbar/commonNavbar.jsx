
// "use client"
// import Link from 'next/link';
// import React, { useState } from 'react';
// import { ChevronDown } from 'lucide-react';

// const CommonNavbar = () => {
//     const [activeDropdown, setActiveDropdown] = useState(null);
//     const [activeTab, setActiveTab] = useState('Leadership');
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
//         <div className="relative px-5 sm:px-10 py-2">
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


//                         <div className="hidden md:flex items-center">
//                             <a
//                                 href="#"
//                                 onClick={() => handleTabClick('About Viscadia')}
//                                 className={`px-2 py-8 text-base font-normal transition-colors duration-200 h-[72px] flex items-center ${activeTab === 'About Viscadia'
//                                     ? 'text-gray-900 font-normal border-b-4 border-black'
//                                     : 'text-[#BD302B] hover:text-red-600'
//                                     }`}
//                             >
//                                 About Viscadia
//                             </a>

//                             {/* Forecasting Expertise - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('forecasting')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Forecasting Expertise')}
//                                     className={`relative tracking-wide px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Forecasting Expertise'
//                                         ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                         : 'text-[#BD302B] hover:text-red-600'
//                                         }`}
//                                 >
//                                     Forecasting Expertise
//                                 </button>
//                                 {activeDropdown === 'forecasting' && (
//                                     <div className="absolute tracking-wide top-[70px] left-0 w-[280px] bg-white shadow-xl  z-50">
//                                         <div className="">
//                                             <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B] font-normal">
//                                                 Custom Forecasting Solutions
//                                             </a>
//                                             <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B] font-normal">
//                                                 Forecasting in Therapeutic Areas
//                                             </a>
//                                             <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B] font-normal">
//                                                 Who We Serve – Clients and Partners
//                                             </a>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Case Studies & White Papers */}
//                             <a
//                                 href="#"
//                                 onClick={() => handleTabClick('Case Studies & White Papers')}
//                                 className={`relative px-2 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Case Studies & White Papers'
//                                     ? 'text-black after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[4px] after:bg-black'
//                                     : 'text-[#BD302B] font-light hover:text-[#BD302B]'
//                                     }`}
//                             >
//                                 Case Studies & White Papers
//                             </a>

//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('leadership')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <Link href="/leadership/">
//                                     <span
//                                         onClick={() => handleTabClick('Leadership')}
//                                         className={`cursor-pointer relative px-2 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Leadership'
//                                             ? 'text-black after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[4px] after:bg-black'
//                                             : 'text-[#BD302B] font-light hover:text-[#BD302B]'
//                                             }`}
//                                     >
//                                         Leadership
//                                     </span>
//                                 </Link>
//                             </div>
//                             {/* Events & Webinars */}
//                             <a
//                                 href="#"
//                                 onClick={() => handleTabClick('Events & Webinars')}
//                                 className={`relative px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Events & Webinars'
//                                     ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                     : 'text-[#BD302B] hover:text-[#BD302B]'
//                                     }`}

//                             >
//                                 Events & Webinars
//                             </a>

//                             {/* Join Viscadia */}
//                             <Link
//                                 href="/life-at-viscadia"
//                                 onClick={() => handleTabClick('Join Viscadia')}
//                                 className={`px-4 py-8 text-base font-normal transition-colors duration-200 h-[72px] flex items-center ${activeTab === 'Join Viscadia'
//                                     ? 'text-black font-light border-b-4 border-black'
//                                     : 'text-[#BD302B] hover:text-red-600'
//                                     }`}
//                             >
//                                 Join Viscadia
//                             </Link>
//                         </div>

//                         {/* Desktop Contact Us Button */}
//                         <Link href="/contactus">
//                             <div className="hidden md:flex items-center ">
//                                 <button className="bg-white text-[#BD302B] fill-[#BD302B] text-base font-light border border-[#BD302B] px-5 py-2 ">
//                                     Contact Us
//                                 </button>
//                             </div></Link>
//                     </div>
//                 </div>
//             </nav >

//             {/* Mobile Menu */}
//             < div className={`md:hidden bg-white border-b border-gray-100 relative z-50 transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
//                 }`}>
//                 <div className="px-4 py-4 space-y-2">
//                     <div className="flex justify-between items-center mb-4">
//                         <div className="flex items-center">
//                             <img src="/CommonNavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[53px]" alt="Flowbite Logo" />
//                         </div>
//                         <button
//                             onClick={toggleMobileMenu}
//                             className="p-2"
//                         >
//                             <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                             </svg>
//                         </button>
//                     </div>

//                     <div className="space-y-1 pt-4">
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('About Viscadia')}
//                             className={`relative px-4 py-8 text-base font-medium flex items-center h-[72px] ${activeTab === 'About Viscadia'
//                                 ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                 : 'text-[#BD302B] hover:text-red-600'
//                                 }`}
//                         >
//                             About Viscadia
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Forecasting Expertise')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Forecasting Expertise' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'
//                                 }`}
//                         >
//                             Forecasting Expertise
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Case Studies & White Papers')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Case Studies & White Papers' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'
//                                 }`}
//                         >
//                             Case Studies & White Papers
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Leadership')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Leadership' ? 'text-[#BD302B] font-normal' : 'text-black font-normal'
//                                 }`}
//                         >
//                             Leadership
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Events & Webinars')}
//                             className={`relative px-4 py-8 text-base font-medium flex items-center h-[72px] ${activeTab === 'Events & Webinars'
//                                 ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                 : 'text-[#BD302B] hover:text-red-600'
//                                 }`}
//                         >
//                             Events & Webinars
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Join Viscadia')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Join Viscadia' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'
//                                 }`}
//                         >
//                             Join Viscadia
//                         </a>
//                     </div>
//                 </div>
//             </div >
//         </div >
//     );
// };

// export default CommonNavbar;



"use client"
import Link from 'next/link';
import React, { useState } from 'react';

const CommonNavbar = () => {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [activeTab, setActiveTab] = useState('Leadership');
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
        <div className="relative px-5 sm:px-10 py-2">
            <nav className="bg-white relative z-50">
                <div className="mx-auto">
                    <div className="flex justify-between items-center h-[72px] ">
                        <div className="flex items-center">
                            <div>
                                <img src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[54px]" alt="Flowbite Logo" />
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
                        <div className="hidden md:flex items-center">
                            <a
                                href="#"
                                onClick={() => handleTabClick('About Viscadia')}
                                className={`px-2 py-8 text-base font-normal transition-colors duration-200 h-[72px] flex items-center ${activeTab === 'About Viscadia'
                                    ? 'text-gray-900 font-normal border-b-4 border-black'
                                    : 'text-[#BD302B] hover:text-red-600'
                                    }`}
                            >
                                About Viscadia
                            </a>

                            {/* Forecasting Expertise - Dropdown */}
                            <div
                                className="relative"
                                onMouseEnter={() => handleMouseEnter('forecasting')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('Forecasting Expertise')}
                                    className={`relative tracking-wide px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Forecasting Expertise'
                                        ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
                                        : 'text-[#BD302B] hover:text-red-600'
                                        }`}
                                >
                                    Forecasting Expertise
                                </button>
                                {activeDropdown === 'forecasting' && (
                                    <div className="absolute tracking-wide top-[70px] left-0 w-[280px] bg-white shadow-xl z-50">
                                        <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Custom Forecasting Solutions
                                        </a>
                                        <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Forecasting in Therapeutic Areas
                                        </a>
                                        <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Who We Serve – Clients and Partners
                                        </a>
                                    </div>
                                )}
                            </div>

                            {/* Case Studies & White Papers */}
                            <a
                                href="#"
                                onClick={() => handleTabClick('Case Studies & White Papers')}
                                className={`relative px-2 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Case Studies & White Papers'
                                    ? 'text-black after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[4px] after:bg-black'
                                    : 'text-[#BD302B] font-light hover:text-[#BD302B]'
                                    }`}
                            >
                                Case Studies & White Papers
                            </a>

                            {/* Leadership */}
                            <div
                                className="relative"
                                onMouseEnter={() => handleMouseEnter('leadership')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <Link href="/leadership/">
                                    <span
                                        onClick={() => handleTabClick('Leadership')}
                                        className={`cursor-pointer relative px-2 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Leadership'
                                            ? 'text-black after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[4px] after:bg-black'
                                            : 'text-[#BD302B] font-light hover:text-[#BD302B]'
                                            }`}
                                    >
                                        Leadership
                                    </span>
                                </Link>
                            </div>

                            {/* Events & Webinars */}
                            {/* <a
                                href="#"
                                onClick={() => handleTabClick('Events & Webinars')}
                                className={`relative px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Events & Webinars'
                                    ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
                                    : 'text-[#BD302B] hover:text-[#BD302B]'
                                    }`}
                            >
                                Events & Webinars
                            </a> */}

                            {/* Events & Webinars - Dropdown */}
                            {/* Events & Webinars - Dropdown */}
                            <div
                                className="relative"
                                onMouseEnter={() => handleMouseEnter('events')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('Events & Webinars')}
                                    className={`relative px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Events & Webinars'
                                        ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
                                        : 'text-[#BD302B] hover:text-[#BD302B]'
                                        }`}
                                >
                                    Events & Webinars
                                </button>

                                {activeDropdown === 'events' && (
                                    <div className="absolute top-[70px] left-0 w-[240px] bg-white shadow-xl z-50 flex">

                                        {/* Left Tabs (Events / Webinars) */}
                                        <div className="w-[100px] border-r border-gray-200">
                                            <button
                                                className="block w-full text-left px-4 py-2 text-sm hover:text-[#BD302B]"
                                            >
                                                Events
                                            </button>
                                            <button
                                                className="block w-full text-left px-4 py-2 text-sm hover:text-[#BD302B]"
                                            >
                                                Webinars
                                            </button>
                                        </div>

                                        {/* Right Side Event Links */}
                                        <div className="flex-1">
                                            <Link href="/events/intellus-institute-2025" className="block px-4 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                                INTELLUS INSTITUTE 2025
                                            </Link>
                                            <Link href="/events/fpw-2025" className="block px-4 py-2 text-sm text-[#BD302B] hover:text-[#BD302B]">
                                                FPW 2025
                                            </Link>
                                            <Link href="/events/bio-2025" className="block px-4 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                                BIO 2025
                                            </Link>
                                            <Link href="/events/pmsa-usa-2025" className="block px-4 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                                PMSA USA 2025
                                            </Link>
                                            <Link href="/events/pmrc-eu-2025" className="block px-4 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                                PMRC EU 2025
                                            </Link>
                                            <Link href="/events/intellus-summit-2025" className="block px-4 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                                INTELLUS SUMMIT 2025
                                            </Link>
                                            <Link href="/events/pmrc-usa-2025" className="block px-4 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                                PMRC USA 2025
                                            </Link>
                                            <Link href="/events/npp-2024" className="block px-4 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                                NPP 2024
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>


                            {/* Join Viscadia - Dropdown */}
                            <div
                                className="relative"
                                onMouseEnter={() => handleMouseEnter('join')}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    onClick={() => handleTabClick('Join Viscadia')}
                                    className={`relative px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Join Viscadia'
                                        ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
                                        : 'text-[#BD302B] hover:text-red-600'
                                        }`}
                                >
                                    Join Viscadia
                                </button>
                                {activeDropdown === 'join' && (
                                    <div className="absolute top-[70px] left-0 w-[220px] bg-white shadow-xl z-50">
                                        <Link href="/life-at-viscadia" className="block px-6 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Life at Viscadia
                                        </Link>
                                        <Link href="/careers" className="block px-6 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Careers
                                        </Link>
                                        <Link href="/join-viscadia" className="block px-6 py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                            Internship
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Desktop Contact Us Button */}
                        <Link href="/contactus">
                            <div className="hidden md:flex items-center ">
                                <button className="bg-white text-[#BD302B] border border-[#BD302B] px-5 py-2 text-base font-light">
                                    Contact Us
                                </button>
                            </div>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`md:hidden bg-white border-b border-gray-100 relative z-50 transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <div className="px-4 py-4 space-y-2">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center">
                            <img src="/CommonNavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[53px]" alt="Flowbite Logo" />
                        </div>
                        <button
                            onClick={toggleMobileMenu}
                            className="p-2"
                        >
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="space-y-1 pt-4">
                        <a
                            href="#"
                            onClick={() => handleTabClick('About Viscadia')}
                            className={`block px-4 py-3 text-base ${activeTab === 'About Viscadia' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'}`}
                        >
                            About Viscadia
                        </a>
                        <a
                            href="#"
                            onClick={() => handleTabClick('Forecasting Expertise')}
                            className={`block px-4 py-3 text-base ${activeTab === 'Forecasting Expertise' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'}`}
                        >
                            Forecasting Expertise
                        </a>
                        <a
                            href="#"
                            onClick={() => handleTabClick('Case Studies & White Papers')}
                            className={`block px-4 py-3 text-base ${activeTab === 'Case Studies & White Papers' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'}`}
                        >
                            Case Studies & White Papers
                        </a>
                        <a
                            href="#"
                            onClick={() => handleTabClick('Leadership')}
                            className={`block px-4 py-3 text-base ${activeTab === 'Leadership' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'}`}
                        >
                            Leadership
                        </a>
                        <a
                            href="#"
                            onClick={() => handleTabClick('Events & Webinars')}
                            className={`block px-4 py-3 text-base ${activeTab === 'Events & Webinars' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'}`}
                        >
                            Events & Webinars
                        </a>

                        {/* Join Viscadia - Mobile Dropdown */}
                        <div>
                            <button
                                onClick={() =>
                                    activeDropdown === 'join'
                                        ? setActiveDropdown(null)
                                        : setActiveDropdown('join')
                                }
                                className="w-full text-left block px-4 py-3 text-base text-gray-700"
                            >
                                Join Viscadia
                            </button>
                            {activeDropdown === 'join' && (
                                <div className="pl-6 space-y-1">
                                    <Link href="/life-at-viscadia" className="block py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                        Life at Viscadia
                                    </Link>
                                    <Link href="/careers" className="block py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                        Careers
                                    </Link>
                                    <Link href="/join-viscadia" className="block py-2 text-sm text-[#63666A] hover:text-[#BD302B]">
                                        Internship
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommonNavbar;
