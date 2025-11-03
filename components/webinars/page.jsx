// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// const page = () => {
//   const [showwebinar, setShowWebinar] = useState([]);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     const showdata = async () => {
//       try {
//         const showAllevents = await axios.get(
//           "http://192.168.0.191:4005/api/v1/webinar"
//         );
//         setShowWebinar(showAllevents?.data?.data || []);
//         console.log(showAllevents?.data?.data || []);
//       } catch (err) {
//         console.log(err);
//       } finally {
//         setTimeout(() => {
//           setLoading(false);
//         }, 1500);
//       }
//     };
//     showdata();
//   }, []);
//   const webinars = [
//     {
//       id: 1,
//       title:
//         "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modeling Fundamentals",
//       slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
//       image: "/webinars/Vaccine-Image.png",
//       description:
//         "A deep dive into vaccine forecasting. Viscadia addresses current and future trends and navigates through the complexities of modeling fundamentals necessary for vaccine forecasts.",
//     },
//     {
//       id: 2,
//       title:
//         "The Devil is in the Details – A Checklist for Developing Successful EU Pharma and MedTech Forecasts",
//       slug: "developing_successful_eu_pharma_and_medtech_forecasts",
//       image: "/webinars/world_of_pill-557x384.png",
//       description:
//         "Successfully transitioning US forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise.",
//     },
//     {
//       id: 3,
//       title: "Strategies for Developing Successful Global Med Tech Forecasts",
//       slug: "strategies-for-developing-successful-global-med-tech-forecasts",
//       image: "/webinars/doctor-from-future-concept-557x384.png",
//       description:
//         "Join us as we discuss the unique challenges in global forecasting for new medical technologies.",
//     },
//     {
//       id: 4,
//       title: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
//       slug: "forecasting-cervical-cancer-treatment-trends-and-events",
//       image: "/webinars/Upcoming-Webinar-Q1-2024-5-1.webp",
//       description:
//         "This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.",
//     },

//     {
//       id: 5,
//       title: "Incorporating Risk in Early-Stage Forecasts",
//       slug: "incorporating-risk-in-early-stage-forecasts",
//       image:
//         "/webinars/businessman-analyzing-financial-data-computer-corporate-business-development-2.png",
//       description:
//         "This webinar highlights tools for quantifying and effectively communicating risk in early-stage forecasting.",
//     },
//     {
//       id: 6,
//       title:
//         "Begin with the End in Mind Designing Demand Research to Drive the Forecast",
//       slug: "begin-with-the-end-in-mind",
//       image: "/webinars/Group-836-2.webp",
//       description:
//         "This webinar focuses on aligning cutting-edge demand study research methods with forecasting to achieve greater clarity and confidence in forecasts.",
//     },
//     {
//       id: 7,
//       title: "Estimating Bolus Patients Forecasting in Oncology",
//       slug: "estimating-bolus-patients",
//       image: "/webinars/radiation-onco-1-1.webp",
//       description:
//         "This webinar focuses on the phenomenon of bolus demand during a drug’s launch and discusses tools for properly incorporating bolus demand in forecasts.",
//     },
//     {
//       id: 8,
//       title: "Key Patient Flow Constructs In Breast Cancer Forecast Modeling",
//       slug: "breastcancerwebinar",
//       image: "/webinars/Group-79-1.webp",
//       description:
//         "This webinar highlights the intricate journey of breast cancer treatment, while delving into the constructs of patient flow modeling, and addresses the pertinent commercial risks associated with these dynamics.",
//     },
//   ];

//   return (
//     <>
//       {/* Hero Section */}
//       <div className="sm:h-[480px] h-[400px] w-full  relative text-white">
//         <img
//           className="h-full w-full "
//           src="/events/vis_hero_interior_EVENTS-WEBINARS2.gif"
//         />
//         {/* overlay text  */}
//         <div className="h-full w-full absolute top-0 left-0 z-10">
//           <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2  md:max-w-[85%] flex justify-end  lg:h-[64%] flex-col mx-auto">
//             <h2 className="text-[24px] md:text-[30px] lg:text-[50px] font-light leading-14 ">
//               Webinars
//             </h2>
//           </div>
//         </div>
//       </div>
//       <div>
//         <>
//           <div className="grid grid-cols-1 sm:mt-24 mt-6 mb-6 sm:mb-24 eventshomepage gap-y-8 sm:grid-cols-2 lg:grid-cols-3  gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
//             {showwebinar.map((webinar) => (
//               <div
//                 key={`dynamic-${webinar.slug}`}
//                 className="flex flex-col space-y-6"
//               >
//                 <Link href={`/webinars/${webinar.slug}`}>
//                   <img
//                     src={webinar.image_one}
//                     alt={webinar.heading_one}
//                     className="object-cover rounded transition-transform duration-300 ease-in-out hover:scale-110"
//                   />
//                 </Link>
//                 <h2
//                   className="text-xl mt-2 sm:text-[22px] font-light leading-none mb-3"
//                   style={{
//                     display: "-webkit-box",
//                     WebkitLineClamp: 3,
//                     WebkitBoxOrient: "vertical",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                   }}
//                 >
//                   {webinar.heading_one}
//                 </h2>
//                 <p className="text-[#63666A] pt-4 font-light text-[18px] leading-relaxed flex-grow">
//                   {webinar.sub_heading}
//                 </p>
//                 <Link href={`/webinars/${webinar.slug}`}>
//                   <button
//                     className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
//                     type="button"
//                   >
//                     VIEW WEBINAR
//                   </button>
//                 </Link>
//               </div>
//             ))}

