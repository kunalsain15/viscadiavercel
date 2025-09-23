// "use client";
// import Link from "next/link";
// import React, { useState } from "react";

// const CommonNavbar = () => {
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [activeTab, setActiveTab] = useState("");
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const handleMouseEnter = (dropdown) => {
//     setActiveDropdown(dropdown);
//   };

//   const handleMouseLeave = () => {
//     setActiveDropdown(null);
//   };

//   const handleTabClick = (tabName) => {
//     setActiveTab(tabName);
//   };

//   const handleAnySubClick = () => {
//     setActiveTab("About Viscadia");
//   };

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };

//   return (
//     <div className="fixed top-0 left-0 right-0 bg-white z-50">
//       <div className="container max-w-[1600px] mx-auto px-6 items-center justify-center">
//         <div className="relative ">
//           <nav className="bg-white relative  z-50 ">
//             <div className="mx-auto">
//               <div className="flex justify-between cursor-pointer items-center">
//                 <div className="flex items-center">
//                   <Link href={"/"}>
//                     <img
//                       src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg"
//                       className="w-full logonavbar cursor-pointer h-[30px] xl:h-[54px]"
//                       alt="Flowbite Logo"
//                     />
//                   </Link>
//                 </div>
//                 {/* Mobile menu button */}
//                 <button onClick={toggleMobileMenu} className="hamburger p-2">
//                   <div className="w-6 h-5 relative flex flex-col justify-between">
//                     <span className="block h-0.5 bg-gray-600"></span>
//                     <span className="block h-0.5 bg-gray-600"></span>
//                     <span className="block h-0.5 bg-gray-600"></span>
//                   </div>
//                 </button>
//                 {/* Desktop Menu */}
//                 <div className="gap-4 desktopmenu flex items-center">
//                   {/* About Viscadia - Dropdown */}
//                   <div
//                     className="relative group"
//                     onMouseEnter={() => handleMouseEnter("about")}
//                     onMouseLeave={handleMouseLeave}
//                   >
//                     {/* Parent Tab */}
//                     <Link
//                       href={"/about-us"}
//                       onClick={() => handleTabClick("About Viscadia")}
//                       className={`relative inline-block py-8 text-base font-normal ${
//                         activeTab === "About Viscadia"
//                           ? 'text-black font-light  group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                           : 'text-[#BD302B] group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                       }`}
//                     >
//                       About Viscadia
//                     </Link>

//                     {activeDropdown === "about" && (
//                       <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                         {/* Core Values */}
//                         <Link
//                           href="/core-values"
//                           onClick={handleAnySubClick}
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "About Viscadia"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           Our Core Values
//                         </Link>

