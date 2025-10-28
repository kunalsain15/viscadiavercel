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
//           <div className="h-[400px] w-full relative flex ">
//             <div className="EventPagesectionOne w-full  h-[400px] object-cover absolute z-10">
//               <img
//                 className="h-full w-full object-cover"
//                 src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//             </div>
//             <div className="w-[60%] h-full p-4 pt-[40px] flex flex-col gap-4 relative z-20 ps-[70px]">
//               <div className="w-[240px]">
//                 <div className="h-[180px] w-full relative">
//                   <div className="absolute left-0 top-0 h-full w-full  flex justify-center items-center flex-col">
//                     <img
//                       src={pageData?.logo}
//                       className="max-w-full max-h-full object-contain"
//                       alt="Event Logo"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <div className="h-[40px] w-full flex items-center">
//                   <h1 className="w-full text-[#133D65] text-[30px]">
//                     {pageData?.title}
//                   </h1>
//                 </div>

//                 <div className="mt-8 mb-3 flex gap-10">
//                   <div className="flex gap-2 min-w-[100px] items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/date.png"
//                       alt="Date"
//                     />

//                     <p className="text-[16px]">{pageData?.date}</p>
//                   </div>
//                   <div className="flex gap-2 min-w-[60%] items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/location.png"
//                       alt="Location"
//                     />
//                     <p className="text-[16px]">{pageData?.location}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right side main image */}
//             <div className="w-[42%] h-full rightSide z-0 flex justify-end relative">
//               <div className="absolute left-0 top-0 h-full w-full bg-[#FFF8F8] flex justify-center items-center flex-col">
//                 <img
//                   src={pageData?.image}
//                   className="h-full w-full object-cover"
//                   alt="Event"
//                 />
//               </div>
//             </div>
//           </div>
//           {/* section one end  */}

//           {/* section two starts */}
//           {pageData?.section_two_status === 1 && (
//             <div className="h-[380px] w-full shadow relative flex overflow-hidden">
//               <div className="EventPagesectionOne w-full h-[101%] object-cover absolute z-10">
//                 <img
//                   className="h-full w-full object-cover"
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
//               <div className="w-[60%] h-full rightSide bg-red-400 flex items-center relative">
//                 <div className="w-[100%] relative z-10 flex justify-end">
//                   <div className="w-[90%] pb-[100px]">
//                     <div className="h-[60px] flex items-center">
//                       <h1 className="w-full text-white text-[31px] font-light">
//                         {pageData?.heading}
//                       </h1>
//                     </div>
//                     <div className="h-[30px] ">
//                       <p className="text-[14px] text-white max-w-[80%]">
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
//             <div className="min-h-[350px] py-10 w-full pt-5 shadow mb-8 relative">
//               <h2 className="text-[40px] font-light text-center">Speakers</h2>
//               {/* Speakers */}
//               <div className="flex min-h-[55%] relative justify-end px-10 gap-5 items-center">
//                 <div className="flex flex-col justify-center items-center">
//                   <div className="flex gap-5 h-full items-center justify-center min-w-[230px]">
//                     {/* Speaker 1 */}
//                     {pageData?.speaker?.map((sp, index) => (
//                       <>
//                         {sp?.image && sp.fullName && (
//                           <div className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center">
//                             <img
//                               key={index}
//                               src={sp?.image}
//                               className="h-full w-full object-cover"
//                               alt="Speaker 2"
//                             />
//                           </div>
//                         )}
//                       </>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Speaker Details */}
//                 <div className="flex w-[45%] justify-between">
//                   <div>
//                     <div className="flex items-center my-2">
//                       {pageData?.speaker?.map((sp, indx) => (
//                         <h3
//                           key={indx}
//                           className="text-[19px] me-2 text-[#BD2F2C]"
//                         >
//                           {sp?.fullName}
//                         </h3>
//                       ))}
//                     </div>

//                     <div className="flex items-center">
//                       {pageData?.speaker?.map((de, index) => (
//                         <p key={index} className="text-[14px] text-black">
//                           {de?.designation}
//                         </p>
//                       ))}
//                     </div>