//             {webinars.map((event) => (
//               <div
//                 key={`static-${event.id}`}
//                 className="flex flex-col space-y-6"
//               >
//                 <Link href={`/${event.slug}`}>
//                   <img
//                     src={event.image}
//                     alt={event.title}
//                     className="object-cover rounded transition-transform duration-300 ease-in-out hover:scale-110"
//                   />
//                 </Link>
//                 <h2
//                   className="text-xl  sm:text-[22px] font-light leading-7 pt-1"
//                   style={{
//                     display: "-webkit-box",
//                     WebkitLineClamp: 2,
//                     WebkitBoxOrient: "vertical",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                   }}
//                 >
//                   {event.title}
//                 </h2>

//                 <p className="text-[#63666A] font-light text-[18px] mb-3 flex-grow">
//                   {event.description}
//                 </p>
//                 <Link href={`/${event.slug}`}>
//                   <button
//                     type="button"
//                     className="mt-8 cursor-pointer tracking-[0.6px] bg-[#bD302b] hover:bg-[#8B0E0A] text-white font-sans font-light text-[12px] px-[24px] py-[8px] rounded-none w-fit"
//                   >
//                     VIEW WEBINAR
//                   </button>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </>
//       </div>
//     </>
//   );
// };

// export default page;

"use client";
import React from "react";
import Link from "next/link";