//                         {/* Social Impact with sub-dropdown */}
//                         <div className="relative group/social">
//                           <Link
//                             href="/social-impact"
//                             onClick={handleAnySubClick}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                               activeTab === "About Viscadia"
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] hover:text-[#BD302B]"
//                             }`}
//                           >
//                             Social Impact
//                           </Link>

//                           <div className="absolute top-0 ms-1 left-full hidden group-hover/social:block bg-white shadow-xl w-max z-50">
//                             <Link
//                               href="/charity-water"
//                               onClick={handleAnySubClick}
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                                 activeTab === "About Viscadia"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                             >
//                               Charity:water
//                             </Link>
//                             <Link
//                               href="/viscadia-volunteers"
//                               onClick={handleAnySubClick}
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                                 activeTab === "About Viscadia"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                             >
//                               Viscadia Volunteers
//                             </Link>
//                           </div>
//                         </div>

//                         {/* Press Releases */}
//                         <Link
//                           href="/news-press-releases"
//                           onClick={handleAnySubClick}
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "About Viscadia"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           Latest News and Press Releases
//                         </Link>
//                       </div>
//                     )}
//                   </div>

//                   {/* Forecasting Expertise - Dropdown */}
//                   <div
//                     className="relative group"
//                     onMouseEnter={() => handleMouseEnter("forecasting")}
//                     onMouseLeave={handleMouseLeave}
//                   >
//                     {/* Parent Tab */}
//                     <Link
//                       href={"/expertise"}
//                       onClick={() => handleTabClick("Forecasting Expertise")}
//                       className={`relative cursor-pointer inline-block py-8 text-base ${
//                         activeTab === "Forecasting Expertise"
//                           ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                           : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                       }`}
//                     >
//                       Forecasting Expertise
//                     </Link>

//                     {activeDropdown === "forecasting" && (
//                       <div className="absolute cursor-pointer tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                         {/* Custom Forecasting Solutions */}
//                         <div className="relative group/custom">
//                           <Link
//                             href="/forecasting-solutions"
//                             onClick={() =>
//                               handleTabClick("Forecasting Expertise")
//                             }
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                               activeTab === "Forecasting Expertise"
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] hover:text-[#BD302B]"
//                             }`}
//                           >
//                             Custom Forecasting Solutions
//                           </Link>

//                           {/* Sub-dropdown */}
//                           <div className="absolute top-0 left-full ms-[2px] hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                             <Link
//                               href="/market-research"
//                               onClick={() =>
//                                 handleTabClick("Forecasting Expertise")
//                               }
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                                 activeTab === "Forecasting Expertise"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                             >
//                               Market Research
//                             </Link>

//                             <Link
//                               href="/models-and-platforms"
//                               onClick={() =>
//                                 handleTabClick("Forecasting Expertise")
//                               }
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                                 activeTab === "Forecasting Expertise"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                             >
//                               Models & Platform
//                             </Link>
//                             <Link
//                               href="/cycle-support"
//                               onClick={() =>
//                                 handleTabClick("Forecasting Expertise")
//                               }
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                                 activeTab === "Forecasting Expertise"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                             >
//                               Cycle Support
//                             </Link>
//                           </div>
//                         </div>

//                         {/* Other menu items */}
//                         <Link
//                           href="/therapeutic-areas"
//                           onClick={() =>
//                             handleTabClick("Forecasting Expertise")
//                           }
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "Forecasting Expertise"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           Forecasting in Therapeutic Areas
//                         </Link>
//                         <Link
//                           href="/who-we-serve"
//                           onClick={() =>
//                             handleTabClick("Forecasting Expertise")
//                           }
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "Forecasting Expertise"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           Who We Serve – Clients and Partners
//                         </Link>
//                       </div>
//                     )}
//                   </div>

//                   {/* Case Studies & White Papers - Dropdown */}
//                   <div
//                     className="relative group"
//                     onMouseEnter={() => handleMouseEnter("casestudies")}
//                     onMouseLeave={handleMouseLeave}
//                   >
//                     {/* Parent Tab */}
//                     <Link
//                       href={"/case-studies"}
//                       onClick={() =>
//                         handleTabClick("Case Studies & White Papers")
//                       }
//                       className={`relative cursor-pointer inline-block py-8 text-base ${
//                         activeTab === "Case Studies & White Papers"
//                           ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                           : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                       }`}
//                     >
//                       Case Studies & White Papers
//                     </Link>

//                     {activeDropdown === "casestudies" && (
//                       <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                         <Link
//                           href="/case-studies#case-study"
//                           onClick={() =>
//                             handleTabClick("Case Studies & White Papers")
//                           }
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "Case Studies & White Papers"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           Case Studies
//                         </Link>
//                         <Link
//                           href="/case-studies#white-paper"
//                           onClick={() =>
//                             handleTabClick("Case Studies & White Papers")
//                           }
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "Case Studies & White Papers"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           White Papers
//                         </Link>
//                       </div>
//                     )}
//                   </div>

//                   {/* Leadership */}
//                   <div
//                     className="relative group"
//                     onMouseEnter={() => handleMouseEnter("leadership")}
//                     onMouseLeave={handleMouseLeave}
//                   >
//                     <Link href="/leadership/">
//                       <span
//                         onClick={() => handleTabClick("Leadership")}
//                         className={`relative inline-block py-8 text-base ${
//                           activeTab === "Leadership"
//                             ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                             : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                         }`}
//                       >
//                         Leadership
//                       </span>
//                     </Link>
//                   </div>

//                   {/* Events & Webinars */}
//                   <div
//                     className="relative group"
//                     onMouseEnter={() => handleMouseEnter("events")}
//                     onMouseLeave={handleMouseLeave}
//                   >
//                     <button
//                       onClick={() => handleTabClick("Events & Webinars")}
//                       className={`relative cursor-pointer inline-block py-8 text-base font-normal
//         ${
//           activeTab === "Events & Webinars"
//             ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//             : 'text-[#BD302B] group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//         }`}
//                     >
//                       Events & Webinars
//                     </button>
//                     {activeDropdown === "events" && (
//                       <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                         {/* EVENTS DROPDOWN */}
//                         <div className="relative group/custom">
//                           <Link
//                             href="/events"
//                             onClick={() => handleTabClick("Events")} // set active tab
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                               activeTab === "Events"
//                                 ? "text-[#B32028] font-normal" // active red
//                                 : "text-[#63666A] hover:text-[#BD302B]" // default
//                             }`}
//                           >
//                             Events
//                           </Link>

//                           {/* SUB-DROPDOWN for Events */}
//                           <div className="absolute top-0 ms-[2px] left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                             <Link
//                               href="/intellus-institute-2025"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "INTELLUS INSTITUTE 2025"
//                                   ? "text-[#BD302B]" // active: red
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("INTELLUS INSTITUTE 2025")
//                               }
//                             >
//                               INTELLUS INSTITUTE 2025
//                             </Link>

//                             <Link
//                               href="/fpw-2025"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "FPW 2025"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() => handleTabClick("FPW 2025")}
//                             >
//                               FPW 2025
//                             </Link>

//                             <Link
//                               href="/bio-international-convention-2025"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "BIO 2025"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() => handleTabClick("BIO 2025")}
//                             >
//                               BIO 2025
//                             </Link>

//                             <Link
//                               href="/pmsa-usa-2025"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "PMSA USA 2025"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() => handleTabClick("PMSA USA 2025")}
//                             >
//                               PMSA USA 2025
//                             </Link>

//                             <Link
//                               href="/pmrc-eu-2025"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "PMRC EU 2025"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() => handleTabClick("PMRC EU 2025")}
//                             >
//                               PMRC EU 2025
//                             </Link>

//                             <Link
//                               href="/intellus-summit-2025"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "INTELLUS SUMMIT 2025"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("INTELLUS SUMMIT 2025")
//                               }
//                             >
//                               INTELLUS SUMMIT 2025
//                             </Link>

//                             <Link
//                               href="/pmrc-usa-2025"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "PMRC USA 2025"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() => handleTabClick("PMRC USA 2025")}
//                             >
//                               PMRC USA 2025
//                             </Link>

//                             <Link
//                               href="/new-product-planning-summit"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "NPP 2024"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() => handleTabClick("NPP 2024")}
//                             >
//                               NPP 2024
//                             </Link>
//                           </div>
//                         </div>
//                         {/* WEBINARS DROPDOWN */}
//                         <div className="relative group/custom">
//                           <Link
//                             href="/webinars"
//                             onClick={() => handleTabClick("Webinars")} // set active tab
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                               activeTab === "Webinars"
//                                 ? "text-red-600 font-normal" // active red
//                                 : "text-[#63666A] hover:text-[#BD302B]" // default
//                             }`}
//                           >
//                             Webinars
//                           </Link>

//                           {/* SUB-DROPDOWN for Webinars */}
//                           <div className="absolute top-0 ms-[2px] left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                             <Link
//                               href="/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "Unpacking Vaccine Forecasting"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("Unpacking Vaccine Forecasting")
//                               }
//                             >
//                               Unpacking Vaccine Forecasting: Key Market Insights
//                               and Forecast Modeling Fundamentals
//                             </Link>
//                             <Link
//                               href="/developing_successful_eu_pharma_and_medtech_forecasts"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "EU Pharma and MedTech Forecasts"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick(
//                                   "EU Pharma and MedTech Forecasts"
//                                 )
//                               }
//                             >
//                               The Devil is in the Details – A Checklist for
//                               Developing Successful EU Pharma and MedTech
//                               Forecasts
//                             </Link>

//                             <Link
//                               href="/strategies-for-developing-successful-global-med-tech-forecasts"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "Global MedTech Forecasts"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("Global MedTech Forecasts")
//                               }
//                             >
//                               Strategies for Developing Successful Global Med
//                               Tech Forecasts
//                             </Link>

//                             <Link
//                               href="/forecasting-cervical-cancer-treatment-trends-and-events"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "Cervical Cancer Forecasts"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("Cervical Cancer Forecasts")
//                               }
//                             >
//                               Forecasting Cervical Cancer Treatment Trends and
//                               Events
//                             </Link>

//                             <Link
//                               href="/incorporating-risk-in-early-stage-forecasts"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "Early-Stage Risk Forecasts"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("Early-Stage Risk Forecasts")
//                               }
//                             >
//                               Incorporating Risk in Early-Stage Forecasts
//                             </Link>

//                             <Link
//                               href="/begin-with-the-end-in-mind"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "Begin With The End"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("Begin With The End")
//                               }
//                             >
//                               Begin with the End in Mind
//                             </Link>

//                             <Link
//                               href="/estimating-bolus-patients"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "Estimating Bolus Patients"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("Estimating Bolus Patients")
//                               }
//                             >
//                               Estimating Bolus Patients
//                             </Link>

//                             <Link
//                               href="/breastcancerwebinar"
//                               className={`block px-4 py-1 text-sm ${
//                                 activeTab === "Breast Cancer Forecasting"
//                                   ? "text-[#BD302B]"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                               onClick={() =>
//                                 handleTabClick("Breast Cancer Forecasting")
//                               }
//                             >
//                               Breast Cancer Forecasting
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                   {/* Join Viscadia */}
//                   <div
//                     className="relative group"
//                     onMouseEnter={() => handleMouseEnter("join")}
//                     onMouseLeave={handleMouseLeave}
//                   >
//                     {/* Parent Tab */}
//                     <Link
//                       href={"/join-viscadia"}
//                       onClick={() => handleTabClick("Join Viscadia")}
//                       className={`relative cursor-pointer inline-block py-8 text-base ${
//                         activeTab === "Join Viscadia"
//                           ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
//                           : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                       }`}
//                     >
//                       Join Viscadia
//                     </Link>

//                     {activeDropdown === "join" && (
//                       <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
//                         <Link
//                           href="/life-at-viscadia"
//                           onClick={() => handleTabClick("Join Viscadia")}
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "Join Viscadia"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           Life at Viscadia
//                         </Link>
//                         <Link
//                           href="/careers"
//                           onClick={() => handleTabClick("Join Viscadia")}
//                           className={`block px-4 py-1 text-sm whitespace-nowrap ${
//                             activeTab === "Join Viscadia"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                         >
//                           Careers
//                         </Link>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//                 {/* Desktop Contact Us Button */}
//                 <Link href="/contact-us" className="contactus">
//                   <button className="cursor-pointer bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-3 xl:px-5 py-1 text-base font-light">
//                     Contact Us
//                   </button>
//                 </Link>
//               </div>
//               {/* Mobile Menu with Smooth Transition */}
//               {isMobileMenuOpen && (
//                 <div className="xl:hidden bg-white shadow-xl z-50">
//                   <div className="flex flex-col items-start p-4">
//                     {/* About Viscadia */}
//                     <div className="w-full">
//                       <button
//                         onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
//                         className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
//                       >
//                         About Viscadia
//                       </button>
//                       {mobileAboutOpen && (
//                         <div className="pl-4">
//                           <Link
//                             href="/core-values"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             Our Core Values
//                           </Link>
//                           <div className="w-full">
//                             <button
//                               onClick={() =>
//                                 setMobileSocialOpen(!mobileSocialOpen)
//                               }
//                               className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                             >
//                               Social Impact
//                             </button>
//                             {mobileSocialOpen && (
//                               <div className="pl-4">
//                                 <Link
//                                   href="/charity-water"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Charity:water
//                                 </Link>
//                                 <Link
//                                   href="/viscadia-volunteers"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Viscadia Volunteers
//                                 </Link>
//                               </div>
//                             )}
//                           </div>
//                           <Link
//                             href="/news-press-releases"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             Latest News and Press Releases
//                           </Link>
//                         </div>
//                       )}
//                     </div>

//                     {/* Forecasting Expertise */}
//                     <div className="w-full">
//                       <button
//                         onClick={() =>
//                           setMobileForecastingOpen(!mobileForecastingOpen)
//                         }
//                         className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
//                       >
//                         Forecasting Expertise
//                       </button>
//                       {mobileForecastingOpen && (
//                         <div className="pl-4">
//                           <div className="w-full">
//                             <button
//                               onClick={() =>
//                                 setMobileCustomOpen(!mobileCustomOpen)
//                               }
//                               className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                             >
//                               Custom Forecasting Solutions
//                             </button>
//                             {mobileCustomOpen && (
//                               <div className="pl-4">
//                                 <div className="w-full">
//                                   <button
//                                     onClick={() =>
//                                       setMobileMarketOpen(!mobileMarketOpen)
//                                     }
//                                     className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                   >
//                                     Market Research
//                                   </button>
//                                   {mobileMarketOpen && (
//                                     <div className="pl-4">
//                                       <Link
//                                         href="/demand-studies"
//                                         className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                       >
//                                         Demand Studies
//                                       </Link>
//                                     </div>
//                                   )}
//                                 </div>
//                                 <Link
//                                   href="/models-and-platforms"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Models & Platform
//                                 </Link>
//                                 <Link
//                                   href="/cycle-support"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Cycle Support
//                                 </Link>
//                               </div>
//                             )}
//                           </div>
//                           <Link
//                             href="/therapeutic-areas"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             Forecasting in Therapeutic Areas
//                           </Link>
//                           <Link
//                             href="/who-we-serve"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             Who We Serve – Clients and Partners
//                           </Link>
//                         </div>
//                       )}
//                     </div>

//                     {/* Case Studies & White Papers */}
//                     <div className="w-full">
//                       <button
//                         onClick={() =>
//                           setMobileCaseStudiesOpen(!mobileCaseStudiesOpen)
//                         }
//                         className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
//                       >
//                         Case Studies & White Papers
//                       </button>
//                       {mobileCaseStudiesOpen && (
//                         <div className="pl-4">
//                           <Link
//                             href="/case-studies"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             Case Studies
//                           </Link>
//                           <Link
//                             href="/case-studies"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             White Papers
//                           </Link>
//                         </div>
//                       )}
//                     </div>

//                     {/* Leadership */}
//                     <Link
//                       href="/leadership/"
//                       className="py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
//                     >
//                       Leadership
//                     </Link>

//                     {/* Events & Webinars */}
//                     <div className="w-full">
//                       <button
//                         onClick={() =>
//                           setMobileEventsWebinarsOpen(!mobileEventsWebinarsOpen)
//                         }
//                         className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
//                       >
//                         Events & Webinars
//                       </button>
//                       {mobileEventsWebinarsOpen && (
//                         <div className="pl-4">
//                           {/* EVENTS */}
//                           <div className="w-full">
//                             <button
//                               onClick={() =>
//                                 setMobileEventsOpen(!mobileEventsOpen)
//                               }
//                               className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                             >
//                               Events
//                             </button>
//                             {mobileEventsOpen && (
//                               <div className="pl-4">
//                                 <Link
//                                   href="/events/intellus-institute-2025"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   INTELLUS INSTITUTE 2025
//                                 </Link>
//                                 <Link
//                                   href="/events/fpw-2025"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   FPW 2025
//                                 </Link>
//                                 <Link
//                                   href="/events/bio-international-convention-2025"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   BIO 2025
//                                 </Link>
//                                 <Link
//                                   href="/events/pmsa-usa-2025"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   PMSA USA 2025
//                                 </Link>
//                                 <Link
//                                   href="/events/pmrc-eu-2025"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   PMRC EU 2025
//                                 </Link>
//                                 <Link
//                                   href="/events/intellus-summit-2025"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   INTELLUS SUMMIT 2025
//                                 </Link>
//                                 <Link
//                                   href="/events/pmrc-usa-2025"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   PMRC USA 2025
//                                 </Link>
//                                 <Link
//                                   href="/events/new-product-planning-summit"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   NPP 2024
//                                 </Link>
//                               </div>
//                             )}
//                           </div>

//                           {/* WEBINARS */}
//                           <div className="w-full">
//                             <button
//                               onClick={() =>
//                                 setMobileWebinarsOpen(!mobileWebinarsOpen)
//                               }
//                               className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                             >
//                               Webinars
//                             </button>
//                             {mobileWebinarsOpen && (
//                               <div className="pl-4">
//                                 <Link
//                                   href="/webinars/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Unpacking Vaccine Forecasting: Key Market
//                                   Insights and Forecast Modeling Fundamentals
//                                 </Link>
//                                 <Link
//                                   href="/webinars/developing_successful_eu_pharma_and_medtech_forecasts"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   The Devil is in the Details – A Checklist for
//                                   Developing Successful EU Pharma and MedTech
//                                   Forecasts
//                                 </Link>
//                                 <Link
//                                   href="/webinars/strategies-for-developing-successful-global-med-tech-forecasts"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Strategies for Developing Successful Global
//                                   Med Tech Forecasts
//                                 </Link>
//                                 <Link
//                                   href="/webinars/forecasting-cervical-cancer-treatment-trends-and-events"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Forecasting Cervical Cancer Treatment Trends
//                                   and Events
//                                 </Link>
//                                 <Link
//                                   href="/webinars/incorporating-risk-in-early-stage-forecasts"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Incorporating Risk in Early-Stage Forecasts
//                                 </Link>
//                                 <Link
//                                   href="/webinars/begin-with-the-end-in-mind"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Begin with the End in Mind
//                                 </Link>
//                                 <Link
//                                   href="/webinars/estimating-bolus-patients"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Estimating Bolus Patients
//                                 </Link>
//                                 <Link
//                                   href="/webinars/breastcancerwebinar"
//                                   className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                                 >
//                                   Breast Cancer Forecasting
//                                 </Link>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                     </div>

//                     {/* Join Viscadia */}
//                     <div className="w-full">
//                       <button
//                         onClick={() => setMobileJoinOpen(!mobileJoinOpen)}
//                         className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
//                       >
//                         Join Viscadia
//                       </button>
//                       {mobileJoinOpen && (
//                         <div className="pl-4">
//                           <Link
//                             href="/life-at-viscadia"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             Life at Viscadia
//                           </Link>
//                           <Link
//                             href="/careers"
//                             className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
//                           >
//                             Careers
//                           </Link>
//                         </div>
//                       )}
//                     </div>

//                     {/* Contact Us */}
//                     <Link href="/contact-us">
//                       <button className="w-full  bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light mt-2">
//                         Contact Us
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </nav>
//           <style jsx>
//             {`
//               @media (max-width: 1022px) {
//                 .flex.flex-wrap {
//                   display: none;
//                 }
//                 .md\\:block.hidden {
//                   display: none;
//                 }
//               }
//             `}
//           </style>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CommonNavbar;

"use client";
import Link from "next/link";
import React, { useState } from "react";

const CommonNavbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeTab, setActiveTab] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileSocialOpen, setMobileSocialOpen] = useState(false);
  const [mobileForecastingOpen, setMobileForecastingOpen] = useState(false);
  const [mobileCustomOpen, setMobileCustomOpen] = useState(false);
  const [mobileMarketOpen, setMobileMarketOpen] = useState(false);
  const [mobileCaseStudiesOpen, setMobileCaseStudiesOpen] = useState(false);
  const [mobileEventsWebinarsOpen, setMobileEventsWebinarsOpen] =
    useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);
  const [mobileWebinarsOpen, setMobileWebinarsOpen] = useState(false);
  const [mobileJoinOpen, setMobileJoinOpen] = useState(false);

  const handleMouseEnter = (dropdown) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  const handleAnySubClick = () => {
    setActiveTab("About Viscadia");
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Helper functions for Events & Webinars active states
  const eventsItems = [
    "Events",
    "INTELLUS INSTITUTE 2025",
    "FPW 2025",
    "BIO 2025",
    "PMSA USA 2025",
    "PMRC EU 2025",
    "INTELLUS SUMMIT 2025",
    "PMRC USA 2025",
    "NPP 2024",
  ];
  const webinarsItems = [
    "Webinars",
    "Unpacking Vaccine Forecasting",
    "EU Pharma and MedTech Forecasts",
    "Global MedTech Forecasts",
    "Cervical Cancer Forecasts",
    "Early-Stage Risk Forecasts",
    "Begin With The End",
    "Estimating Bolus Patients",
    "Breast Cancer Forecasting",
  ];

  const isEventsWebinarsActive = () => {
    return (
      activeTab === "Events & Webinars" ||
      eventsItems.includes(activeTab) ||
      webinarsItems.includes(activeTab)
    );
  };

  const isEventsActive = () => {
    return eventsItems.includes(activeTab);
  };

  const isWebinarsActive = () => {
    return webinarsItems.includes(activeTab);
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-white z-50">
      <div className="container max-w-[1600px] mx-auto px-6 items-center justify-center">
        <div className="relative ">
          <nav className="bg-white relative  z-50 ">
            <div className="mx-auto">
              <div className="flex justify-between cursor-pointer items-center">
                <div className="flex items-center">
                  <Link href={"/"}>
                    <img
                      src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg"
                      className="w-full logonavbar cursor-pointer h-[30px] xl:h-[54px]"
                      alt="Flowbite Logo"
                    />
                  </Link>
                </div>
                {/* Mobile menu button */}
                <button onClick={toggleMobileMenu} className="hamburger p-2">
                  <div className="w-6 h-5 relative flex flex-col justify-between">
                    <span className="block h-0.5 bg-gray-600"></span>
                    <span className="block h-0.5 bg-gray-600"></span>
                    <span className="block h-0.5 bg-gray-600"></span>
                  </div>
                </button>
                {/* Desktop Menu */}
                <div className="gap-4 desktopmenu flex items-center">
                  {/* About Viscadia - Dropdown */}
                  <div
                    className="relative group"
                    onMouseEnter={() => handleMouseEnter("about")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Parent Tab */}
                    <Link
                      href={"/about-us"}
                      onClick={() => handleTabClick("About Viscadia")}
                      className={`relative inline-block py-8 text-base font-normal ${
                        activeTab === "About Viscadia"
                          ? 'text-black font-light  group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                          : 'text-[#BD302B] group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                      }`}
                    >
                      About Viscadia
                    </Link>

                    {activeDropdown === "about" && (
                      <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                        {/* Core Values */}
                        <Link
                          href="/core-values"
                          onClick={handleAnySubClick}
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "About Viscadia"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          Our Core Values
                        </Link>

                        {/* Social Impact with sub-dropdown */}
                        <div className="relative group/social">
                          <Link
                            href="/social-impact"
                            onClick={handleAnySubClick}
                            className={`block px-4 py-1 text-sm whitespace-nowrap ${
                              activeTab === "About Viscadia"
                                ? "text-black font-normal"
                                : "text-[#63666A] hover:text-[#BD302B]"
                            }`}
                          >
                            Social Impact
                          </Link>

                          <div className="absolute top-0 ms-1 left-full hidden group-hover/social:block bg-white shadow-xl w-max z-50">
                            <Link
                              href="/charity-water"
                              onClick={handleAnySubClick}
                              className={`block px-4 py-1 text-sm whitespace-nowrap ${
                                activeTab === "About Viscadia"
                                  ? "text-black font-normal"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                            >
                              Charity:water
                            </Link>
                            <Link
                              href="/viscadia-volunteers"
                              onClick={handleAnySubClick}
                              className={`block px-4 py-1 text-sm whitespace-nowrap ${
                                activeTab === "About Viscadia"
                                  ? "text-black font-normal"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                            >
                              Viscadia Volunteers
                            </Link>
                          </div>
                        </div>

                        {/* Press Releases */}
                        <Link
                          href="/news-press-releases"
                          onClick={handleAnySubClick}
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "About Viscadia"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          Latest News and Press Releases
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Forecasting Expertise - Dropdown */}
                  <div
                    className="relative group"
                    onMouseEnter={() => handleMouseEnter("forecasting")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Parent Tab */}
                    <Link
                      href={"/expertise"}
                      onClick={() => handleTabClick("Forecasting Expertise")}
                      className={`relative cursor-pointer inline-block py-8 text-base ${
                        activeTab === "Forecasting Expertise"
                          ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                          : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                      }`}
                    >
                      Forecasting Expertise
                    </Link>

                    {activeDropdown === "forecasting" && (
                      <div className="absolute cursor-pointer tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                        {/* Custom Forecasting Solutions */}
                        <div className="relative group/custom">
                          <Link
                            href="/forecasting-solutions"
                            onClick={() =>
                              handleTabClick("Forecasting Expertise")
                            }
                            className={`block px-4 py-1 text-sm whitespace-nowrap ${
                              activeTab === "Forecasting Expertise"
                                ? "text-black font-normal"
                                : "text-[#63666A] hover:text-[#BD302B]"
                            }`}
                          >
                            Custom Forecasting Solutions
                          </Link>

                          {/* Sub-dropdown */}
                          <div className="absolute top-0 left-full ms-[2px] hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
                            <Link
                              href="/market-research"
                              onClick={() =>
                                handleTabClick("Forecasting Expertise")
                              }
                              className={`block px-4 py-1 text-sm whitespace-nowrap ${
                                activeTab === "Forecasting Expertise"
                                  ? "text-black font-normal"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                            >
                              Market Research
                            </Link>

                            <Link
                              href="/models-and-platforms"
                              onClick={() =>
                                handleTabClick("Forecasting Expertise")
                              }
                              className={`block px-4 py-1 text-sm whitespace-nowrap ${
                                activeTab === "Forecasting Expertise"
                                  ? "text-black font-normal"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                            >
                              Models & Platform
                            </Link>
                            <Link
                              href="/cycle-support"
                              onClick={() =>
                                handleTabClick("Forecasting Expertise")
                              }
                              className={`block px-4 py-1 text-sm whitespace-nowrap ${
                                activeTab === "Forecasting Expertise"
                                  ? "text-black font-normal"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                            >
                              Cycle Support
                            </Link>
                          </div>
                        </div>

                        {/* Other menu items */}
                        <Link
                          href="/therapeutic-areas"
                          onClick={() =>
                            handleTabClick("Forecasting Expertise")
                          }
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "Forecasting Expertise"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          Forecasting in Therapeutic Areas
                        </Link>
                        <Link
                          href="/who-we-serve"
                          onClick={() =>
                            handleTabClick("Forecasting Expertise")
                          }
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "Forecasting Expertise"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          Who We Serve – Clients and Partners
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Case Studies & White Papers - Dropdown */}
                  <div
                    className="relative group"
                    onMouseEnter={() => handleMouseEnter("casestudies")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Parent Tab */}
                    <Link
                      href={"/case-studies"}
                      onClick={() =>
                        handleTabClick("Case Studies & White Papers")
                      }
                      className={`relative cursor-pointer inline-block py-8 text-base ${
                        activeTab === "Case Studies & White Papers"
                          ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                          : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                      }`}
                    >
                      Case Studies & White Papers
                    </Link>

                    {activeDropdown === "casestudies" && (
                      <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                        <Link
                          href="/case-studies#case-study"
                          onClick={() =>
                            handleTabClick("Case Studies & White Papers")
                          }
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "Case Studies & White Papers"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          Case Studies
                        </Link>
                        <Link
                          href="/case-studies#white-paper"
                          onClick={() =>
                            handleTabClick("Case Studies & White Papers")
                          }
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "Case Studies & White Papers"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          White Papers
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Leadership */}
                  <div
                    className="relative group"
                    onMouseEnter={() => handleMouseEnter("leadership")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link href="/leadership/">
                      <span
                        onClick={() => handleTabClick("Leadership")}
                        className={`relative inline-block py-8 text-base ${
                          activeTab === "Leadership"
                            ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                            : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                        }`}
                      >
                        Leadership
                      </span>
                    </Link>
                  </div>

                  {/* Events & Webinars */}
                  <div
                    className="relative group"
                    onMouseEnter={() => handleMouseEnter("events")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      onClick={() => handleTabClick("Events & Webinars")}
                      className="relative cursor-pointer inline-block py-2 text-base font-normal text-[#BD302B] group-hover:text-black"
                    >
                      <span
                        className={`relative inline-block
    ${
      isEventsWebinarsActive()
        ? 'after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-full after:bg-black'
        : 'group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-[-6px] group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
    }`}
                      >
                        Events & Webinars
                      </span>
                    </button>

                    {activeDropdown === "events" && (
                      <div className="absolute tracking-wide top- mt-0 left-0 w-max bg-white shadow-xl z-50">
                        {/* EVENTS DROPDOWN */}
                        <div className="relative group/custom">
                          <Link
                            href="/events"
                            onClick={() => handleTabClick("Events")}
                            className={`block px-4 py-1 text-sm whitespace-nowrap ${
                              isEventsActive()
                                ? "text-[#B32028] font-normal"
                                : "text-[#63666A] hover:text-[#BD302B]"
                            }`}
                          >
                            Events
                          </Link>

                          {/* SUB-DROPDOWN for Events */}
                          <div className="absolute top-0 ms-[2px] left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
                            <Link
                              href="/intellus-institute-2025"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "INTELLUS INSTITUTE 2025"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("INTELLUS INSTITUTE 2025")
                              }
                            >
                              INTELLUS INSTITUTE 2025
                            </Link>

                            <Link
                              href="/fpw-2025"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "FPW 2025"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() => handleTabClick("FPW 2025")}
                            >
                              FPW 2025
                            </Link>

                            <Link
                              href="/bio-international-convention-2025"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "BIO 2025"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() => handleTabClick("BIO 2025")}
                            >
                              BIO 2025
                            </Link>

                            <Link
                              href="/pmsa-usa-2025"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "PMSA USA 2025"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() => handleTabClick("PMSA USA 2025")}
                            >
                              PMSA USA 2025
                            </Link>

                            <Link
                              href="/pmrc-eu-2025"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "PMRC EU 2025"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() => handleTabClick("PMRC EU 2025")}
                            >
                              PMRC EU 2025
                            </Link>

                            <Link
                              href="/intellus-summit-2025"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "INTELLUS SUMMIT 2025"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("INTELLUS SUMMIT 2025")
                              }
                            >
                              INTELLUS SUMMIT 2025
                            </Link>

                            <Link
                              href="/pmrc-usa-2025"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "PMRC USA 2025"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() => handleTabClick("PMRC USA 2025")}
                            >
                              PMRC USA 2025
                            </Link>

                            <Link
                              href="/new-product-planning-summit"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "NPP 2024"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() => handleTabClick("NPP 2024")}
                            >
                              NPP 2024
                            </Link>
                          </div>
                        </div>

                        {/* WEBINARS DROPDOWN */}
                        <div className="relative group/custom">
                          <Link
                            href="/webinars"
                            onClick={() => handleTabClick("Webinars")}
                            className={`block px-4 py-1 text-sm whitespace-nowrap ${
                              isWebinarsActive()
                                ? "text-[#B32028] font-normal"
                                : "text-[#63666A] hover:text-[#BD302B]"
                            }`}
                          >
                            Webinars
                          </Link>

                          {/* SUB-DROPDOWN for Webinars */}
                          <div className="absolute top-0 ms-[2px] left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
                            <Link
                              href="/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "Unpacking Vaccine Forecasting"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("Unpacking Vaccine Forecasting")
                              }
                            >
                              Unpacking Vaccine Forecasting: Key Market Insights
                              and Forecast Modeling Fundamentals
                            </Link>

                            <Link
                              href="/developing_successful_eu_pharma_and_medtech_forecasts"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "EU Pharma and MedTech Forecasts"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick(
                                  "EU Pharma and MedTech Forecasts"
                                )
                              }
                            >
                              The Devil is in the Details – A Checklist for
                              Developing Successful EU Pharma and MedTech
                              Forecasts
                            </Link>

                            <Link
                              href="/strategies-for-developing-successful-global-med-tech-forecasts"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "Global MedTech Forecasts"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("Global MedTech Forecasts")
                              }
                            >
                              Strategies for Developing Successful Global Med
                              Tech Forecasts
                            </Link>

                            <Link
                              href="/forecasting-cervical-cancer-treatment-trends-and-events"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "Cervical Cancer Forecasts"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("Cervical Cancer Forecasts")
                              }
                            >
                              Forecasting Cervical Cancer Treatment Trends and
                              Events
                            </Link>

                            <Link
                              href="/incorporating-risk-in-early-stage-forecasts"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "Early-Stage Risk Forecasts"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("Early-Stage Risk Forecasts")
                              }
                            >
                              Incorporating Risk in Early-Stage Forecasts
                            </Link>

                            <Link
                              href="/begin-with-the-end-in-mind"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "Begin With The End"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("Begin With The End")
                              }
                            >
                              Begin with the End in Mind
                            </Link>

                            <Link
                              href="/estimating-bolus-patients"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "Estimating Bolus Patients"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("Estimating Bolus Patients")
                              }
                            >
                              Estimating Bolus Patients
                            </Link>

                            <Link
                              href="/breastcancerwebinar"
                              className={`block px-4 py-1 text-sm ${
                                activeTab === "Breast Cancer Forecasting"
                                  ? "text-[#BD302B]"
                                  : "text-[#63666A] hover:text-[#BD302B]"
                              }`}
                              onClick={() =>
                                handleTabClick("Breast Cancer Forecasting")
                              }
                            >
                              Breast Cancer Forecasting
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Join Viscadia */}
                  <div
                    className="relative group"
                    onMouseEnter={() => handleMouseEnter("join")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Parent Tab */}
                    <Link
                      href={"/join-viscadia"}
                      onClick={() => handleTabClick("Join Viscadia")}
                      className={`relative cursor-pointer inline-block py-8 text-base ${
                        activeTab === "Join Viscadia"
                          ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-6 after:h-[3px] after:w-full after:bg-black'
                          : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-6 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
                      }`}
                    >
                      Join Viscadia
                    </Link>

                    {activeDropdown === "join" && (
                      <div className="absolute tracking-wide top-[72px] left-0 w-max bg-white shadow-xl z-50">
                        <Link
                          href="/life-at-viscadia"
                          onClick={() => handleTabClick("Join Viscadia")}
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "Join Viscadia"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          Life at Viscadia
                        </Link>
                        <Link
                          href="/careers"
                          onClick={() => handleTabClick("Join Viscadia")}
                          className={`block px-4 py-1 text-sm whitespace-nowrap ${
                            activeTab === "Join Viscadia"
                              ? "text-black font-normal"
                              : "text-[#63666A] hover:text-[#BD302B]"
                          }`}
                        >
                          Careers
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
                {/* Desktop Contact Us Button */}
                <Link href="/contact-us" className="contactus">
                  <button className="cursor-pointer bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-3 xl:px-5 py-1 text-base font-light">
                    Contact Us
                  </button>
                </Link>
              </div>
              {/* Mobile Menu with Smooth Transition */}
              {isMobileMenuOpen && (
                <div className="xl:hidden bg-white shadow-xl z-50 transition-all duration-300 ease-in-out">
                  <div className="flex flex-col items-start p-4 animate-slideDown">
                    {/* About Viscadia */}
                    <div className="w-full">
                      <button
                        onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                        className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
                      >
                        About Viscadia
                      </button>
                      {mobileAboutOpen && (
                        <div className="pl-4">
                          <Link
                            href="/core-values"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            Our Core Values
                          </Link>
                          <div className="w-full">
                            <button
                              onClick={() =>
                                setMobileSocialOpen(!mobileSocialOpen)
                              }
                              className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                            >
                              Social Impact
                            </button>
                            {mobileSocialOpen && (
                              <div className="pl-4">
                                <Link
                                  href="/charity-water"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Charity:water
                                </Link>
                                <Link
                                  href="/viscadia-volunteers"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Viscadia Volunteers
                                </Link>
                              </div>
                            )}
                          </div>
                          <Link
                            href="/news-press-releases"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            Latest News and Press Releases
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Forecasting Expertise */}
                    <div className="w-full">
                      <button
                        onClick={() =>
                          setMobileForecastingOpen(!mobileForecastingOpen)
                        }
                        className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
                      >
                        Forecasting Expertise
                      </button>
                      {mobileForecastingOpen && (
                        <div className="pl-4">
                          <div className="w-full">
                            <button
                              onClick={() =>
                                setMobileCustomOpen(!mobileCustomOpen)
                              }
                              className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                            >
                              Custom Forecasting Solutions
                            </button>
                            {mobileCustomOpen && (
                              <div className="pl-4">
                                <div className="w-full">
                                  <button
                                    onClick={() =>
                                      setMobileMarketOpen(!mobileMarketOpen)
                                    }
                                    className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                  >
                                    Market Research
                                  </button>
                                  {mobileMarketOpen && (
                                    <div className="pl-4">
                                      <Link
                                        href="/demand-studies"
                                        className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                      >
                                        Demand Studies
                                      </Link>
                                    </div>
                                  )}
                                </div>
                                <Link
                                  href="/models-and-platforms"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Models & Platform
                                </Link>
                                <Link
                                  href="/cycle-support"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Cycle Support
                                </Link>
                              </div>
                            )}
                          </div>
                          <Link
                            href="/therapeutic-areas"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            Forecasting in Therapeutic Areas
                          </Link>
                          <Link
                            href="/who-we-serve"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            Who We Serve – Clients and Partners
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Case Studies & White Papers */}
                    <div className="w-full">
                      <button
                        onClick={() =>
                          setMobileCaseStudiesOpen(!mobileCaseStudiesOpen)
                        }
                        className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
                      >
                        Case Studies & White Papers
                      </button>
                      {mobileCaseStudiesOpen && (
                        <div className="pl-4">
                          <Link
                            href="/case-studies"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            Case Studies
                          </Link>
                          <Link
                            href="/case-studies"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            White Papers
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Leadership */}
                    <Link
                      href="/leadership/"
                      className="py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
                    >
                      Leadership
                    </Link>

                    {/* Events & Webinars */}
                    <div className="w-full">
                      <button
                        onClick={() =>
                          setMobileEventsWebinarsOpen(!mobileEventsWebinarsOpen)
                        }
                        className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
                      >
                        Events & Webinars
                      </button>
                      {mobileEventsWebinarsOpen && (
                        <div className="pl-4">
                          {/* EVENTS */}
                          <div className="w-full">
                            <button
                              onClick={() =>
                                setMobileEventsOpen(!mobileEventsOpen)
                              }
                              className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                            >
                              Events
                            </button>
                            {mobileEventsOpen && (
                              <div className="pl-4">
                                <Link
                                  href="/events/intellus-institute-2025"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  INTELLUS INSTITUTE 2025
                                </Link>
                                <Link
                                  href="/events/fpw-2025"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  FPW 2025
                                </Link>
                                <Link
                                  href="/events/bio-international-convention-2025"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  BIO 2025
                                </Link>
                                <Link
                                  href="/events/pmsa-usa-2025"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  PMSA USA 2025
                                </Link>
                                <Link
                                  href="/events/pmrc-eu-2025"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  PMRC EU 2025
                                </Link>
                                <Link
                                  href="/events/intellus-summit-2025"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  INTELLUS SUMMIT 2025
                                </Link>
                                <Link
                                  href="/events/pmrc-usa-2025"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  PMRC USA 2025
                                </Link>
                                <Link
                                  href="/events/new-product-planning-summit"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  NPP 2024
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* WEBINARS */}
                          <div className="w-full">
                            <button
                              onClick={() =>
                                setMobileWebinarsOpen(!mobileWebinarsOpen)
                              }
                              className="w-full text-left py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                            >
                              Webinars
                            </button>
                            {mobileWebinarsOpen && (
                              <div className="pl-4">
                                <Link
                                  href="/webinars/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Unpacking Vaccine Forecasting: Key Market
                                  Insights and Forecast Modeling Fundamentals
                                </Link>
                                <Link
                                  href="/webinars/developing_successful_eu_pharma_and_medtech_forecasts"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  The Devil is in the Details – A Checklist for
                                  Developing Successful EU Pharma and MedTech
                                  Forecasts
                                </Link>
                                <Link
                                  href="/webinars/strategies-for-developing-successful-global-med-tech-forecasts"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Strategies for Developing Successful Global
                                  Med Tech Forecasts
                                </Link>
                                <Link
                                  href="/webinars/forecasting-cervical-cancer-treatment-trends-and-events"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Forecasting Cervical Cancer Treatment Trends
                                  and Events
                                </Link>
                                <Link
                                  href="/webinars/incorporating-risk-in-early-stage-forecasts"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Incorporating Risk in Early-Stage Forecasts
                                </Link>
                                <Link
                                  href="/webinars/begin-with-the-end-in-mind"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Begin with the End in Mind
                                </Link>
                                <Link
                                  href="/webinars/estimating-bolus-patients"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Estimating Bolus Patients
                                </Link>
                                <Link
                                  href="/webinars/breastcancerwebinar"
                                  className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                                >
                                  Breast Cancer Forecasting
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Join Viscadia */}
                    <div className="w-full">
                      <button
                        onClick={() => setMobileJoinOpen(!mobileJoinOpen)}
                        className="w-full text-left py-2 text-base font-normal text-[#63666A] hover:text-[#BD302B]"
                      >
                        Join Viscadia
                      </button>
                      {mobileJoinOpen && (
                        <div className="pl-4">
                          <Link
                            href="/life-at-viscadia"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            Life at Viscadia
                          </Link>
                          <Link
                            href="/careers"
                            className="block py-1 text-sm text-[#63666A] hover:text-[#BD302B]"
                          >
                            Careers
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Contact Us */}
                    <Link href="/contact-us">
                      <button className="w-full  bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light mt-2">
                        Contact Us
                      </button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>
          <style jsx>
            {`
              @media (max-width: 1022px) {
                .flex.flex-wrap {
                  display: none;
                }
                .md\\:block.hidden {
                  display: none;
                }
              }

              @keyframes slideDown {
                from {
                  opacity: 0;
                  transform: translateY(-10px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }

              .animate-slideDown {
                animation: slideDown 0.3s ease-out;
              }
            `}
          </style>
        </div>
      </div>
    </div>
  );
};

export default CommonNavbar;