//                     <div className="flex items-center">
//                       <p className="text-[14px] text-black">
//                         Tpic: {pageData?.speaker_topic}
//                       </p>
//                     </div>
//                     <div className="flex items-center">
//                       <p className="text-[14px] text-black">
//                         Date: {pageData?.speaker_date}
//                       </p>
//                     </div>
//                     <div className="flex items-center">
//                       <p className="text-[14px] text-black">
//                         Time: {pageData?.speaker_time}
//                       </p>
//                     </div>

//                     <button className="grediantBg cursor-pointer text-white p-2 rounded-none px-8 text-[16px] mt-5">
//                       Agenda
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Description */}
//               <div className="w-full flex justify-center items-center mt-7">
//                 <p className="w-[90%] text-center text-[16px] text-black leading-relaxed">
//                   {pageData?.description}
//                 </p>
//               </div>
//             </div>
//           )}
//           {/* section three ends */}

//           {/* section four  */}
//           {pageData?.section_four_status === 1 && (
//             <div className="relative">
//               <h2 className="text-[30px] my-10 text-center font-light">
//                 Our Forecasting Specialists at the Event
//               </h2>
//               <div className="grid content-center  mb-10 grid-cols-4 2xl:max-w-[1400px] md:max-w-[85%] mx-auto max gap-10 ">
//                 {pageData?.forecasting_specialists?.map((person) => (
//                   <>
//                     {person?.image && person.fullName && (
//                       <Link
//                         key={person.id}
//                         className="relative"
//                         href={`/leadership/${person?.slug}`}
//                       >
//                         <div className="flex pb-3  hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
//                           <div className="relative w-full h-[260px] group overflow-hidden">
//                             <img
//                               src={person?.image}
//                               alt={person?.fullName}
//                               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                             />
//                             <div className="absolute inset-0 bg-gradient-to-b from-[#BD3028]/60 to-[#BD3028]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                               <p className="text-[14px] leading-4">
//                                 {person?.introduction}
//                               </p>
//                               {person?.click && (
//                                 <span className="mt-4 text-[14px]">
//                                   {person?.click}
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                           <div className="mt-2 text-center">
//                             <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
//                               {person?.fullName}
//                             </h2>
//                             <p className="text-black text-[14px] px-1 font-light">
//                               {person?.designation}
//                             </p>
//                           </div>
//                         </div>
//                       </Link>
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
//         <div className="mt-20 bg-white">
//           <div className="h-[400px] w-full relative sm:flex ">
//             <div className="EventPagesectionOne w-full  h-[400px] object-cover absolute z-10">
//               <img
//                 className="h-full w-full object-cover"
//                 src="/events/SectionOneBg.png"
//                 alt="Background"
//               />
//             </div>
//             <div className="w-[60%] h-full p-4 pt-[40px] flex flex-col gap-4 relative z-20 ps-[70px]">
//               <div className="w-[240px]">
//                 <div className="h-[200px] w-full relative">
//                   <div className="absolute left-0 top-0 h-full w-full  flex justify-center items-center flex-col">
//                     <img src={pageData?.logo} className="" alt="Event Logo" />
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <div className="h-[40px] w-full flex items-center">
//                   <h1 className="w-full text-[#133D65] text-[30px]">
//                     {pageData?.title}
//                   </h1>
//                 </div>

//                 <div className="mt-8 mb-3 sm:flex gap-10">
//                   <div className="flex gap-2  items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/date.png"
//                       alt="Date"
//                     />

//                     <p className="text-[16px]">{pageData?.date}</p>
//                   </div>
//                   <div className="flex gap-2 items-center">
//                     <img
//                       className="h-[20px]"
//                       src="/icons/location.png"
//                       alt="Location"
//                     />
//                     <p className="text-[16px]">{pageData?.location}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right side main image */}
//             <div className="w-[42%] h-full rightSide z-0 flex justify-end relative">
//               <div className="absolute left-0 top-0 h-full w-full bg-[#FFF8F8] flex justify-center items-center flex-col">
//                 <img
//                   src={pageData?.image}
//                   className="h-full w-full object-cover"
//                   alt="Event"
//                 />
//               </div>
//             </div>
//           </div>
//           {/* section one end  */}

