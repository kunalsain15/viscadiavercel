module.exports = [
"[project]/components/commonNavbar/commonNavbar.jsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// "use client";
// import Link from "next/link";
// import React, { useState, useEffect } from "react";
// import { usePathname } from "next/navigation";
// import axios from "axios";
// const CommonNavbar = () => {
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [activeTab, setActiveTab] = useState("");
//   const [activeMenu, setActiveMenu] = useState("");
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
//   const [mobileSocialOpen, setMobileSocialOpen] = useState(false);
//   const [mobileForecastingOpen, setMobileForecastingOpen] = useState(false);
//   const [mobileCustomOpen, setMobileCustomOpen] = useState(false);
//   const [mobileMarketOpen, setMobileMarketOpen] = useState(false);
//   const [mobileCaseStudiesOpen, setMobileCaseStudiesOpen] = useState(false);
//   const [isBold, setIsBold] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [events, setEvents] = useState([]);
//   const [webinars, setWebinars] = useState([]);
//   const [mobileEventsWebinarsOpen, setMobileEventsWebinarsOpen] =
//     useState(false);
//   const [isDropdownItemClickedcasestudy, setIsDropdownItemClickedcasestudy] =
//     useState(false);
//   const [isDropdownItemClickedviscadia, setIsDropdownItemClickedviscadia] =
//     useState(false);
//   const [isDropdownItemClicked, setIsDropdownItemClicked] = useState("");
//   const [
//     isDropdownItemClickedforecasting,
//     setIsDropdownItemClickedforecasting,
//   ] = useState("");
//   const [isSocialImpact, setIsSocialImpact] = useState(false);
//   const [mobileEventsOpen, setMobileEventsOpen] = useState(false);
//   const [mobileWebinarsOpen, setMobileWebinarsOpen] = useState(false);
//   const [mobileJoinOpen, setMobileJoinOpen] = useState(false);
//   const pathname = usePathname();
//   const handleMouseEnter = (dropdown) => {
//     setActiveDropdown(dropdown);
//   };
//   const handleMouseLeave = () => {
//     setActiveDropdown(null);
//   };
//   useEffect(() => {
//     if (
//       pathname === "/expertise" ||
//       pathname === "/forecasting-solutions" ||
//       pathname === "/market-research" ||
//       pathname === "/demand-studies" ||
//       pathname === "/models-and-platforms" ||
//       pathname === "/cycle-support" ||
//       pathname === "/therapeutic-areas" ||
//       pathname === "/who-we-serve"
//     ) {
//       setActiveTab("Forecasting Expertise");
//     } else if (
//       pathname === "/case-studies" ||
//       pathname === "/case-studies#case-study" ||
//       pathname === "/case-studies#white-paper"
//     ) {
//       setActiveTab("Case Studies & White Papers");
//     } else if (
//       pathname === "/events" ||
//       pathname.startsWith("/events/") ||
//       pathname === "/webinars" ||
//       pathname.startsWith("/webinars/")
//     ) {
//       setActiveTab("Events & Webinars");
//     } else if (
//       pathname === "/about-us" ||
//       pathname === "/core-values" ||
//       pathname === "/social-impact" ||
//       pathname === "/charity-water" ||
//       pathname === "/viscadia-volunteers" ||
//       pathname === "/news-press-releases"
//     ) {
//       setActiveTab("About Viscadia");
//     } else if (pathname === "/leadership") {
//       setActiveTab("Leadership");
//     } else if (
//       pathname === "/life-at-viscadia" ||
//       pathname === "/careers" ||
//       pathname === "/join-viscadia"
//     ) {
//       setActiveTab("Join Viscadia");
//     } else {
//       setActiveTab("");
//     }
//   }, [pathname]);
//   const handleTabClick = (tabName) => {
//     setActiveTab(tabName);
//   };
//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };
//   const eventsItems = [
//     "Events",
//     "INTELLUS INSTITUTE 2025",
//     "FPW 2025",
//     "BIO 2025",
//     "PMSA USA 2025",
//     "PMRC EU 2025",
//     "INTELLUS SUMMIT 2025",
//     "PMRC USA 2025",
//     "NPP 2024",
//   ];
//   const webinarsItems = [
//     "Webinars",
//     "Unpacking Vaccine Forecasting",
//     "EU Pharma and MedTech Forecasts",
//     "Global MedTech Forecasts",
//     "Cervical Cancer Forecasts",
//     "Early-Stage Risk Forecasts",
//     "Begin With The End",
//     "Estimating Bolus Patients",
//     "Breast Cancer Forecasting",
//   ];
//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const res = await axios.get("https://api.viscadia.com/api/v1/events");
//         if (res.data?.success) {
//           setEvents(res.data.data);
//         }
//       } catch (error) {
//         console.error("Error fetching events:", error);
//       }
//     };
//     fetchEvents();
//   }, []);
//   useEffect(() => {
//     const fetchWebinars = async () => {
//       try {
//         const res = await axios.get("https://api.viscadia.com/api/v1/webinar");
//         if (res.data?.success) {
//           setWebinars(res.data.data);
//         }
//       } catch (error) {
//         console.error("Error fetching webinars:", error);
//       }
//     };
//     fetchWebinars();
//   }, []);
//   return (
//     <div className="fixed sm:h-auto sm:pt-0 pt-1 top-0 left-0 right-0 bg-white z-50 md:shadow-[0_2px_6.6px_0_#00000014]">
//       <div className="container max-w-7xl px-2 md:px-2 mx-auto navbarmain items-center justify-center">
//         <div className="relative">
//           <nav className="navbarsight relative z-50">
//             <div className="mx-auto">
//               <div className="flex justify-between mx-auto cursor-pointer items-center">
//                 <div className="flex items-center">
//                   <Link href={"/"}>
//                     <img
//                       src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg"
//                       className="logonavbar cursor-pointer"
//                       alt="Flowbite Logo"
//                     />
//                   </Link>
//                 </div>
//                 <button
//                   onClick={toggleMobileMenu}
//                   className="p-1 hamburger"
//                 >
//                   {isMobileMenuOpen ? (
//                     <svg
//                       className="w-6 h-6 text-[#4A4E51]"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M6 18L18 6M6 6l12 12"
//                       />
//                     </svg>
//                   ) : (
//                     <svg
//                       className="w-6 h-6 text-[#4A4E51]"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M4 6h16M4 12h16M4 18h16"
//                       />
//                     </svg>
//                   )}
//                 </button>
//                 {/* Desktop Menu */}
//                 <div className="desktophead mx-auto flex items-center gap-6">
//                   <div className="desktopmenu ml-6 mx-auto flex items-center">
//                     <div
//                       className="relative group"
//                       onMouseEnter={() => handleMouseEnter("about")}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <Link
//                         href={"/about-us"}
//                         onClick={() => {
//                           handleTabClick("About Viscadia");
//                           setIsDropdownItemClicked(false);
//                         }}
//                         className={`relative inline-block headevents [word-spacing:1px] py-5 tracking-normal text-base font-normal ${activeTab === "About Viscadia"
//                           ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-3 after:h-[3px] after:w-full after:bg-black'
//                           : 'text-[#BD302B] group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-3 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                           }`}
//                       >
//                         About Viscadia
//                       </Link>
//                       {activeDropdown === "about" && (
//                         <div className="absolute tracking-normal top-[65px] left-0 w-max bg-white shadow-xl z-50">
//                           {/* Core Values */}
//                           <Link
//                             href="/core-values"
//                             onClick={() => {
//                               setIsDropdownItemClicked("core-values");
//                               setActiveTab("About Viscadia");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClicked === "core-values"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] font-normal hover:text-[#BD302B]"
//                               }`}
//                           >
//                             Our Core Values
//                           </Link>
//                           <div className="relative group/social">
//                             <Link
//                               href="/social-impact"
//                               onClick={() => {
//                                 setIsDropdownItemClicked("social-impact");
//                                 setActiveTab("About Viscadia");
//                               }}
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClicked === "social-impact"
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] font-normal hover:text-[#BD302B]"
//                                 }`}
//                             >
//                               Social Impact
//                             </Link>
//                             <div className="absolute top-0 ms-[2px] left-full hidden group-hover/social:block bg-white shadow-xl w-max z-50">
//                               <Link
//                                 href="/charity-water"
//                                 onClick={() => {
//                                   setIsDropdownItemClicked("charity-water");
//                                   setActiveTab("About Viscadia");
//                                 }}
//                                 className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClicked === "charity-water"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] font-normal hover:text-[#BD302B]"
//                                   }`}
//                               >
//                                 Charity:water
//                               </Link>
//                               <Link
//                                 href="/viscadia-volunteers"
//                                 onClick={() => {
//                                   setIsDropdownItemClicked(
//                                     "viscadia-volunteers"
//                                   );
//                                   setActiveTab("About Viscadia");
//                                 }}
//                                 className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClicked ===
//                                   "viscadia-volunteers"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] font-normal hover:text-[#BD302B]"
//                                   }`}
//                               >
//                                 Viscadia Volunteers
//                               </Link>
//                             </div>
//                           </div>
//                           <Link
//                             href="/news-press-releases"
//                             onClick={() => {
//                               setIsDropdownItemClicked("news-press-releases");
//                               setActiveTab("About Viscadia");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClicked === "news-press-releases"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] font-normal hover:text-[#BD302B]"
//                               }`}
//                           >
//                             Latest News and Press Releases
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                     <div
//                       className="relative group"
//                       onMouseEnter={() => handleMouseEnter("forecasting")}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <Link
//                         href={"/expertise"}
//                         onClick={() => {
//                           handleTabClick("Forecasting Expertise");
//                           setIsDropdownItemClickedforecasting("");
//                         }}
//                         className={`relative inline-block [word-spacing:1px] py-5 text-base font-normal ${activeTab === "Forecasting Expertise"
//                           ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:bottom-3 after:h-[3px] after:w-full after:bg-black'
//                           : 'text-[#BD302B] group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-3 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                           }`}
//                       >
//                         Forecasting Expertise
//                       </Link>
//                       {activeDropdown === "forecasting" && (
//                         <div className="absolute tracking-wide top-[65px] left-0 w-max bg-white shadow-xl z-50">
//                           <div className="relative group/custom">
//                             <Link
//                               href="/forecasting-solutions"
//                               onClick={() => {
//                                 setIsDropdownItemClickedforecasting(
//                                   "forecasting-solutions"
//                                 );
//                                 setActiveTab("Forecasting Expertise");
//                               }}
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedforecasting ===
//                                 "forecasting-solutions"
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] hover:text-[#BD302B]"
//                                 }`}
//                             >
//                               Custom Forecasting Solutions
//                             </Link>
//                             <div className="absolute top-0 ms-[2px] left-full hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                               <div className="relative group/market">
//                                 <Link
//                                   href="/market-research"
//                                   onClick={() => {
//                                     setIsDropdownItemClickedforecasting(
//                                       "market-research"
//                                     );
//                                     setActiveTab("Forecasting Expertise");
//                                   }}
//                                   className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedforecasting ===
//                                     "market-research"
//                                     ? "text-black font-normal"
//                                     : "text-[#63666A] hover:text-[#BD302B]"
//                                     }`}
//                                 >
//                                   Market Research
//                                 </Link>
//                                 <div className="absolute top-0 ms-[2px] left-full hidden group-hover/market:block bg-white shadow-xl w-max z-50">
//                                   <Link
//                                     href="/demand-studies"
//                                     onClick={() => {
//                                       setIsDropdownItemClickedforecasting(
//                                         "demand-studies"
//                                       );
//                                       setActiveTab("Forecasting Expertise");
//                                     }}
//                                     className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedforecasting ===
//                                       "demand-studies"
//                                       ? "text-black font-normal"
//                                       : "text-[#63666A] hover:text-[#BD302B]"
//                                       }`}
//                                   >
//                                     Demand Studies
//                                   </Link>
//                                 </div>
//                               </div>
//                               <Link
//                                 href="/models-and-platforms"
//                                 onClick={() => {
//                                   setIsDropdownItemClickedforecasting(
//                                     "models-and-platforms"
//                                   );
//                                   setActiveTab("Forecasting Expertise");
//                                 }}
//                                 className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedforecasting ===
//                                   "models-and-platforms"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                                   }`}
//                               >
//                                 Models & Platform
//                               </Link>
//                               <Link
//                                 href="/cycle-support"
//                                 onClick={() => {
//                                   setIsDropdownItemClickedforecasting(
//                                     "cycle-support"
//                                   );
//                                   setActiveTab("Forecasting Expertise");
//                                 }}
//                                 className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedforecasting ===
//                                   "cycle-support"
//                                   ? "text-black font-normal"
//                                   : "text-[#63666A] hover:text-[#BD302B]"
//                                   }`}
//                               >
//                                 Cycle Support
//                               </Link>
//                             </div>
//                           </div>
//                           <Link
//                             href="/therapeutic-areas"
//                             onClick={() => {
//                               setIsDropdownItemClickedforecasting(
//                                 "therapeutic-areas"
//                               );
//                               setActiveTab("Forecasting Expertise");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedforecasting ===
//                               "therapeutic-areas"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                           >
//                             Forecasting in Therapeutic Areas
//                           </Link>
//                           <Link
//                             href="/who-we-serve"
//                             onClick={() => {
//                               setIsDropdownItemClickedforecasting(
//                                 "who-we-serve"
//                               );
//                               setActiveTab("Forecasting Expertise");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedforecasting ===
//                               "who-we-serve"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                           >
//                             Who We Serve – Clients and Partners
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                     <div
//                       className="relative group"
//                       onMouseEnter={() => handleMouseEnter("casestudies")}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <Link href="/case-studies">
//                         <span
//                           onClick={() => {
//                             handleTabClick("Case Studies & White Papers");
//                             setIsDropdownItemClickedcasestudy(false);
//                           }}
//                           className={`relative [word-spacing:1px] inline-block py-5 text-base font-normal ${activeTab === "Case Studies & White Papers"
//                             ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:bottom-3 after:h-[3px] after:w-full after:bg-black'
//                             : 'text-[#BD302B] group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-3 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                             }`}
//                         >
//                           Case Studies & White Papers
//                         </span>
//                       </Link>
//                       {activeDropdown === "casestudies" && (
//                         <div className="absolute tracking-normal top-[65px] left-0 w-max bg-white shadow-xl z-50">
//                           <Link
//                             href="/case-studies#case-study"
//                             onClick={() => {
//                               setIsDropdownItemClickedcasestudy("case-study");
//                               setActiveTab("Case Studies & White Papers");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedcasestudy === "case-study"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] font-normal hover:text-[#BD302B]"
//                               }`}
//                           >
//                             Case Studies
//                           </Link>
//                           <Link
//                             href="/case-studies#white-paper"
//                             onClick={() => {
//                               setIsDropdownItemClickedcasestudy("white-paper");
//                               setActiveTab("Case Studies & White Papers");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedcasestudy === "white-paper"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] font-normal hover:text-[#BD302B]"
//                               }`}
//                           >
//                             White Papers
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                     {/* Leadership */}
//                     <div
//                       className="relative group"
//                       onMouseEnter={() => handleMouseEnter("leadership")}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <Link href="/leadership/">
//                         <span
//                           onClick={() => handleTabClick("Leadership")}
//                           className={`relative [word-spacing:1px] font-normal inline-block py-5 text-base ${activeTab === "Leadership"
//                             ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:bottom-3 after:h-[3px] after:w-full after:bg-black'
//                             : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-3 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                             }`}
//                         >
//                           Leadership
//                         </span>
//                       </Link>
//                     </div>
//                     <div
//                       className="relative group eventsrepsonsive"
//                       onMouseEnter={() => handleMouseEnter("events")}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <span
//                         onClick={() => handleTabClick("Events & Webinars")}
//                         className={`relative [word-spacing:1px] cursor-pointer inline-block py-5 text-base ${activeTab === "Events & Webinars"
//                           ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:bottom-3 after:h-[3px] after:w-full after:bg-black'
//                           : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-3 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                           }`}
//                       >
//                         Events & Webinars
//                       </span>
//                       {activeDropdown === "events" && (
//                         <div className="absolute cursor-pointer tracking-normal top-[65px] left-0 w-max bg-white shadow-xl z-50 group-hover:block">
//                           <div className="relative group/custom">
//                             <Link
//                               href="/events"
//                               onClick={() => setIsDropdownItemClicked("events")}
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClicked === "events"
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] hover:text-[#BD302B]"
//                                 }`}
//                             >
//                               Events
//                             </Link>
//                             <div className="absolute top-0 left-full ms-[2px] hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                               {events?.map((event) => (
//                                 <Link
//                                   key={event.id}
//                                   href={`/events/${event.slug}`}
//                                   onClick={() =>
//                                     setIsDropdownItemClicked(event.slug)
//                                   }
//                                   className={`block px-4 py-1 text-sm whitespace-nowrap  ${isDropdownItemClicked === event.slug
//                                     ? "text-black font-normal"
//                                     : "text-[#63666A] hover:text-[#BD302B]"
//                                     }`}
//                                 >
//                                   {event.title}
//                                 </Link>
//                               ))}
//                             </div>
//                           </div>
//                           <div className="relative z-[9999] group/custom">
//                             <Link
//                               href="/webinars"
//                               onClick={() =>
//                                 setIsDropdownItemClicked("webinars")
//                               }
//                               className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClicked === "webinars"
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] hover:text-[#BD302B]"
//                                 }`}
//                             >
//                               Webinars
//                             </Link>
//                             <div className="absolute top-0 left-full  ms-[2px] hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                               {/* {webinars?.map((Webinar) => (
//                                 <Link
//                                   key={Webinar.id}
//                                   href={`/webinars/${Webinar.slug}`}
//                                   className="block px-4 py-1 text-sm whitespace-nowrap text-[#63666A] hover:text-[#BD302B] capitalize"
//                                 >
//                                   {Webinar.slug.replace(/-/g, " ")}
//                                 </Link>
//                               ))} */}
//                               {webinars?.map((Webinar) => (
//                                 <Link
//                                   key={Webinar.id}
//                                   href={`/webinars/${Webinar.slug}`}
//                                   onClick={() =>
//                                     setIsDropdownItemClicked(Webinar.slug)
//                                   }
//                                   className={`block px-4 py-1 text-sm whitespace-nowrap  ${isDropdownItemClicked === Webinar.slug
//                                     ? "text-black font-normal"
//                                     : "text-[#63666A] hover:text-[#BD302B]"
//                                     }`}
//                                 >
//                                   {Webinar.sub_heading}
//                                 </Link>
//                               ))}
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                     <div
//                       className="relative group eventsrepsonsive"
//                       onMouseEnter={() => handleMouseEnter("join")}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <Link
//                         href={"/join-viscadia"}
//                         onClick={() => {
//                           handleTabClick("Join Viscadia");
//                           setIsDropdownItemClickedviscadia(false);
//                         }}
//                         className={`relative [word-spacing:1px] inline-block py-5 text-base ${activeTab === "Join Viscadia"
//                           ? `text-black ${isBold ? "font-bold" : "font-normal"
//                           } after:content-[""] after:absolute after:left-0 after:bottom-3 after:h-[3px] after:w-full after:bg-black`
//                           : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:bottom-3 group-hover:after:h-[3px] group-hover:after:w-full group-hover:after:bg-black'
//                           }`}
//                       >
//                         Join Viscadia
//                       </Link>
//                       {activeDropdown === "join" && (
//                         <div className="absolute tracking-normal top-[65px] left-0 w-max bg-white shadow-xl z-50">
//                           <Link
//                             href="/life-at-viscadia"
//                             onClick={() => {
//                               setIsDropdownItemClickedviscadia("life");
//                               setActiveTab("Join Viscadia");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedviscadia === "life"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                           >
//                             Life at Viscadia
//                           </Link>
//                           <Link
//                             href="/careers"
//                             onClick={() => {
//                               setIsDropdownItemClickedviscadia("career");
//                               setActiveTab("Join Viscadia");
//                             }}
//                             className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedviscadia === "career"
//                               ? "text-black font-normal"
//                               : "text-[#63666A] hover:text-[#BD302B]"
//                               }`}
//                           >
//                             Careers
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                   <Link href="/contact-us" className="contactus ">
//                     <button className="cursor-pointer bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-3 xl:px-5 py-[5.5px] text-base font-light">
//                       Contact Us
//                     </button>
//                   </Link>
//                 </div>
//                 {/* Desktop Contact Us Button */}
//                 <Link href="/contact-us" className="contactusdesktop ">
//                   <button className="cursor-pointer bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-3 xl:px-5 py-[5.5px] text-base font-light">
//                     Contact Us
//                   </button>
//                 </Link>
//               </div>
//               <div className="text-center eventsrepsonsivelg gap-5 flex mx-auto justify-center">
//                 {/* Events & Webinars - Dropdown */}
//                 <div
//                   className="relative group eventsrepsonsivelg"
//                   onMouseEnter={() => handleMouseEnter("events")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   {/* Parent Tab */}
//                   <span
//                     onClick={() => handleTabClick("Events & Webinars")}
//                     className={`relative cursor-pointer eventsrepsonsivelg inline-block text-base ${activeTab === "Events & Webinars"
//                       ? 'text-black font-normal after:content-[""] after:absolute after:left-0 after:-bottom-[6px] after:h-[3px] after:w-full after:bg-black'
//                       : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:-bottom-[2px] group-hover:after:h-[2px] group-hover:after:w-full group-hover:after:bg-black'
//                       }`}
//                   >
//                     Events & Webinars
//                   </span>
//                   {activeDropdown === "events" && (
//                     <div className="absolute text-left eventsrepsonsivelg cursor-pointer tracking-wide top-[40px] left-0 w-max bg-white shadow-xl z-50 group-hover:block">
//                       {/* Events Menu */}
//                       <div className="relative group/custom">
//                         <Link
//                           href="/events"
//                           className="block px-4 py-1 text-sm whitespace-nowrap text-[#63666A] hover:text-[#BD302B]"
//                         >
//                           Events
//                         </Link>
//                         {/* Sub-dropdown for Events */}
//                         <div className="absolute top-0 left-full ms-[2px] hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                           {events?.map((event) => (
//                             <Link
//                               key={event.id}
//                               href={`/events/${event.slug}`}
//                               onClick={() =>
//                                 setIsDropdownItemClicked(event.slug)
//                               }
//                               className={`block px-4 py-1 text-sm whitespace-nowrap  ${isDropdownItemClicked === event.slug
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] hover:text-[#BD302B]"
//                                 }`}
//                             >
//                               {/* {event.slug.replace(/-/g, " ")} */}
//                               {event.title}
//                             </Link>
//                           ))}
//                         </div>
//                       </div>
//                       {/* Webinars Menu */}
//                       <div className="relative group/custom">
//                         <Link
//                           href="/webinars"
//                           className="block px-4 py-1 text-sm whitespace-nowrap text-[#63666A] hover:text-[#BD302B]"
//                         >
//                           Webinars
//                         </Link>
//                         {/* Sub-dropdown for Webinars */}
//                         <div className="absolute top-0 left-full ms-[2px] hidden group-hover/custom:block bg-white shadow-xl w-max z-50">
//                           {webinars?.map((Webinar) => (
//                             <Link
//                               key={Webinar.id}
//                               href={`/webinars/${Webinar.slug}`}
//                               onClick={() =>
//                                 setIsDropdownItemClicked(Webinar.slug)
//                               }
//                               className={`block px-4 py-1 text-sm whitespace-nowrap  ${isDropdownItemClicked === Webinar.slug
//                                 ? "text-black font-normal"
//                                 : "text-[#63666A] hover:text-[#BD302B]"
//                                 }`}
//                             >
//                               {/* {Webinar.slug.replace(/-/g, " ")} */}
//                               {Webinar.sub_heading}
//                             </Link>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//                 <div
//                   className="relative group mb-8 eventsrepsonsivelg"
//                   onMouseEnter={() => handleMouseEnter("join")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <Link
//                     href={"/join-viscadia"}
//                     onClick={() => {
//                       handleTabClick("Join Viscadia");
//                       setIsDropdownItemClickedviscadia(false);
//                     }}
//                     className={`relative inline-block py-0 text-base ${activeTab === "Join Viscadia"
//                       ? `text-black ${isBold ? "font-bold" : "font-normal"
//                       } after:content-[""] after:absolute after:left-0 after:-bottom-[2px] after:h-[2px] after:w-full after:bg-black`
//                       : 'text-[#BD302B] font-normal group-hover:text-black group-hover:after:content-[""] group-hover:after:absolute group-hover:after:left-0 group-hover:after:-bottom-[2px] group-hover:after:h-[2px] group-hover:after:w-full group-hover:after:bg-black'
//                       }`}
//                   >
//                     Join Viscadia
//                   </Link>
//                   {activeDropdown === "join" && (
//                     <div className="absolute tracking-wide top-[40px] left-0 w-max bg-white shadow-xl z-50">
//                       <Link
//                         href="/life-at-viscadia"
//                         onClick={() => setIsDropdownItemClickedviscadia(true)}
//                         className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedviscadia
//                           ? "text-black font-normal"
//                           : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                       >
//                         Life at Viscadia
//                       </Link>
//                       <Link
//                         href="/careers"
//                         onClick={() => setIsDropdownItemClickedviscadia(true)}
//                         className={`block px-4 py-1 text-sm whitespace-nowrap ${isDropdownItemClickedviscadia
//                           ? "text-black font-normal "
//                           : "text-[#63666A] hover:text-[#BD302B]"
//                           }`}
//                       >
//                         Careers
//                       </Link>
//                     </div>
//                   )}
//                 </div>
//               </div>
//               {isMobileMenuOpen && (
//                 <div
//                   className={`xl:hidden bg-white shadow-xl z-50 overflow-hidden ${isMobileMenuOpen ? "animate-slideDown" : "animate-slideUp"
//                     }`}
//                 >
//                   <div className="flex flex-col items-start p-4 animate-slideDown">
//                     <div className="w-full">
//                       <button
//                         onClick={() => {
//                           if (!mobileAboutOpen) {
//                             setMobileAboutOpen(true);
//                           } else {
//                             window.location.href = "/about-us";
//                           }
//                           setActiveMenu("about");
//                         }}
//                         className={`w-full text-left py-2 text-base ${activeMenu === "about"
//                           ? "text-[#BD302B] font-normal"
//                           : "text-[#63666A] font-normal"
//                           } hover:text-[#BD302B']`}
//                       >
//                         About Viscadia
//                       </button>
//                       {mobileAboutOpen && (
//                         <div className="pl-4">
//                           <Link
//                             href="/core-values"
//                             onClick={() => {
//                               setActiveMenu("coreValues");
//                               setIsMobileMenuOpen(false);
//                             }}
//                             className={`block py-1 text-sm ${activeMenu === "coreValues"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             Our Core Values
//                           </Link>
//                           <div className="w-full">
//                             <button
//                               onClick={() => {
//                                 if (!mobileSocialOpen) {
//                                   setMobileSocialOpen(true);
//                                 } else {
//                                   window.location.href = "/social-impact";
//                                 }
//                                 setActiveMenu("socialImpact");
//                               }}
//                               className={`w-full text-left py-1 text-sm ${activeMenu === "socialImpact"
//                                 ? "text-[#BD302B]"
//                                 : "text-[#63666A]"
//                                 } hover:text-[#BD302B]`}
//                             >
//                               Social Impact
//                             </button>
//                             {mobileSocialOpen && (
//                               <div className="pl-4">
//                                 <Link
//                                   href="/charity-water"
//                                   onClick={() => {
//                                     setActiveMenu("charityWater");
//                                     setIsMobileMenuOpen(false);
//                                   }}
//                                   className={`block py-1 text-sm ${activeMenu === "charityWater"
//                                     ? "text-[#BD302B]"
//                                     : "text-[#63666A]"
//                                     } hover:text-[#BD302B]`}
//                                 >
//                                   Charity:water
//                                 </Link>
//                                 <Link
//                                   href="/viscadia-volunteers"
//                                   onClick={() => {
//                                     setActiveMenu("volunteers");
//                                     setIsMobileMenuOpen(false);
//                                   }}
//                                   className={`block py-1 text-sm ${activeMenu === "volunteers"
//                                     ? "text-[#BD302B]"
//                                     : "text-[#63666A]"
//                                     } hover:text-[#BD302B]`}
//                                 >
//                                   Viscadia Volunteers
//                                 </Link>
//                               </div>
//                             )}
//                           </div>
//                           <Link
//                             href="/news-press-releases"
//                             onClick={() => {
//                               setActiveMenu("news");
//                               setIsMobileMenuOpen(false);
//                             }}
//                             className={`block py-1 text-sm ${activeMenu === "news"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             Latest News and Press Releases
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                     {/* Forecasting Expertise */}
//                     <div className="w-full">
//                       <button
//                         onClick={() => {
//                           if (!mobileForecastingOpen) {
//                             setMobileForecastingOpen(true);
//                           } else {
//                             window.location.href = "/expertise";
//                           }
//                           setActiveMenu("forecasting");
//                         }}
//                         className={`w-full text-left py-2 text-base font-normal ${activeMenu === "forecasting"
//                           ? "text-[#BD302B]"
//                           : "text-[#63666A]"
//                           } hover:text-[#BD302B]`}
//                       >
//                         Forecasting Expertise
//                       </button>
//                       {mobileForecastingOpen && (
//                         <div className="pl-4">
//                           <div className="w-full">
//                             <button
//                               onClick={() => {
//                                 if (!mobileCustomOpen) {
//                                   setMobileCustomOpen(true);
//                                 } else {
//                                   window.location.href =
//                                     "/forecasting-solutions";
//                                 }
//                                 setActiveMenu("customForecasting");
//                               }}
//                               className={`w-full text-left py-1 text-sm ${activeMenu === "customForecasting"
//                                 ? "text-[#BD302B]"
//                                 : "text-[#63666A]"
//                                 } hover:text-[#BD302B]`}
//                             >
//                               Custom Forecasting Solutions
//                             </button>
//                             {mobileCustomOpen && (
//                               <div className="pl-4">
//                                 <div className="w-full">
//                                   <button
//                                     onClick={() => {
//                                       if (!mobileMarketOpen) {
//                                         setMobileMarketOpen(true);
//                                       } else {
//                                         window.location.href =
//                                           "/market-research";
//                                       }
//                                       setActiveMenu("marketResearch");
//                                     }}
//                                     className={`w-full text-left py-1 text-sm ${activeMenu === "marketResearch"
//                                       ? "text-[#BD302B]"
//                                       : "text-[#63666A]"
//                                       } hover:text-[#BD302B']`}
//                                   >
//                                     Market Research
//                                   </button>
//                                   {mobileMarketOpen && (
//                                     <div className="pl-4">
//                                       <Link
//                                         href="/demand-studies"
//                                         onClick={() =>
//                                           setActiveMenu("demandStudies")
//                                         }
//                                         className={`block py-1 text-sm ${activeMenu === "demandStudies"
//                                           ? "text-[#BD302B]"
//                                           : "text-[#63666A]"
//                                           } hover:text-[#BD302B]`}
//                                       >
//                                         Demand Studies
//                                       </Link>
//                                     </div>
//                                   )}
//                                 </div>
//                                 <Link
//                                   href="/models-and-platforms"
//                                   onClick={() => {
//                                     setActiveMenu("models");
//                                     setIsMobileMenuOpen(false);
//                                   }}
//                                   className={`block py-1 text-sm ${activeMenu === "models"
//                                     ? "text-[#BD302B]"
//                                     : "text-[#63666A]"
//                                     } hover:text-[#BD302B]`}
//                                 >
//                                   Models & Platform
//                                 </Link>
//                                 <Link
//                                   href="/cycle-support"
//                                   onClick={() => {
//                                     setActiveMenu("cycleSupport");
//                                     setIsMobileMenuOpen(false);
//                                   }}
//                                   className={`block py-1 text-sm ${activeMenu === "cycleSupport"
//                                     ? "text-[#BD302B]"
//                                     : "text-[#63666A]"
//                                     } hover:text-[#BD302B]`}
//                                 >
//                                   Cycle Support
//                                 </Link>
//                               </div>
//                             )}
//                           </div>
//                           <Link
//                             href="/therapeutic-areas"
//                             onClick={() => {
//                               setActiveMenu("therapeutic");
//                               setIsMobileMenuOpen(false);
//                             }}
//                             className={`block py-1 text-sm ${activeMenu === "therapeutic"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             Forecasting in Therapeutic Areas
//                           </Link>
//                           <Link
//                             href="/who-we-serve"
//                             onClick={() => {
//                               setActiveMenu("whoWeServe");
//                               setIsMobileMenuOpen(false);
//                             }}
//                             className={`block py-1 text-sm ${activeMenu === "whoWeServe"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             Who We Serve – Clients and Partners
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                     {/* Case Studies */}
//                     <div className="w-full">
//                       <button
//                         onClick={() => {
//                           if (!mobileCaseStudiesOpen) {
//                             setMobileCaseStudiesOpen(true);
//                           } else {
//                             window.location.href = "/case-studies";
//                           }
//                           setActiveMenu("caseStudies");
//                         }}
//                         className={`w-full text-left py-2 text-base font-normal ${activeMenu === "caseStudies"
//                           ? "text-[#BD302B]"
//                           : "text-[#63666A]"
//                           } hover:text-[#BD302B']`}
//                       >
//                         Case Studies & White Papers
//                       </button>
//                       {mobileCaseStudiesOpen && (
//                         <div className="pl-4">
//                           <Link
//                             href="/case-studies"
//                             onClick={() => {
//                               setActiveMenu("case");
//                               setIsMobileMenuOpen(false);
//                             }}
//                             className={`block py-1 text-sm ${activeMenu === "case"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             Case Studies
//                           </Link>
//                           <Link
//                             href="/case-studies#white-paper"
//                             onClick={() => {
//                               setActiveMenu("whitepapers");
//                               setIsMobileMenuOpen(false);
//                             }}
//                             className={`block py-1 text-sm ${activeMenu === "whitepapers"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             White Papers
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                     {/* Leadership */}
//                     <Link
//                       href="/leadership/"
//                       onClick={() => {
//                         setActiveMenu("leadership");
//                         setIsMobileMenuOpen(false);
//                       }}
//                       className={`py-2 text-base font-normal ${activeMenu === "leadership"
//                         ? "text-[#BD302B]"
//                         : "text-[#63666A]"
//                         } hover:text-[#BD302B]`}
//                     >
//                       Leadership
//                     </Link>
//                     {/* Events & Webinars */}
//                     <div className="w-full">
//                       <button
//                         onClick={() => {
//                           if (!mobileEventsWebinarsOpen) {
//                             setMobileEventsWebinarsOpen(true);
//                           } else {
//                             window.location.href = "/events";
//                           }
//                           setActiveMenu("eventsWebinars");
//                         }}
//                         className={`w-full text-left py-2 text-base font-normal ${activeMenu === "eventsWebinars"
//                           ? "text-[#BD302B]"
//                           : "text-[#63666A]"
//                           } hover:text-[#BD302B']`}
//                       >
//                         Events & Webinars
//                       </button>
//                       {mobileEventsWebinarsOpen && (
//                         <div className="pl-4">
//                           {/* Events */}
//                           <div className="w-full">
//                             <button
//                               onClick={() => {
//                                 if (!mobileEventsOpen) {
//                                   setMobileEventsOpen(true);
//                                 } else {
//                                   window.location.href = "/events";
//                                 }
//                                 setActiveMenu("events");
//                               }}
//                               className={`w-full text-left py-1 text-sm ${activeMenu === "events"
//                                 ? "text-[#BD302B]"
//                                 : "text-[#63666A]"
//                                 } hover:text-[#BD302B]`}
//                             >
//                               Events
//                             </button>
//                             {mobileEventsOpen && (
//                               <div className="pl-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-500">
//                                 {events?.map((event) => (
//                                   <Link
//                                     key={event.id}
//                                     href={`/events/${event.slug}`}
//                                     onClick={() => setIsMobileMenuOpen(false)}
//                                     className="block py-1 text-sm  text-[#63666A] hover:text-[#BD302B]"
//                                   >
//                                     {/* {event.slug?.replace(/-/g, " ")} */}
//                                     {event.title}
//                                   </Link>
//                                 ))}
//                               </div>
//                             )}
//                           </div>
//                           {/* Webinars */}
//                           <div className="w-full">
//                             <button
//                               onClick={() => {
//                                 if (!mobileWebinarsOpen) {
//                                   setMobileWebinarsOpen(true);
//                                 } else {
//                                   window.location.href = "/webinars";
//                                 }
//                                 setActiveMenu("webinars");
//                               }}
//                               className={`w-full text-left py-1 text-sm ${activeMenu === "webinars"
//                                 ? "text-[#BD302B]"
//                                 : "text-[#63666A]"
//                                 } hover:text-[#BD302B']`}
//                             >
//                               Webinars
//                             </button>
//                             {mobileWebinarsOpen && (
//                               <div className="pl-4">
//                                 {webinars?.map((webinar) => (
//                                   <Link
//                                     key={webinar.id}
//                                     href={`/webinars/${webinar.slug}`}
//                                     onClick={() => setIsMobileMenuOpen(false)}
//                                     className="block px-4 py-1 text-sm  whitespace-nowrap text-[#63666A] hover:text-[#BD302B]"
//                                   >
//                                     {/* {webinar.slug?.replace(/-/g, " ")} */}
//                                     {webinar.sub_heading}
//                                   </Link>
//                                 ))}
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                     {/* Join Viscadia */}
//                     <div className="w-full">
//                       <button
//                         onClick={() => {
//                           if (!mobileJoinOpen) {
//                             setMobileJoinOpen(true);
//                           } else {
//                             window.location.href = "/join-viscadia";
//                           }
//                           setActiveMenu("join");
//                         }}
//                         className={`w-full text-left py-2 text-base font-normal ${activeMenu === "join"
//                           ? "text-[#BD302B]"
//                           : "text-[#63666A]"
//                           } hover:text-[#BD302B]`}
//                       >
//                         Join Viscadia
//                       </button>
//                       {mobileJoinOpen && (
//                         <div className="pl-4">
//                           <Link
//                             href="/life-at-viscadia"
//                             // onClick={() => setActiveMenu("life")}
//                             onClick={() => setIsMobileMenuOpen(false)}
//                             className={`block py-1 text-sm ${activeMenu === "life"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             Life at Viscadia
//                           </Link>
//                           <Link
//                             href="/careers"
//                             // onClick={() => setActiveMenu("careers")}
//                             onClick={() => setIsMobileMenuOpen(false)}
//                             className={`block py-1 text-sm ${activeMenu === "careers"
//                               ? "text-[#BD302B]"
//                               : "text-[#63666A]"
//                               } hover:text-[#BD302B]`}
//                           >
//                             Careers
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                     {/* Contact Us */}
//                     <Link
//                       href="/contact-us"
//                       onClick={() => setIsMobileMenuOpen(false)}
//                     >
//                       <button className="w-full bg-white text-[#BD302B] border border-[#BD302B] hover:text-white hover:bg-[#BD302B] px-5 py-1 text-base font-light mt-2">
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
//               @keyframes slideDown {
//                 from {
//                   opacity: 0;
//                   max-height: 0;
//                   transform: translateY(-20px);
//                 }
//                 to {
//                   opacity: 1;
//                   max-height: 2000px;
//                   transform: translateY(0);
//                 }
//               }
//               @keyframes slideUp {
//                 from {
//                   opacity: 1;
//                   max-height: 2000px;
//                   transform: translateY(0);
//                 }
//                 to {
//                   opacity: 0;
//                   max-height: 0;
//                   transform: translateY(-20px);
//                 }
//               }
//               .animate-slideDown {
//                 animation: slideDown 1.7s ease-out forwards;
//               }
//               .animate-slideUp {
//                 animation: slideUp 1.2s ease-in forwards;
//               }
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
}),
"[project]/components/footer/Footer.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/footer/Footer.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/footer/Footer.jsx <module evaluation>", "default");
}),
"[project]/components/footer/Footer.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/footer/Footer.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/footer/Footer.jsx", "default");
}),
"[project]/components/footer/Footer.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$footer$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/footer/Footer.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$footer$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/footer/Footer.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$footer$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/commoncookies/CommonCookies.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/commoncookies/CommonCookies.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/commoncookies/CommonCookies.jsx <module evaluation>", "default");
}),
"[project]/components/commoncookies/CommonCookies.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/commoncookies/CommonCookies.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/commoncookies/CommonCookies.jsx", "default");
}),
"[project]/components/commoncookies/CommonCookies.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$commoncookies$2f$CommonCookies$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/commoncookies/CommonCookies.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$commoncookies$2f$CommonCookies$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/commoncookies/CommonCookies.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$commoncookies$2f$CommonCookies$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/CookieBox.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/CookieBox.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/CookieBox.jsx <module evaluation>", "default");
}),
"[project]/components/CookieBox.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/CookieBox.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/CookieBox.jsx", "default");
}),
"[project]/components/CookieBox.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CookieBox$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/CookieBox.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CookieBox$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/CookieBox.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CookieBox$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/recaptchawidget/page.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/recaptchawidget/page.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/recaptchawidget/page.jsx <module evaluation>", "default");
}),
"[project]/components/recaptchawidget/page.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/recaptchawidget/page.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/recaptchawidget/page.jsx", "default");
}),
"[project]/components/recaptchawidget/page.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$recaptchawidget$2f$page$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/recaptchawidget/page.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$recaptchawidget$2f$page$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/recaptchawidget/page.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$recaptchawidget$2f$page$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/ZoomInfoScript.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/ZoomInfoScript.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ZoomInfoScript.jsx <module evaluation>", "default");
}),
"[project]/components/ZoomInfoScript.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/ZoomInfoScript.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ZoomInfoScript.jsx", "default");
}),
"[project]/components/ZoomInfoScript.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ZoomInfoScript$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/ZoomInfoScript.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ZoomInfoScript$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/ZoomInfoScript.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ZoomInfoScript$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/layout.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// import CommonNavbar from "@/components/commonNavbar/commonNavbar";
// import "./globals.css";
// import Footer from "@/components/footer/Footer";
// import Commoncookies from "@/components/commoncookies/CommonCookies";
// import CookieBox from "@/components/CookieBox";
// import RecaptchaWidget from "@/components/recaptchawidget/page";
// import ZoomInfoScript from "@/components/ZoomInfoScript";
// export const metadata = {
//   title: "Forecasting Expertise | Life Sciences - Viscadia",
//   description:
//     "Viscadia empowers the life sciences industry pioneers with custom forecasting models and market research. Visit www.viscadia.com to learn more.",
//   icons: {
//     icon: "./favicon.ico",
//     shortcut: "./favicon.ico",
//   },
// };
// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <head>
//           <link
//             rel="stylesheet"
//             href="https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.6.0/remixicon.css"
//             integrity="sha512-kJlvECunwXftkPwyvHbclArO8wszgBGisiLeuDFwNM8ws+wKIw0sv1os3ClWZOcrEB2eRXULYUsm8OVRGJKwGA=="
//             crossOrigin="anonymous"
//             referrerPolicy="no-referrer"
//           />
//         </head>
//         <div>
//           <CookieBox />
//           <CommonNavbar />
//           {children}
//           <ZoomInfoScript />
//           <Commoncookies />
//           <Footer />
//           <RecaptchaWidget />
//         </div>
//       </body>
//     </html>
//   );
// }
__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$commonNavbar$2f$commonNavbar$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/commonNavbar/commonNavbar.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$footer$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/footer/Footer.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$commoncookies$2f$CommonCookies$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/commoncookies/CommonCookies.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CookieBox$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/CookieBox.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$recaptchawidget$2f$page$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/recaptchawidget/page.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ZoomInfoScript$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ZoomInfoScript.jsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
const metadata = {
    title: "Forecasting Expertise | Life Sciences - Viscadia",
    description: "Viscadia empowers the life sciences industry pioneers with custom forecasting models and market research. Visit www.viscadia.com to learn more.",
    icons: {
        icon: "./favicon.ico",
        shortcut: "./favicon.ico"
    }
};
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("head", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                    rel: "stylesheet",
                    href: "https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.6.0/remixicon.css",
                    integrity: "sha512-kJlvECunwXftkPwyvHbclArO8wszgBGisiLeuDFwNM8ws+wKIw0sv1os3ClWZOcrEB2eRXULYUsm8OVRGJKwGA==",
                    crossOrigin: "anonymous",
                    referrerPolicy: "no-referrer"
                }, void 0, false, {
                    fileName: "[project]/app/layout.jsx",
                    lineNumber: 69,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/layout.jsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CookieBox$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.jsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$commonNavbar$2f$commonNavbar$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.jsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this),
                        children,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ZoomInfoScript$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.jsx",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$commoncookies$2f$CommonCookies$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.jsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$footer$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.jsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$recaptchawidget$2f$page$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.jsx",
                            lineNumber: 85,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/layout.jsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/layout.jsx",
                lineNumber: 77,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/layout.jsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-rsc] (ecmascript)").vendored['react-rsc'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
];

//# sourceMappingURL=_808a4dca._.js.map