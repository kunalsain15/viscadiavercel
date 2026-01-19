module.exports = [
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.jsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.jsx [app-rsc] (ecmascript)"));
}),
"[project]/app/not-found.js [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/not-found.js [app-rsc] (ecmascript)"));
}),
"[project]/app/events/layout.jsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/events/layout.jsx [app-rsc] (ecmascript)"));
}),
"[project]/app/events/[slug]/page.jsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import CommonForm from "@/components/CommonFormEvents/CommonForm";
// const page = () => {
//   const [event, setEvent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const params = useParams();
//   const slug = params?.slug;
//   const pageData = event;
//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const res = await axios.get(
//           `https://api.viscadia.com/api/v1/events/${slug}`
//         );
//         if (res.data.success) setEvent(res.data.data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (slug) fetchEvent();
//   }, [slug]);
//   return (
//     <>
//       {loading && (
//         <div className="flex justify-center items-center h-screen py-20">
//           <img
//             src="/__Iphone-spinner-1.gif"
//             alt="Loading..."
//             className="w-16 h-16"
//           />
//         </div>
//       )}
//       {!loading && (
//         <div className="mt-20 bg-white">
//           <div className="sm:h-[400px] w-full sm:relative sm:flex ">
//             <div className="EventPagesectionOne sm:block hidden w-full  h-[400px]  object-cover absolute z-10">
//               <img
//                 className="h-full  w-full "
//                 src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//             </div>
//             <div className="relative sm:hidden block w-full h-[200px] overflow-hidden">
//               {/* Red Strip Image */}
//               <img
//                 className="absolute top-0 left-[-40%] w-full h-full  z-10"
//                 src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//               {/* Main Image (under red strip) */}
//               <img
//                 src={pageData?.image}
//                 className="absolute top-0 left-0 w-full h-full object-cover object-top z-0"
//                 alt="Event"
//               />
//             </div>
//             <div className="sm:w-[90%] 2xl:w-[60%] headerevents   h-full p-4 sm:pt-[40px] flex flex-col gap-4 sm:relative z-20 sm:ps-[70px]">
//               <div className="w-[240px] sm:block hidden">
//                 <div className="h-[200px] w-full sm:relative">
//                   <div className="absolute  left-0 top-0 h-full w-full  flex justify-center items-center flex-col">
//                     <img src={pageData?.logo} className="" alt="Event Logo" />
//                   </div>
//                 </div>
//               </div>
//               <div className=" items-start sm:hidden block text-left ">
//                 <img
//                   src={pageData.logo}
//                   alt="event logo"
//                   className="w-[270px] max-[450px]:w-[270px] sm:w-60 sm:h-60 logoeventsmobile"
//                 />
//               </div>
//               <div>
//                 <div className="sm:h-[40px] w-full flex items-center">
//                   <h1 className="text-[#133D66] text-[18px] sm:text-[28px] font-light">
//                     {pageData?.title}
//                   </h1>
//                 </div>
//                 <div className="mt-4 mb-3 sm:space-y-0 space-y-2 sm:flex gap-10">
//                   <div className="flex gap-2  items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/date.png"
//                       alt="Date"
//                     />
//                     <p className="flex font-light text-[14px] text-[#133D66] items-center gap-2">
//                       {pageData?.date}
//                     </p>
//                   </div>
//                   <div className="flex gap-2 items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/location.png"
//                       alt="Location"
//                     />
//                     <p className="flex text-[14px] font-light text-[#133D66] items-center gap-2">
//                       {pageData?.location}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* Right side main image */}
//             <div className="sm:block hidden  sm:w-full h-full rightSide z-0  justify-end relative">
//               <div className="absolute left-0 top-0 h-full w-full bg-[#FFF8F8] flex-col">
//                 <img
//                   src={pageData?.image}
//                   className="h-full w-full object-fit"
//                   alt="Event"
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="relative  w-full block sm:hidden overflow-hidden">
//             <img
//               src={pageData?.heading_image}
//               className="w-full bg-center h-[200px]"
//             />
//             <img
//               src="/icons/BIO_About.png"
//               className="absolute top-0 right-0 h-[200px]  w-auto object-contain"
//             />
//           </div>
//           {/* Second Option */}
//           {pageData?.section_two_status === 1 && (
//             <div className="sm:h-[380px]  h-full w-full shadow relative sm:flex ">
//               <div className="EventPagesectionOne w-full h-[101%] absolute z-10">
//                 <img
//                   className="h-full w-full  sm:block hidden bg-cover bg-no-repeat sm:bg-left-top bg-right-top"
//                   src="/webinars/sectionTwo.png"
//                   alt=""
//                 />
//               </div>
//               {/* Left side logo section */}
//               <div className="w-[45%] h-full flex flex-col gap-10 relative">
//                 <div className="w-[100%] h-full">
//                   <div className="h-full w-full bg-amber-200 relative">
//                     <div className="absolute left-0 top-0 h-full w-full bg-[#FFF5F5] flex justify-center items-center flex-col">
//                       <img
//                         src={pageData?.heading_image}
//                         className="h-full w-full object-cover"
//                         alt="Event Logo"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               {/* Right side text section */}
//               <div className="xl:w-[60%]  lg:w-[70%] sm:px-0 px-3 sm:w-[80%] h-full rightSide bg-[#BD302B] flex items-center relative">
//                 <div className="w-[100%] relative z-10 flex justify-center sm:justify-end">
//                   <div className="lg:w-[90%] pb-6 sm:space-y-0 space-y-3 sm:mt-0 mt-2 sm:pb-[100px]">
//                     <div className="h-[60px] flex items-center">
//                       <h1 className="w-full text-white text-xl sm:text-[22px] lg:text-[32px] font-light leading-tight">
//                         {pageData?.heading}
//                       </h1>
//                     </div>
//                     <div className="sm:h-[30px] h-auto">
//                       <p className=" font-light sm:text-[16px] text-base leading-[1.2] text-white lg:max-w-[90%]">
//                         {pageData?.sub_heading}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//           {/* section two ends */}
//           {/* section three starts  */}
//           {pageData?.section_three_status === 1 && (
//             <div className="sm:min-h-[350px] sm:py-7 w-full pt-5 mt-5  sm:mb-8 relative">
//               <h2 className="text-center mb-5 text-black text-3xl sm:text-4xl font-light ">
//                 Speaker
//               </h2>
//               {/* Speakers */}
//               <div className="flex mt-8 flex-col md:flex-row min-h-[55%] relative justify-center  md:justify-end px-5 md:px-10 gap-5 items-center">
//                 <div className="flex flex-col justify-center items-center">
//                   <div className="sm:flex flex-wrap md:flex-nowrap sm:space-y-0  space-y-5 gap-2 h-full items-center justify-center min-w-[180px] md:min-w-[230px]">
//                     {pageData?.speaker?.map(
//                       (sp, index) =>
//                         sp?.image &&
//                         sp.fullName &&
//                         (sp?.url ? (
//                           <Link key={index} href={`/leadership/${sp?.url}`}>
//                             <div className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center">
//                               <img
//                                 src={sp?.image}
//                                 className="h-full w-full object-cover"
//                                 alt={sp?.fullName}
//                               />
//                             </div>
//                           </Link>
//                         ) : (
//                           <div
//                             key={index}
//                             className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center"
//                           >
//                             <img
//                               src={sp?.image}
//                               className="h-full w-full object-cover"
//                               alt={sp?.fullName}
//                             />
//                           </div>
//                         ))
//                     )}
//                   </div>
//                 </div>
//                 {/* Speaker Details */}
//                 <div className="flex w-full md:w-[45%] flex-col md:justify-between items-start sm:items-center md:items-start text-left">
//                   <div>
//                     <div className="flex flex-col md:flex-row md:items-start">
//                       <h3 className="text-[18px] md:text-[19px] text-[#BD2F2C]">
//                         {pageData?.speaker
//                           ?.map((sp) => sp?.fullName)
//                           .filter(Boolean)
//                           .join(" & ")}
//                       </h3>
//                     </div>
//                     <div className="flex flex-col mt-1 md:flex-row md:items-start">
//                       <p className="text-black font-light text-base mb-1">
//                         {pageData?.speaker
//                           ?.map((de) => de?.designation)
//                           .filter(Boolean)
//                           .join(" & ")}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Topic: {pageData?.speaker_topic}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Date: {pageData?.speaker_date}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Time: {pageData?.speaker_time}
//                       </p>
//                     </div>
//                   </div>
//                   <Link
//                     href={
//                       pageData?.extra_stuff
//                         ? JSON.parse(pageData.extra_stuff)?.agenda || "#"
//                         : "#"
//                     }
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-[#BD302b] hover:bg-[#8b0e0a] font-light cursor-pointer text-white p-2 rounded-none px-7 text-[16px] mt-2 inline-block"
//                   >
//                     Agenda
//                   </Link>
//                 </div>
//               </div>
//               {/* Description */}
//               <div className="w-full flex justify-center items-center mt-10">
//                 <p className="w-[95%] md:w-[80%] 2xl:max-w-[70%] text-left  text-[14px] md:text-[16px] text-[#63666A] font-light leading-relaxed">
//                   {pageData?.description}
//                 </p>
//               </div>
//             </div>
//           )}
//           {/* section three ends */}
//           {/* section four  */}
//           {pageData?.section_four_status === 1 && (
//             <div className="relative">
//               <h2 className="text-xl md:text-[29px] lg:text-[38px] my-8 sm:my-8 pt-6 text-center font-light">
//                 Our Forecasting Specialists at the Event
//               </h2>
//               <div className="flex flex-wrap justify-center px-3 sm:px-0 mb-8 sm:mb-10 gap-10 max-w-[95%]  2xl:max-w-[1800px] mx-auto">
//                 {pageData?.forecasting_specialists?.map((person) => (
//                   <>
//                     {person?.image && person.fullName && (
//                       <>
//                         {person?.slug ? (
//                           <Link
//                             key={person.id}
//                             className="relative"
//                             href={`/leadership/${person?.slug}`}
//                           >
//                             <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
//                               <div className="relative w-full h-[260px] group overflow-hidden">
//                                 <img
//                                   src={person?.image}
//                                   alt={person?.fullName}
//                                   className="md:max-w-[280px] 2xl:max-w-[370px] h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                                 />
//                                 <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                   <p className="text-[14px] leading-4">
//                                     {person?.introduction}
//                                   </p>
//                                   {person?.click && (
//                                     <span className="mt-4 text-[14px]">
//                                       {person?.click}
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                               <div className="mt-2 text-center">
//                                 <h2 className="text-[#BD302B] hover:text-[#e91815] font-roboto text-[18px] ">
//                                   {person?.fullName}
//                                 </h2>
//                                 <p className="text-black font-light text-[14px] px-1 ">
//                                   {person?.designation}
//                                 </p>
//                               </div>
//                             </div>
//                           </Link>
//                         ) : (
//                           <div
//                             key={person.id}
//                             className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center"
//                           >
//                             <div className="relative w-full h-[260px] 2xl:h-[270px] group overflow-hidden">
//                               <img
//                                 src={person?.image}
//                                 alt={person?.fullName}
//                                 className="md:max-w-[280px] 2xl:max-w-[400px] h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                               />
//                               <div className="absolute inset-0 bg-gradient-to-b from-[#BD3028]/60 to-[#BD3028]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                 <p className="text-[14px] leading-4">
//                                   {person?.introduction}
//                                 </p>
//                                 {person?.click && (
//                                   <span className="mt-4 font-light text-[14px]">
//                                     {person?.click}
//                                   </span>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="mt-2 text-center">
//                               <h2 className="text-[#BD302B] hover:text-[#e91815] font-roboto text-[18px] ">
//                                 {person?.fullName}
//                               </h2>
//                               <p className="text-black font-light text-[14px] px-1 ">
//                                 {person?.designation}
//                               </p>
//                             </div>
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 ))}
//               </div>
//             </div>
//           )}
//           {/* section four ends  */}
//           {/* contact us form  */}
//           <CommonForm />
//           {/* contact use form ends  */}
//         </div>
//       )}
//     </>
//   );
// };
// export default page;
// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import CommonForm from "@/components/CommonFormEvents/CommonForm";
// const page = () => {
//   const [event, setEvent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const params = useParams();
//   const slug = params?.slug;
//   const pageData = event;
//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const res = await axios.get(
//           `https://api.viscadia.com/api/v1/events/${slug}`
//         );
//         if (res.data.success) setEvent(res.data.data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (slug) fetchEvent();
//   }, [slug]);
//   return (
//     <>
//       {loading && (
//         <div className="flex justify-center items-center h-screen py-20">
//           <img
//             src="/__Iphone-spinner-1.gif"
//             alt="Loading..."
//             className="w-16 h-16"
//           />
//         </div>
//       )}
//       {!loading && (
//         <div className="mt-17 bg-white">
//           <div className="sm:h-[300px] w-full sm:relative sm:flex ">
//             <div className="EventPagesectionOne left-[55.5%] sm:block hidden w-full h-[300px]  object-cover absolute z-10">
//               <img
//                 className="h-[100%] w-[20%]"
//                 src="/homeAssets/SectionOneBg2.png"
//                 // src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//             </div>
//             <div className="relative sm:hidden block w-full h-[200px] overflow-hidden">
//               <img
//                 className="absolute top-0 left-[-40%] w-full h-full z-10"
//                 src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//               <img
//                 src={pageData?.image}
//                 className="absolute top-0 left-0 w-full h-full object-cover object-top z-0"
//                 alt="Event"
//               />
//             </div>
//             <div className="sm:w-[90%] 2xl:w-[60%] headerevents h-full px-4 flex flex-col sm:relative z-20 sm:ps-[70px]">
//               <div className="w-[240px] sm:block hidden">
//                 <div className="h-[200px] w-full sm:relative">
//                   <div className="absolute  left-0 top-0 h-full w-full  flex justify-center items-center flex-col">
//                     <img src={pageData?.logo} className="w-[75%]" alt="Event Logo" />
//                   </div>
//                 </div>
//               </div>
//               <div className=" items-start sm:hidden block text-left ">
//                 <img
//                   src={pageData.logo}
//                   alt="event logo"
//                   className="w-[270px] max-[450px]:w-[270px] sm:w-60 sm:h-60 logoeventsmobile"
//                 />
//               </div>
//               <div>
//                 <div className="sm:h-[40px] w-full flex items-center">
//                   <h1 className="text-[#133D66] text-[18px] sm:text-[28px] font-light">
//                     {pageData?.title}
//                   </h1>
//                 </div>
//                 <div className="mt-4 mb-3 sm:space-y-0 space-y-2 sm:flex gap-10">
//                   <div className="flex gap-2  items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/date.png"
//                       alt="Date"
//                     />
//                     <p className="flex font-light text-[14px] text-[#133D66] items-center gap-2">
//                       {pageData?.date}
//                     </p>
//                   </div>
//                   <div className="flex gap-2 items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/location.png"
//                       alt="Location"
//                     />
//                     <p className="flex text-[14px] font-light text-[#133D66] items-center gap-2">
//                       {pageData?.location}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* Right side main image */}
//             <div className="sm:block hidden  sm:w-[50%] h-full rightSide z-0  justify-end relative">
//               <div className="absolute left-0 top-0 h-full w-full bg-[#FFF8F8] flex-col">
//                 <img
//                   src={pageData?.image}
//                   className="h-full w-full object-fit"
//                   alt="Event"
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="relative  w-full block sm:hidden overflow-hidden">
//             <img
//               src={pageData?.heading_image}
//               className="w-full bg-center h-[200px]"
//             />
//             <img
//               src="/icons/BIO_About.png"
//               className="absolute top-0 right-0 h-[200px]  w-auto object-contain"
//             />
//           </div>
//           {/* Second Option */}
//           {pageData?.section_two_status === 1 && (
//             <div className="sm:h-[250px] h-full w-full relative sm:flex ">
//               <div className="EventPagesectionOne w-full h-[100%] absolute z-10">
//                 <img
//                   className="h-full w-full sm:block hidden bg-cover bg-no-repeat sm:bg-left-top bg-right-top"
//                   // src="/webinars/sectionTwo.png"
//                   src="/homeAssets/sectionTwosss.png"
//                   alt=""
//                 />
//               </div>
//               <div className="w-[32%] h-full flex flex-col gap-10 relative">
//                 <div className="w-[100%] h-full">
//                   <div className="h-full w-full bg-amber-200 relative">
//                     <div className="absolute left-0 top-0 h-full w-full bg-[#FFF5F5] flex justify-center items-center flex-col">
//                       <img
//                         src={pageData?.heading_image}
//                         className="h-full w-full object-cover"
//                         alt="Event Logo"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="xl:w-[60%] lg:w-[70%] sm:px-0 px-3 sm:w-[80%] h-full rightSide bg-[#BD302B] flex items-center relative">
//                 <div className="w-[100%] relative z-10 flex justify-center sm:justify-end">
//                   <div className="lg:w-[90%] pb-6 sm:space-y-0 space-y-3 sm:mt-0 mt-2 sm:pb-[100px]">
//                     <div className="h-[60px] flex items-center">
//                       <h1 className="w-full text-white text-xl sm:text-[22px] lg:text-[32px] font-light leading-tight">
//                         {pageData?.heading}
//                       </h1>
//                     </div>
//                     <div className="sm:h-[30px] h-auto">
//                       <p className=" font-light sm:text-[16px] text-base leading-[1.2] text-white lg:max-w-[90%]">
//                         {pageData?.sub_heading}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//           {pageData?.section_three_status === 1 && (
//             <div className="sm:min-h-[350px] sm:py-7 w-full pt-5 mt-5  sm:mb-8 relative">
//               <h2 className="text-center mb-5 text-black text-3xl sm:text-4xl font-light ">
//                 Speaker
//               </h2>
//               {/* Speakers */}
//               <div className="flex mt-8 flex-col md:flex-row min-h-[55%] relative justify-center  md:justify-end px-5 md:px-10 gap-5 items-center">
//                 <div className="flex flex-col justify-center items-center">
//                   <div className="sm:flex flex-wrap md:flex-nowrap sm:space-y-0  space-y-5 gap-2 h-full items-center justify-center min-w-[180px] md:min-w-[230px]">
//                     {pageData?.speaker?.map(
//                       (sp, index) =>
//                         sp?.image &&
//                         sp.fullName &&
//                         (sp?.url ? (
//                           <Link key={index} href={`/leadership/${sp?.url}`}>
//                             <div className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center">
//                               <img
//                                 src={sp?.image}
//                                 className="h-full w-full object-cover"
//                                 alt={sp?.fullName}
//                               />
//                             </div>
//                           </Link>
//                         ) : (
//                           <div
//                             key={index}
//                             className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center"
//                           >
//                             <img
//                               src={sp?.image}
//                               className="h-full w-full object-cover"
//                               alt={sp?.fullName}
//                             />
//                           </div>
//                         ))
//                     )}
//                   </div>
//                 </div>
//                 {/* Speaker Details */}
//                 <div className="flex w-full md:w-[45%] flex-col md:justify-between items-start sm:items-center md:items-start text-left">
//                   <div>
//                     <div className="flex flex-col md:flex-row md:items-start">
//                       <h3 className="text-[18px] md:text-[19px] text-[#BD2F2C]">
//                         {pageData?.speaker
//                           ?.map((sp) => sp?.fullName)
//                           .filter(Boolean)
//                           .join(" & ")}
//                       </h3>
//                     </div>
//                     <div className="flex flex-col mt-1 md:flex-row md:items-start">
//                       <p className="text-black font-light text-base mb-1">
//                         {pageData?.speaker
//                           ?.map((de) => de?.designation)
//                           .filter(Boolean)
//                           .join(" & ")}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Topic: {pageData?.speaker_topic}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Date: {pageData?.speaker_date}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Time: {pageData?.speaker_time}
//                       </p>
//                     </div>
//                   </div>
//                   <Link
//                     href={
//                       pageData?.extra_stuff
//                         ? JSON.parse(pageData.extra_stuff)?.agenda || "#"
//                         : "#"
//                     }
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-[#BD302b] hover:bg-[#8b0e0a] font-light cursor-pointer text-white p-2 rounded-none px-7 text-[16px] mt-2 inline-block"
//                   >
//                     Agenda
//                   </Link>
//                 </div>
//               </div>
//               {/* Description */}
//               <div className="max-w-6xl m-auto flex justify-center items-center mt-10">
//                 <p className="w-[95%] md:w-[84%] 2xl:max-w-[70%] text-left  text-[14px] md:text-[16px] text-[#63666A] font-light leading-relaxed">
//                   {pageData?.description}
//                 </p>
//               </div>
//             </div>
//           )}
//           {/* section three ends */}
//           {/* section four  */}
//           {pageData?.section_four_status === 1 && (
//             <div className="relative">
//               <h2 className="text-xl md:text-[29px] lg:text-[38px] my-8 sm:my-8 pt-6 text-center font-light">
//                 Our Forecasting Specialists at the Event
//               </h2>
//               <div className="flex flex-wrap justify-center px-3 sm:px-0 mb-8 sm:mb-10 gap-10 max-w-5xl 2xl:max-w-[1800px] mx-auto">
//                 {pageData?.forecasting_specialists?.map((person) => (
//                   <>
//                     {person?.image && person.fullName && (
//                       <>
//                         {person?.slug ? (
//                           <Link
//                             key={person.id}
//                             className="relative"
//                             href={`/leadership/${person?.slug}`}
//                           >
//                             <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
//                               <div className="relative w-full h-[260px] group overflow-hidden">
//                                 <img
//                                   src={person?.image}
//                                   alt={person?.fullName}
//                                   className="md:max-w-[280px] 2xl:max-w-[370px] h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                                 />
//                                 <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                   <p className="text-[14px] leading-4">
//                                     {person?.introduction}
//                                   </p>
//                                   {person?.click && (
//                                     <span className="mt-4 text-[14px]">
//                                       {person?.click}
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                               <div className="mt-2 text-center">
//                                 <h2 className="text-[#BD302B] hover:text-[#e91815] font-roboto text-[18px] ">
//                                   {person?.fullName}
//                                 </h2>
//                                 <p className="text-black font-light text-[14px] px-1 ">
//                                   {person?.designation}
//                                 </p>
//                               </div>
//                             </div>
//                           </Link>
//                         ) : (
//                           <div
//                             key={person.id}
//                             className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center"
//                           >
//                             <div className="relative w-full h-[260px] 2xl:h-[270px] group overflow-hidden">
//                               <img
//                                 src={person?.image}
//                                 alt={person?.fullName}
//                                 className="md:max-w-[280px] 2xl:max-w-[400px] h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                               />
//                               <div className="absolute inset-0 bg-gradient-to-b from-[#BD3028]/60 to-[#BD3028]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                 <p className="text-[14px] leading-4">
//                                   {person?.introduction}
//                                 </p>
//                                 {person?.click && (
//                                   <span className="mt-4 font-light text-[14px]">
//                                     {person?.click}
//                                   </span>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="mt-2 text-center">
//                               <h2 className="text-[#BD302B] hover:text-[#e91815] font-roboto text-[18px] ">
//                                 {person?.fullName}
//                               </h2>
//                               <p className="text-black font-light text-[14px] px-1 ">
//                                 {person?.designation}
//                               </p>
//                             </div>
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 ))}
//               </div>
//             </div>
//           )}
//           {/* section four ends  */}
//           {/* contact us form  */}
//           <CommonForm />
//           {/* contact use form ends  */}
//         </div>
//       )}
//     </>
//   );
// };
// export default page;
// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import CommonForm from "@/components/CommonFormEvents/CommonForm";
// const page = () => {
//   const [event, setEvent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const params = useParams();
//   const slug = params?.slug;
//   const pageData = event;
//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const res = await axios.get(
//           `https://api.viscadia.com/api/v1/events/${slug}`
//         );
//         if (res.data.success) setEvent(res.data.data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (slug) fetchEvent();
//   }, [slug]);
//   return (
//     <>
//       {loading && (
//         <div className="flex justify-center items-center h-screen py-20">
//           <img
//             src="/__Iphone-spinner-1.gif"
//             alt="Loading..."
//             className="w-16 h-16"
//           />
//         </div>
//       )}
//       {!loading && (
//         <div className="mt-17 bg-white">
//            <div className="sm:h-[400px] w-full sm:relative sm:flex ">
//              <div className="EventPagesectionOne sm:block hidden w-full  h-[400px]  object-cover absolute z-10">
//               <img
//                 className="h-full  w-full "
//                 src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//             </div>
//             <div className="relative sm:hidden block w-full h-[200px] overflow-hidden">
//               {/* Red Strip Image */}
//               <img
//                 className="absolute top-0 left-[-46%] sm:left-[-40%] w-full h-full  z-10"
//                 src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//               {/* Main Image (under red strip) */}
//               <img
//                 src={pageData?.image}
//                 className="absolute top-0 left-0 w-full h-full object-cover object-top z-0"
//                 alt="Event"
//               />
//             </div>
//             <div className="sm:w-[90%] 2xl:w-[60%] headerevents   h-full p-4 sm:p-0 sm:pt-[40px] flex flex-col gap-4 sm:relative z-20 sm:ps-[70px]">
//               <div className="w-[240px] sm:block hidden">
//                 <div className="h-[200px] w-full sm:relative">
//                   <div className="absolute  left-0 top-0 h-full w-full  flex justify-center items-center flex-col">
//                     <img src={pageData?.logo} className="" alt="Event Logo" />
//                   </div>
//                 </div>
//               </div>
//               <div className=" items-start sm:hidden block text-left ">
//                 <img
//                   src={pageData.logo}
//                   alt="event logo"
//                   className="w-[270px] max-[450px]:w-[228px] sm:w-60 sm:h-60 logoeventsmobile"
//                 />
//               </div>
//               <div>
//                 <div className="sm:h-[40px] w-full flex items-center">
//                   <h1 className="text-[#133D66] text-[18px] sm:text-[28px] font-light">
//                     {pageData?.title}
//                   </h1>
//                 </div>
//                 <div className="mt-4 mb-3 sm:space-y-0 space-y-2 sm:flex gap-6">
//                   <div className="flex gap-2  items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/date.png"
//                       alt="Date"
//                     />
//                     <p className="flex font-light text-[14px] text-[#133D66] items-center gap-2">
//                       {pageData?.date}
//                     </p>
//                   </div>
//                   <div className="flex gap-2 items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/location.png"
//                       alt="Location"
//                     />
//                     <p className="flex text-[14px] font-light text-[#133D66] items-center gap-2">
//                       {pageData?.location}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* Right side main image */}
//             <div className="sm:block hidden  sm:w-full h-full rightSide z-0  justify-end relative">
//               <div className="absolute left-0 top-0 h-full w-full bg-[#FFF8F8] flex-col">
//                 <img
//                   src={pageData?.image}
//                   className="h-full w-full object-fit"
//                   alt="Event"
//                 />
//               </div>
//             </div>
//           </div>
// <div className="w-full flex flex-col sm:flex-row relative overflow-hidden">
//   {/* IMAGE SECTION */}
//   <div className="w-full sm:w-[45%] h-[220px] sm:h-[330px] relative">
//     <img
//       src={pageData?.heading_image}
//       alt="heading"
//       className="w-full h-full object-cover object-bottom"
//     />
//     <img
//       src="/icons/red-stripecover.png"
//       alt="icon"
//       className="absolute top-0 right-[-4px] h-full w-auto"
//     />
//   </div>
//   {/* CONTENT SECTION */}
//   <div className="w-full sm:w-[65%] min-h-[260px] sm:h-[330px] bg-[#BD302B] flex items-center">
//     <div className="w-full px-4 sm:px-0 flex justify-center sm:justify-end">
//       <div className="sm:w-[90%] py-6 sm:py-[80px] space-y-3">
//         <h1 className="text-white font-light text-xl sm:text-[22px] lg:text-[32px]">
//           {pageData?.heading}
//         </h1>
//         <p className="text-white font-light text-base sm:text-[16px] max-w-[90%]">
//           {pageData?.sub_heading}
//         </p>
//       </div>
//     </div>
//   </div>
// </div>
//           {pageData?.section_three_status === 1 && (
//             <div className="sm:min-h-[350px] sm:py-7 w-full pt-5 mt-5  sm:mb-8 relative">
//               <h2 className="text-center mb-5 text-black text-3xl sm:text-4xl font-light ">
//                 Speaker
//               </h2>
//               {/* Speakers */}
//               <div className="flex mt-8 flex-col md:flex-row min-h-[55%] relative justify-center  md:justify-end px-5 md:px-10 gap-5 items-center">
//                 <div className="flex flex-col justify-center items-center">
//                   <div className="sm:flex flex-wrap md:flex-nowrap sm:space-y-0  space-y-5 gap-2 h-full items-center justify-center min-w-[180px] md:min-w-[230px]">
//                     {pageData?.speaker?.map(
//                       (sp, index) =>
//                         sp?.image &&
//                         sp.fullName &&
//                         (sp?.url ? (
//                           <Link key={index} href={`/leadership/${sp?.url}`}>
//                             <div className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center">
//                               <img
//                                 src={sp?.image}
//                                 className="h-full w-full object-cover"
//                                 alt={sp?.fullName}
//                               />
//                             </div>
//                           </Link>
//                         ) : (
//                           <div
//                             key={index}
//                             className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center"
//                           >
//                             <img
//                               src={sp?.image}
//                               className="h-full w-full object-cover"
//                               alt={sp?.fullName}
//                             />
//                           </div>
//                         ))
//                     )}
//                   </div>
//                 </div>
//                 {/* Speaker Details */}
//                 <div className="flex w-full md:w-[45%] flex-col md:justify-between items-start sm:items-center md:items-start text-left">
//                   <div>
//                     <div className="flex flex-col md:flex-row md:items-start">
//                       <h3 className="text-[18px] md:text-[19px] text-[#BD2F2C]">
//                         {pageData?.speaker
//                           ?.map((sp) => sp?.fullName)
//                           .filter(Boolean)
//                           .join(" & ")}
//                       </h3>
//                     </div>
//                     <div className="flex flex-col mt-1 md:flex-row md:items-start">
//                       <p className="text-black font-light text-base mb-1">
//                         {pageData?.speaker
//                           ?.map((de) => de?.designation)
//                           .filter(Boolean)
//                           .join(" & ")}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Topic: {pageData?.speaker_topic}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Date: {pageData?.speaker_date}
//                       </p>
//                     </div>
//                     <div className="flex flex-col md:flex-row mb-1 text-left sm:items-center md:items-start">
//                       <p className="text-black text-sm font-light">
//                         Time: {pageData?.speaker_time}
//                       </p>
//                     </div>
//                   </div>
//                   <Link
//                     href={
//                       pageData?.extra_stuff
//                         ? JSON.parse(pageData.extra_stuff)?.agenda || "#"
//                         : "#"
//                     }
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-[#BD302b] hover:bg-[#8b0e0a] font-light cursor-pointer text-white p-2 rounded-none px-7 text-[16px] mt-2 inline-block"
//                   >
//                     Agenda
//                   </Link>
//                 </div>
//               </div>
//               {/* Description */}
//               <div className="max-w-6xl m-auto flex justify-center items-center mt-10">
//                 <p className="w-[95%] md:w-[84%] 2xl:max-w-[70%] text-left  text-[14px] md:text-[16px] text-[#63666A] font-light leading-relaxed">
//                   {pageData?.description}
//                 </p>
//               </div>
//             </div>
//           )}
//           {/* section three ends */}
//           {/* section four  */}
//           {pageData?.section_four_status === 1 && (
//             <div className="relative">
//               <h2 className="text-xl md:text-[29px] lg:text-[38px] my-8 sm:my-8 pt-6 text-center font-light">
//                 Our Forecasting Specialists at the Event
//               </h2>
//               <div className="flex flex-wrap justify-center px-3 sm:px-0 mb-8 sm:mb-10 gap-10 max-w-5xl 2xl:max-w-[1800px] mx-auto">
//                 {pageData?.forecasting_specialists?.map((person) => (
//                   <>
//                     {person?.image && person.fullName && (
//                       <>
//                         {person?.slug ? (
//                           <Link
//                             key={person.id}
//                             className="relative"
//                             href={`/leadership/${person?.slug}`}
//                           >
//                             <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
//                               <div className="relative w-full h-[260px] group overflow-hidden">
//                                 <img
//                                   src={person?.image}
//                                   alt={person?.fullName}
//                                   className="md:max-w-[280px] 2xl:max-w-[370px] h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                                 />
//                                 <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                   <p className="text-[14px] leading-4">
//                                     {person?.introduction}
//                                   </p>
//                                   {person?.click && (
//                                     <span className="mt-4 text-[14px]">
//                                       {person?.click}
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                               <div className="mt-2 text-center">
//                                 <h2 className="text-[#BD302B] hover:text-[#e91815] font-roboto text-[18px] ">
//                                   {person?.fullName}
//                                 </h2>
//                                 <p className="text-black font-light text-[14px] px-1 ">
//                                   {person?.designation}
//                                 </p>
//                               </div>
//                             </div>
//                           </Link>
//                         ) : (
//                           <div
//                             key={person.id}
//                             className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center"
//                           >
//                             <div className="relative w-full h-[260px] 2xl:h-[270px] group overflow-hidden">
//                               <img
//                                 src={person?.image}
//                                 alt={person?.fullName}
//                                 className="md:max-w-[280px] 2xl:max-w-[400px] h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                               />
//                               <div className="absolute inset-0 bg-gradient-to-b from-[#BD3028]/60 to-[#BD3028]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                 <p className="text-[14px] leading-4">
//                                   {person?.introduction}
//                                 </p>
//                                 {person?.click && (
//                                   <span className="mt-4 font-light text-[14px]">
//                                     {person?.click}
//                                   </span>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="mt-2 text-center">
//                               <h2 className="text-[#BD302B] hover:text-[#e91815] font-roboto text-[18px] ">
//                                 {person?.fullName}
//                               </h2>
//                               <p className="text-black font-light text-[14px] px-1 ">
//                                 {person?.designation}
//                               </p>
//                             </div>
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 ))}
//               </div>
//             </div>
//           )}
//           {/* section four ends  */}
//           {/* contact us form  */}
//           <CommonForm />
//           {/* contact use form ends  */}
//         </div>
//       )}
//     </>
//   );
// };
// export default page;
}),
"[project]/app/events/[slug]/page.jsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/events/[slug]/page.jsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a83cfff0._.js.map