//           {/* section two starts */}
//           {pageData?.section_two_status === 1 && (
//             <div className="h-[380px] w-full shadow relative flex overflow-hidden">
//               <div className="EventPagesectionOne w-full h-[101%] object-cover absolute z-10">
//                 <img
//                   className="h-full w-full object-cover"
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
//               <div className="w-[60%] h-full rightSide bg-red-400 flex items-center relative">
//                 <div className="w-[100%] relative z-10 flex justify-end">
//                   <div className="w-[90%] pb-[100px]">
//                     <div className="h-[60px] flex items-center">
//                       <h1 className="w-full text-white text-[31px] font-light">
//                         {pageData?.heading}
//                       </h1>
//                     </div>
//                     <div className="h-[30px] ">
//                       <p className="text-[14px] text-white max-w-[80%]">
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
//             <div className="min-h-[350px] py-10 w-full pt-5 shadow mb-8 relative">
//               <h2 className="text-[40px] font-light text-center">Speakers</h2>
//               {/* Speakers */}
//               <div className="flex min-h-[55%] relative justify-end px-10 gap-5 items-center">
//                 <div className="flex flex-col justify-center items-center">
//                   <div className="flex gap-5 h-full items-center justify-center min-w-[230px]">
//                     {/* Speaker 1 */}
//                     {pageData?.speaker?.map((sp, index) => (
//                       <>
//                         {sp?.image && sp.fullName && (
//                           <div className="h-[160px] w-[160px] relative rounded-full overflow-hidden flex justify-center items-center">
//                             <img
//                               key={index}
//                               src={sp?.image}
//                               className="h-full w-full object-cover"
//                               alt="Speaker 2"
//                             />
//                           </div>
//                         )}
//                       </>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Speaker Details */}
//                 <div className="flex w-[45%] justify-between">
//                   <div>
//                     <div className="flex items-center my-2">
//                       {pageData?.speaker?.map((sp, indx) => (
//                         <h3
//                           key={indx}
//                           className="text-[19px] me-2 text-[#BD2F2C]"
//                         >
//                           {sp?.fullName}
//                         </h3>
//                       ))}
//                     </div>

//                     <div className="flex items-center">
//                       {pageData?.speaker?.map((de, index) => (
//                         <p key={index} className="text-[14px] text-black">
//                           {de?.designation}
//                         </p>
//                       ))}
//                     </div>

//                     <div className="flex items-center">
//                       <p className="text-[14px] text-black">
//                         Tpic: {pageData?.speaker_topic}
//                       </p>
//                     </div>
//                     <div className="flex items-center">
//                       <p className="text-[14px] text-black">
//                         Date: {pageData?.speaker_date}
//                       </p>
//                     </div>
//                     <div className="flex items-center">
//                       <p className="text-[14px] text-black">
//                         Time: {pageData?.speaker_time}
//                       </p>
//                     </div>

//                     <button className="grediantBg cursor-pointer text-white p-2 rounded-none px-8 text-[16px] mt-5">
//                       Agenda
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Description */}
//               <div className="w-full flex justify-center items-center mt-7">
//                 <p className="w-[90%] text-center text-[16px] text-black leading-relaxed">
//                   {pageData?.description}
//                 </p>
//               </div>
//             </div>
//           )}
//           {/* section three ends */}

//           {/* section four  */}
//           {pageData?.section_four_status === 1 && (
//             <div className="relative">
//               <h2 className="text-[30px] my-10 text-center font-light">
//                 Our Forecasting Specialists at the Event
//               </h2>
//               <div className="grid content-center  mb-10 grid-cols-4 2xl:max-w-[1400px] md:max-w-[85%] mx-auto max gap-10 ">
//                 {pageData?.forecasting_specialists?.map((person) => (
//                   <>
//                     {person?.image && person.fullName && (
//                       <Link
//                         key={person.id}
//                         className="relative"
//                         href={`/leadership/${person?.slug}`}
//                       >
//                         <div className="flex pb-3  hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
//                           <div className="relative w-full h-[260px] group overflow-hidden">
//                             <img
//                               src={person?.image}
//                               alt={person?.fullName}
//                               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                             />
//                             <div className="absolute inset-0 bg-gradient-to-b from-[#BD3028]/60 to-[#BD3028]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                               <p className="text-[14px] leading-4">
//                                 {person?.introduction}
//                               </p>
//                               {person?.click && (
//                                 <span className="mt-4 text-[14px]">
//                                   {person?.click}
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                           <div className="mt-2 text-center">
//                             <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
//                               {person?.fullName}
//                             </h2>
//                             <p className="text-black text-[14px] px-1 font-light">
//                               {person?.designation}
//                             </p>
//                           </div>
//                         </div>
//                       </Link>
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






















