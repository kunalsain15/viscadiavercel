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
//           "https://api.viscadia.com/api/v1/events"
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
//       image: "/webinars/world_of_pill.png",
//       description:
//         "Successfully transitioning US forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise.",
//     },
//     {
//       id: 3,
//       title: "Strategies for Developing Successful Global Med Tech Forecasts",
//       slug: "strategies-for-developing-successful-global-med-tech-forecasts",
//       image: "/events/BIO_Boston.png",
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
//     <div>
//       <div
//         className="2xl:max-w-[84.75rem]
//  devildetailsection  2xl:gap-12  md:px-0 px-6  md:max-w-[80%] lg:max-w-[81%] mx-auto  flex lg:flex-row flex-col sm:mb-16"
//       >
//         <div className="lg:w-[74%] 2xl:space-y-3 2xl:max-w-[1300px] h-full">
//           <h3 className=" 2xl:mt-2 devilsdetailfont  leading-[1.1] md:leading-[34px] xl:leading-[40px] font-light">
//             The Devil is in the Details - A Checklist for Developing Successful
//             EU Pharma and MedTech Forecasts
//           </h3>
//           <div className="md:w-[25%]   block h-full sm:hidden mt-6 lg:mt-0 sm:mt-10 justify-start lg:justify-end">
//             <img
//               className="lg:w-[90%]  sm:w-[50%]"
//               src="./homeAssets/Viscadia-Opens-European-Offices.png"
//               alt=""
//             />
//           </div>
//           <p className="text-[14px]  text-[#4E4E4E] leading-[20px]   mt-4 font-normal">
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
//           <Link href="/developing_successful_eu_pharma_and_medtech_forecasts">
//             <button className="mainBg border-0 w-[220px] font-normal text-base mt-7 h-[40px] flex justify-center items-center">
//               WATCH WEBINAR NOW
//             </button>
//           </Link>
//         </div>

//         <div className="lg:w-[25%] w-full devilsdetail hidden  sm:flex mt-10 lg:mt-3 sm:mt-10 justify-start lg:justify-end">
//           <img
//             className="lg:w-[90%] sm:w-[50%] "
//             src="./homeAssets/Viscadia-Opens-European-Offices.png"
//             alt=""
//           />
//         </div>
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
          "https://api.viscadia.com/api/v1/events"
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
      <div
        className="2xl:max-w-[84.75rem]
 devildetailsection sm:gap-5 2xl:gap-12  md:px-0 px-6  md:max-w-[80%] lg:max-w-[81%] mx-auto  flex lg:flex-row flex-col sm:mb-16"
      >
        <div className="lg:w-[74%] 2xl:space-y-5 2xl:max-w-[1300px] h-full">
          <h3 className=" 2xl:mt-2 devilsdetailfont  leading-[1.1] md:leading-[34px] xl:leading-[45px] font-light">
            The Devil is in the Details - A Checklist for Developing Successful
            EU Pharma and MedTech Forecasts
          </h3>
          <div className="md:w-[25%]   block h-full sm:hidden mt-6 lg:mt-0 sm:mt-10 justify-start lg:justify-end">
            <img
              className="lg:w-[90%]  sm:w-[50%]"
              src="./homeAssets/Viscadia-Opens-European-Offices.png"
              alt=""
            />
          </div>
          <p className="text-[14px] lg:text-[14px]  text-[#4E4E4E] sm:leading-[25px] lg:leading-[22px]   mt-4 font-light">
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
          <Link href="/developing_successful_eu_pharma_and_medtech_forecasts">
            <button className="mainBg border-0 w-[220px] font-normal text-base mt-7 h-[40px] flex justify-center items-center">
              WATCH WEBINAR NOW
            </button>
          </Link>
        </div>

        <div className="lg:w-[25%] w-full devilsdetail hidden  sm:flex mt-10 lg:mt-3 sm:mt-10 justify-start lg:justify-end">
          <img
            className="lg:w-[90%] sm:w-[50%] "
            src="./homeAssets/Viscadia-Opens-European-Offices.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default SectionThree;