const Page = () => {
  const webinars = [
    {
      id: 1,
      title:
        "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modeling Fundamentals",
      slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
      image: "/webinars/Vaccine-Image.png",
      description:
        "A deep dive into vaccine forecasting. Viscadia addresses current and future trends and navigates through the complexities of modeling fundamentals necessary for vaccine forecasts.",
    },
    {
      id: 2,
      title:
        "The Devil is in the Details – A Checklist for Developing Successful EU Pharma and MedTech Forecasts",
      slug: "developing_successful_eu_pharma_and_medtech_forecasts",
      image: "/webinars/world_of_pill-557x384.png",
      description:
        "Successfully transitioning US forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise.",
    },
    {
      id: 3,
      title: "Strategies for Developing Successful Global Med Tech Forecasts",
      slug: "strategies-for-developing-successful-global-med-tech-forecasts",
      image: "/webinars/doctor-from-future-concept-557x384.png",
      description:
        "Join us as we discuss the unique challenges in global forecasting for new medical technologies.",
    },
    {
      id: 4,
      title: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
      slug: "forecasting-cervical-cancer-treatment-trends-and-events",
      image: "/webinars/Upcoming-Webinar-Q1-2024-5-1.webp",
      description:
        "This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.",
    },
    {
      id: 5,
      title: "Incorporating Risk in Early-Stage Forecasts",
      slug: "incorporating-risk-in-early-stage-forecasts",
      image:
        "/webinars/businessman-analyzing-financial-data-computer-corporate-business-development-2.png",
      description:
        "This webinar highlights tools for quantifying and effectively communicating risk in early-stage forecasting.",
    },
    {
      id: 6,
      title:
        "Begin with the End in Mind Designing Demand Research to Drive the Forecast",
      slug: "begin-with-the-end-in-mind",
      image: "/webinars/Group-836-2.webp",
      description:
        "This webinar focuses on aligning cutting-edge demand study research methods with forecasting to achieve greater clarity and confidence in forecasts.",
    },
    {
      id: 7,
      title: "Estimating Bolus Patients Forecasting in Oncology",
      slug: "estimating-bolus-patients",
      image: "/webinars/radiation-onco-1-1.webp",
      description:
        "This webinar focuses on the phenomenon of bolus demand during a drug’s launch and discusses tools for properly incorporating bolus demand in forecasts.",
    },
    {
      id: 8,
      title: "Key Patient Flow Constructs In Breast Cancer Forecast Modeling",
      slug: "breastcancerwebinar",
      image: "/webinars/Group-79-1.webp",
      description:
        "This webinar highlights the intricate journey of breast cancer treatment, while delving into the constructs of patient flow modeling, and addresses the pertinent commercial risks associated with these dynamics.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="sm:h-[480px] h-[400px] w-full relative text-white">
        <img
          className="h-full w-full object-cover"
          src="/events/vis_hero_interior_EVENTS-WEBINARS2.gif"
          alt="Webinars Hero"
        />
        {/* Overlay text */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2 md:max-w-[85%] flex justify-end lg:h-[64%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] lg:text-[50px] font-light leading-14">
              Webinars
            </h2>
          </div>
        </div>
      </div>

      {/* Webinar Cards */}
      <div className="grid grid-cols-1 sm:mt-24 mt-6 mb-6 sm:mb-24 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
        {webinars.map((event) => (
          <div key={event.id} className="flex flex-col space-y-6">
            <Link href={`/${event.slug}`}>
              <img
                src={event.image}
                alt={event.title}
                className="object-cover rounded transition-transform duration-300 ease-in-out hover:scale-110"
              />
            </Link>
            <h2
              className="text-xl sm:text-[22px] font-light leading-7 pt-1"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {event.title}
            </h2>
            <p className="text-[#63666A] font-light text-[18px] mb-3 flex-grow">
              {event.description}
            </p>
            <Link href={`/${event.slug}`}>
              <button
                type="button"
                className="mt-8 cursor-pointer tracking-[0.6px] bg-[#bD302b] hover:bg-[#8B0E0A] text-white font-sans font-light text-[12px] px-[24px] py-[8px] rounded-none w-fit"
              >
                VIEW WEBINAR
              </button>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default Page;

// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// const page = () => {
//   const [showwebinar, setShowWebinar] = useState([]);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     const showdata = async () => {
//       try {
//         const showAllevents = await axios.get(
//           "http://192.168.0.191:4005/api/v1/webinar"
//         );
//         setShowWebinar(showAllevents?.data?.data || []);
//         console.log(showAllevents?.data?.data || []);
//       } catch (err) {
//         console.log(err);
//       } finally {
//         setTimeout(() => {
//           setLoading(false);
//         }, 1500);
//       }
//     };
//     showdata();
//   }, []);

//   return (
//     <>
//       {/* Hero Section */}
//       <div className="sm:h-[480px] h-[400px] w-full  relative text-white">
//         <img
//           className="h-full w-full "
//           src="/events/vis_hero_interior_EVENTS-WEBINARS2.gif"
//         />
//         {/* overlay text  */}
//         <div className="h-full w-full absolute top-0 left-0 z-10">
//           <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2  md:max-w-[85%] flex justify-end  lg:h-[64%] flex-col mx-auto">
//             <h2 className="text-[24px] md:text-[30px] lg:text-[50px] font-light leading-14 ">
//               Webinars
//             </h2>
//           </div>
//         </div>
//       </div>
//       <div>
//         <>
//           <div className="grid grid-cols-1 sm:mt-24 mt-6 mb-6 sm:mb-24 eventshomepage gap-y-8 sm:grid-cols-2 lg:grid-cols-3  gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
//             {showwebinar.map((webinar) => (
//               <div
//                 key={`dynamic-${webinar.slug}`}
//                 className="flex flex-col space-y-6"
//               >
//                 <Link href={`/webinars/${webinar.slug}`}>
//                   <img
//                     src={webinar.image_one}
//                     alt={webinar.heading_one}
//                     className="object-cover rounded transition-transform duration-300 ease-in-out hover:scale-110"
//                   />
//                 </Link>
//                 <h2
//                   className="text-xl mt-2 sm:text-[22px] font-light leading-none mb-3"
//                   style={{
//                     display: "-webkit-box",
//                     WebkitLineClamp: 3,
//                     WebkitBoxOrient: "vertical",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                   }}
//                 >
//                   {webinar.heading_one}
//                 </h2>
//                 <p className="text-[#63666A] pt-4 font-light text-[18px] leading-relaxed flex-grow">
//                   {webinar.sub_heading}
//                 </p>
//                 <Link href={`/webinars/${webinar.slug}`}>
//                   <button
//                     className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
//                     type="button"
//                   >
//                     VIEW WEBINAR
//                   </button>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </>
//       </div>
//     </>
//   );
// };

// export default page;
