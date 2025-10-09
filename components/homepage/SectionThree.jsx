// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// const SectionThree = () => {
//   const [showevents, setShowEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     const showdata = async () => {
//       try {
//         const showAllevents = await axios.get(
//           "http://192.168.0.193:4005/api/v1/events"
//         );
//         setShowEvents(showAllevents?.data?.data || []);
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
//     <div>
//       <div className="2xl:max-w-[1400px] mt-[520px] md:px-0 px-6 sm:mt-[350px] lg:mt-[156px] md:max-w-[85%] mx-auto min-h-[380px] flex md:flex-row flex-col mb-16">
//         <div className="md:w-[70%] h-full">
//           <h3 className="text-[24px]  md:text-[40px] leading-[1.1] sm:leading-[45px] font-light">
//             The Devil is in the Details - A Checklist for Developing Successful
//             EU Pharma and MedTech Forecasts
//           </h3>
//           <p className="text-[16px] text-[#63666A] leading-[30px] mt-5 font-light">
//             Discover how Viscadia’s presence and experience in the EU empowers
//             European Pharma and MedTech companies to elevate their forecasting
//             strategies. We discuss the complex dynamics of EU markets and the
//             unique forecasting approaches required to succeed. Our experts share
//             industry insights and proven methodologies, highlighting how
//             Viscadia’s global forecasting expertise enables more accurate,
//             actionable forecasts tailored to European needs. With a dedicated
//             presence in Lucerne, Switzerland, Viscadia is poised to provide
//             local support and deeper insights, helping clients achieve
//             forecasting excellence across the European life sciences sector.
//           </p>
//           <Link href="/">
//             <button className="mainBg border-0 w-[220px] font-light mt-8 h-[40px] flex justify-center items-center">
//               WATCH WEBINAR NOW
//             </button>
//           </Link>
//         </div>
//         <div className="md:w-[25%] h-full flex mt-10 lg:mt-0 sm:mt-10 justify-start lg:justify-end">
//           <img
//             className="lg:w-[90%] sm:w-[50%]"
//             src="./homeAssets/Viscadia-Opens-European-Offices.png"
//             alt=""
//           />
//         </div>
//       </div>
//       <div className=" mb-8">
//         {loading ? (
//           <div className="flex justify-center items-center col-span-full">
//             <img
//               src="/__Iphone-spinner-1.gif"
//               alt="Loading..."
//               className="w-16 h-16"
//             />
//           </div>
//         ) : (
//           <>
//             <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-4 gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
//               {showevents.map((showevents) => (
//                 <div key={showevents.id} className="flex flex-col space-y-3">
//                   <img
//                     src={showevents.image}
//                     alt={showevents.title}
//                     className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
//                   />
//                   <h2 className="text-xl sm:text-[34px] font-light leading-none pt-1">
//                     {showevents.title}
//                   </h2>
//                   <p className="text-black font-light text-base leading-relaxed flex-grow">
//                     {showevents.sub_heading}
//                   </p>
//                   <Link href={`/events/${showevents.id}`}>
//                     <button
//                       className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
//                       type="button"
//                     >
//                       VIEW EVENT
//                     </button>
//                   </Link>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SectionThree;

"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
const SectionThree = () => {
  const [showevents, setShowEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const showdata = async () => {
      try {
        const showAllevents = await axios.get(
          "http://192.168.0.193:4005/api/v1/events"
        );
        setShowEvents(showAllevents?.data?.data || []);
        console.log(showAllevents?.data?.data || []);
      } catch (err) {
        console.log(err);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      }
    };
    showdata();
  }, []);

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
      image: "/webinars/world_of_pill.png",
      description:
        "Successfully transitioning US forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise.",
    },
    {
      id: 3,
      title: "Strategies for Developing Successful Global Med Tech Forecasts",
      slug: "strategies-for-developing-successful-global-med-tech-forecasts",
      image: "/events/BIO_Boston.png",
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
    <div>
      <div className="2xl:max-w-[1400px] mt-[447px] md:px-0 px-6  lg:mt-[156px] md:max-w-[85%] mx-auto min-h-[380px] flex md:flex-row flex-col mb-16">
        <div className="md:w-[70%] h-full">
          <h3 className="text-[24px]  md:text-[40px] leading-[1.1] sm:leading-[45px] font-light">
            The Devil is in the Details - A Checklist for Developing Successful
            EU Pharma and MedTech Forecasts
          </h3>
          <p className="text-[16px] text-[#63666A] leading-[30px] mt-5 font-light">
            Discover how Viscadia’s presence and experience in the EU empowers
            European Pharma and MedTech companies to elevate their forecasting
            strategies. We discuss the complex dynamics of EU markets and the
            unique forecasting approaches required to succeed. Our experts share
            industry insights and proven methodologies, highlighting how
            Viscadia’s global forecasting expertise enables more accurate,
            actionable forecasts tailored to European needs. With a dedicated
            presence in Lucerne, Switzerland, Viscadia is poised to provide
            local support and deeper insights, helping clients achieve
            forecasting excellence across the European life sciences sector.
          </p>
          <Link href="/">
            <button className="mainBg border-0 w-[220px] font-light mt-8 h-[40px] flex justify-center items-center">
              WATCH WEBINAR NOW
            </button>
          </Link>
        </div>
        <div className="md:w-[25%] h-full flex mt-10 lg:mt-0 sm:mt-10 justify-start lg:justify-end">
          <img
            className="lg:w-[90%] sm:w-[50%]"
            src="./homeAssets/Viscadia-Opens-European-Offices.png"
            alt=""
          />
        </div>
      </div>
      {/* <div className=" mb-8">
        {loading ? (
          <div className="flex justify-center items-center col-span-full">
            <img
              src="/__Iphone-spinner-1.gif"
              alt="Loading..."
              className="w-16 h-16"
            />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-4 gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
              {showevents.map((showevents) => (
                <div key={showevents.id} className="flex flex-col space-y-3">
                  <img
                    src={showevents.image}
                    alt={showevents.title}
                    className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
                  />
                  <h2 className="text-xl sm:text-[34px] font-light leading-none pt-1">
                    {showevents.title}
                  </h2>
                  <p className="text-black font-light text-base leading-relaxed flex-grow">
                    {showevents.sub_heading}
                  </p>
                  <Link href={`/events/${showevents.id}`}>
                    <button
                      className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
                      type="button"
                    >
                      VIEW EVENT
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </div> */}
      {/* Webinars Grid */}
      <div className="grid grid-cols-1 sm:px-0 px-5 mb-12 sm:grid-cols-2 lg:grid-cols-3 gap-9  2xl:max-w-[1400px] md:max-w-[85%] mx-auto">
        {webinars.map((event) => (
          <div key={event.id} className="flex flex-col space-y-6">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
            />
            <h2 className="text-xl font-light sm:leading-snug pt-0 sm:pt-1">
              {event.title}
            </h2>
            <p className="text-[#63666A] sm:pt-4 font-light text-base sm:text-[18px] sm:leading-relaxed flex-grow">
              {event.description}
            </p>
            <Link href={`/${event.slug}`}>
              <button
                className="frm_button_submit mt-0 sm:mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
                type="button"
              >
                VIEW WEBINAR
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionThree;