"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { useParams } from "next/navigation";
import CommonForm from "@/components/CommonFormEvents/CommonForm";

const page = () => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const slug = params?.slug;
  const pageData = event;

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(
          `https://api.viscadia.com/api/v1/events/${slug}`
        );

        if (res.data.success) setEvent(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchEvent();
  }, [slug]);

  return (
    <>
      {loading && (
        <div className="flex justify-center items-center h-screen py-20">
          <img
            src="/__Iphone-spinner-1.gif"
            alt="Loading..."
            className="w-16 h-16"
          />
        </div>
      )}
      {!loading && (
        <div className="mt-20 bg-white">
          <div className="h-[400px] w-full relative sm:flex ">
            <div className="EventPagesectionOne w-full  h-[400px] object-cover absolute z-10">
              <img
                className="h-full w-fullsm:block hidden object-cover"
                src="/events/SectionOneBg.png"
                alt="Background"
              />
            </div>
            <div className="w-[60%] h-full p-4 pt-[40px] flex flex-col gap-4 relative z-20 ps-[70px]">
              <div className="w-[240px]">
                <div className="h-[200px] w-full relative">
                  <div className="absolute left-0 top-0 h-full w-full  flex justify-center items-center flex-col">
                    <img src={pageData?.logo} className="" alt="Event Logo" />
                  </div>
                </div>
              </div>

              <div>
                <div className="h-[40px] w-full flex items-center">
                  <h1 className="text-[#133D66] text-[18px] sm:text-[28px] font-light">
                    {pageData?.title}
                  </h1>
                </div>

                <div className="xl:flex xl:space-y-0 space-y-2 items-center gap-6 mt-3 text-[#133D66] text-[14px] font-light whitespace-nowrap w-full ">
                  <div className="flex gap-2  items-center">
                    <img
                      className="h-[20px]"
                      src="/icons/date.png"
                      alt="Date"
                    />

                    <p className="flex text-[14px] items-center gap-2">
                      {pageData?.date}
                    </p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <img
                      className="h-[20px]"
                      src="/icons/location.png"
                      alt="Location"
                    />
                    <p className="flex text-[14px] items-center gap-2">
                      {pageData?.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side main image */}
            <div className="w-[42%] h-full rightSide z-0 flex justify-end relative">
              <div className="absolute left-0 top-0 h-full w-full bg-[#FFF8F8] flex justify-center items-center flex-col">
                <img
                  src={pageData?.image}
                  className="h-full w-full object-cover"
                  alt="Event"
                />
              </div>
            </div>
          </div>
          {/* section one end  */}

          {/* section two starts */}
          {pageData?.section_two_status === 1 && (
            <div className="h-[380px] w-full shadow relative flex overflow-hidden">
              <div className="EventPagesectionOne w-full h-[101%] object-cover absolute z-10">
                <img
                  className="h-full w-full object-cover"
                  src="/webinars/sectionTwo.png"
                  alt=""
                />
              </div>

              {/* Left side logo section */}
              <div className="w-[45%] h-full flex flex-col gap-10 relative">
                <div className="w-[100%] h-full">
                  <div className="h-full w-full bg-amber-200 relative">
                    <div className="absolute left-0 top-0 h-full w-full bg-[#FFF5F5] flex justify-center items-center flex-col">
                      <img
                        src={pageData?.heading_image}
                        className="h-full w-full object-cover"
                        alt="Event Logo"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right side text section */}
              <div className="w-[60%] h-full rightSide bg-red-400 flex items-center relative">
                <div className="w-[100%] relative z-10 flex justify-end">
                  <div className="w-[90%] pb-[100px]">
                    <div className="h-[60px] flex items-center">
                      <h1 className="w-full text-white text-xl sm:text-[32px] font-light leading-tight">
                        {pageData?.heading}
                      </h1>
                    </div>
                    <div className="h-[30px] ">
                      <p className=" font-light text-base leading-[1.2] text-white max-w-[80%]">
                        {pageData?.sub_heading}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* section two ends */}

          {/* section three starts  */}
          {pageData?.section_three_status === 1 && (
            <div className="min-h-[350px] py-10 w-full pt-5 shadow mb-8 relative">
              <h2 className="text-[32px] md:text-[40px] font-light text-center">
                Speakers
              </h2>
              {/* Speakers */}
              <div className="flex flex-col md:flex-row min-h-[55%] relative justify-center md:justify-end px-5 md:px-10 gap-5 items-center">
                <div className="flex flex-col justify-center items-center">
                  <div className="flex flex-wrap md:flex-nowrap gap-5 h-full items-center justify-center min-w-[180px] md:min-w-[230px]">
                    {/* Speaker 1 */}
                    {pageData?.speaker?.map((sp, index) => (
                      <>
                        {sp?.image && sp.fullName && (
                          <div
                            key={index}
                            className="h-[120px] w-[120px] md:h-[160px] md:w-[160px] relative rounded-full overflow-hidden flex justify-center items-center"
                          >
                            <img
                              src={sp?.image}
                              className="h-full w-full object-cover"
                              alt="Speaker"
                            />
                          </div>
                        )}
                      </>
                    ))}
                  </div>
                </div>

                {/* Speaker Details */}
                <div className="flex w-full md:w-[45%] flex-col md:justify-between items-center md:items-start text-center md:text-left">
                  <div>
                    <div className="flex flex-col md:flex-row md:items-center my-2">
                      {pageData?.speaker?.map((sp, indx) => (
                        <h3
                          key={indx}
                          className="text-[18px] md:text-[19px] mt-[15px] md:mt-[35px] text-[#BD2F2C]"
                        >
                          {sp?.fullName}
                        </h3>
                      ))}
                    </div>

                    <div className="flex flex-col md:flex-row items-center md:items-start">
                      {pageData?.speaker?.map((de, index) => (
                        <p
                          key={index}
                          className="text-black font-light text-[14px] mb-1"
                        >
                          {de?.designation}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-col md:flex-row items-center md:items-start">
                      <p className="text-black text-[14px] font-light">
                        Topic: {pageData?.speaker_topic}
                      </p>
                    </div>
                    <div className="flex flex-col md:flex-row items-center md:items-start">
                      <p className="text-black text-[14px] font-light">
                        Date: {pageData?.speaker_date}
                      </p>
                    </div>
                    <div className="flex flex-col md:flex-row items-center md:items-start">
                      <p className="text-black text-[14px] font-light">
                        Time: {pageData?.speaker_time}
                      </p>
                    </div>

                    <button className="grediantBg cursor-pointer text-white p-2 rounded-none px-8 text-[16px] mt-5">
                      Agenda
                    </button>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="w-full flex justify-center items-center mt-7">
                <p className="w-[95%] md:w-[90%] text-center font-light text-[14px] md:text-[16px] text-[#63666A] leading-relaxed">
                  {pageData?.description}
                </p>
              </div>
            </div>
          )}

          {/* section three ends */}

          {/* section four  */}
          {pageData?.section_four_status === 1 && (
            <div className="relative">
              <h2 className="text-[30px] my-10 text-center font-light">
                Our Forecasting Specialists at the Event
              </h2>
              <div className="grid content-center sm:px-0 px-3 mb-10 grid-cols-1 sm:grid-cols-2  md:grid-cols-3 justify-center 2xl:max-w-[1400px] md:max-w-[85%] mx-auto max gap-10 ">
                {pageData?.forecasting_specialists?.map((person) => (
                  <>
                    {person?.image && person.fullName && (
                      <Link
                        key={person.id}
                        className="relative"
                        href={`/leadership/${person?.slug}`}
                      >
                        <div className="flex pb-3  hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                          <div className="relative w-full h-[260px] group overflow-hidden">
                            <img
                              src={person?.image}
                              alt={person?.fullName}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-[#BD3028]/60 to-[#BD3028]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
                              <p className="text-[14px] leading-4">
                                {person?.introduction}
                              </p>
                              {person?.click && (
                                <span className="mt-4 text-[14px]">
                                  {person?.click}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="mt-2 text-center">
                            <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
                              {person?.fullName}
                            </h2>
                            <p className="text-black text-[14px] px-1 font-light">
                              {person?.designation}
                            </p>
                          </div>
                        </div>
                      </Link>
                    )}
                  </>
                ))}
              </div>
            </div>
          )}
          {/* section four ends  */}

          {/* contact us form  */}
          <CommonForm />
          {/* contact use form ends  */}
        </div>
      )}
    </>
  );
};

export default page;
