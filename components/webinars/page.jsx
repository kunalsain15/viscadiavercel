// import React from "react";
// import Link from "next/link";
// import { notFound } from "next/navigation";

// const Page = ({ params = {} }) => {
//     const webinars = [
//         {
//             id: 1,
//             title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modeling Fundamentals",
//             slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
//             image: "/webinars/Vaccine-Image.png",
//             description:
//                 "A deep dive into vaccine forecasting. Viscadia addresses current and future trends and navigates through the complexities of modeling fundamentals necessary for vaccine forecasts.",
//         },
//         {
//             id: 2,
//             title: "The Devil is in the Details – A Checklist for Developing Successful EU Pharma and MedTech Forecasts",
//             slug: "developing_successful_eu_pharma_and_medtech_forecasts",
//             image: "/webinars/world_of_pill.png",
//             description:
//                 "Successfully transitioning US forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise.",
//         },
//         {
//             id: 3,
//             title: "Strategies for Developing Successful Global Med Tech Forecasts",
//             slug: "bio-international-convention-2025",
//             image: "/events/BIO_Boston.png",
//             description:
//                 "Join us as we discuss the unique challenges in global forecasting for new medical technologies.",
//         },
//         {
//             id: 4,
//             title: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
//             slug: "pmsa-usa-2025",
//             image: "/webinars/Upcoming-Webinar-Q1-2024-5-1.webp",
//             description:
//                 "This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.",
//         },
//         {
//             id: 5,
//             title: "Incorporating Risk in Early-Stage Forecasts",
//             slug: "pmrc-eu-2025",
//             image: "/webinars/businessman-analyzing-financial-data-computer-corporate-business-development-2.png",
//             description:
//                 "This webinar highlights tools for quantifying and effectively communicating risk in early-stage forecasting.",
//         },
//         {
//             id: 6,
//             title: "Begin with the End in Mind Designing Demand Research to Drive the Forecast",
//             slug: "intellus-summit-2025",
//             image: "/webinars/Group-836-2.webp",
//             description:
//                 "This webinar focuses on aligning cutting-edge demand study research methods with forecasting to achieve greater clarity and confidence in forecasts.",
//         },
//         {
//             id: 7,
//             title: "Estimating Bolus Patients Forecasting in Oncology",
//             slug: "pmrc-usa-2025",
//             image: "/webinars/radiation-onco-1-1.webp",
//             description:
//                 "This webinar focuses on the phenomenon of bolus demand during a drug’s launch and discusses tools for properly incorporating bolus demand in forecasts.",
//         },
//         {
//             id: 8,
//             title: "Key Patient Flow Constructs In Breast Cancer Forecast Modeling",
//             slug: "npp-2024",
//             image: "/webinars/Group-79-1.webp",
//             description:
//                 "This webinar highlights the intricate journey of breast cancer treatment, while delving into the constructs of patient flow modeling, and addresses the pertinent commercial risks associated with these dynamics.",
//         },
//     ];

//     return (
//         <>
//             {/* Hero Section */}
//             <div
//                 className="relative w-full h-[400px] bg-center bg-no-repeat bg-cover transition-all duration-300"
//                 style={{
//                     backgroundImage:
//                         "url('/events/vis_hero_interior_EVENTS-WEBINARS2.gif')",
//                 }}
//             >
//                 <div className="absolute inset-0 flex flex-col text-left items-start justify-center px-6 sm:px-28 space-y-4">
//                     <h2 className="text-white text-2xl sm:text-5xl font-light tracking-wide">
//                         Webinars
//                     </h2>
//                 </div>
//             </div>

//             {/* Events Grid */}
//             <div className="grid grid-cols-1 mb-12 sm:grid-cols-2 lg:grid-cols-3 gap-9 pt-10 pb-10 2xl:max-w-[1400px] md:max-w-[85%] mx-auto">
//                 {events.map((event) => (
//                     <div key={event.id} className="flex flex-col space-y-6">
//                         <img
//                             src={event.image}
//                             alt={event.title}
//                             className="object-cover rounded transition-transform duration-300 ease-in-out hover:scale-110"
//                         />
//                         <h2 className="text-base sm:text-xl font-light leading-snug pt-1">
//                             {event.title}
//                         </h2>
//                         <p className="text-[#63666A] pt-4 font-light text-[18px] leading-relaxed flex-grow">
//                             {event.description}
//                         </p>
//                         <Link href={`/webinars/${event.slug}`}>
//                             <button
//                                 className="frm_button_submit mt-3 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-sm px-[23px] py-[7px] w-fit"
//                                 type="button"
//                             >
//                                 VIEW WEBINAR
//                             </button>
//                         </Link>
//                     </div>
//                 ))}
//             </div>
//         </>
//     );
// };

// export default Page;



"use client";
import React from "react";
import Link from "next/link";

const webinars = [
    {
        id: 1,
        title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modeling Fundamentals",
        slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
        image: "/webinars/Vaccine-Image.png",
        description:
            "A deep dive into vaccine forecasting. Viscadia addresses current and future trends and navigates through the complexities of modeling fundamentals necessary for vaccine forecasts.",
    },
    {
        id: 2,
        title: "The Devil is in the Details – A Checklist for Developing Successful EU Pharma and MedTech Forecasts",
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
        slug: "begin-with-the-end-in-mind",
        image: "/webinars/businessman-analyzing-financial-data-computer-corporate-business-development-2.png",
        description:
            "This webinar highlights tools for quantifying and effectively communicating risk in early-stage forecasting.",
    },
    {
        id: 6,
        title: "Begin with the End in Mind Designing Demand Research to Drive the Forecast",
        slug: "estimating-bolus-patients",
        image: "/webinars/Group-836-2.webp",
        description:
            "This webinar focuses on aligning cutting-edge demand study research methods with forecasting to achieve greater clarity and confidence in forecasts.",
    },
    {
        id: 7,
        title: "Estimating Bolus Patients Forecasting in Oncology",
        slug: "pmrc-usa-2025",
        image: "/webinars/radiation-onco-1-1.webp",
        description:
            "This webinar focuses on the phenomenon of bolus demand during a drug’s launch and discusses tools for properly incorporating bolus demand in forecasts.",
    },
    {
        id: 8,
        title: "Key Patient Flow Constructs In Breast Cancer Forecast Modeling",
        slug: "npp-2024",
        image: "/webinars/Group-79-1.webp",
        description:
            "This webinar highlights the intricate journey of breast cancer treatment, while delving into the constructs of patient flow modeling, and addresses the pertinent commercial risks associated with these dynamics.",
    },
];

const Page = () => {
    return (
        <>
            {/* Hero Section */}
            <div
                className="relative w-full h-[400px] bg-center bg-no-repeat bg-cover transition-all duration-300"
                style={{
                    backgroundImage:
                        "url('/events/vis_hero_interior_EVENTS-WEBINARS2.gif')",
                }}
            >
                <div className="absolute inset-0 flex flex-col text-left items-start justify-center px-6 sm:px-28 space-y-4">
                    <h2 className="text-white text-2xl sm:text-5xl font-light tracking-wide">
                        Webinars
                    </h2>
                </div>
            </div>

            {/* Webinars Grid */}
            <div className="grid grid-cols-1 mb-12 sm:grid-cols-2 lg:grid-cols-3 gap-9 pt-10 pb-10 2xl:max-w-[1400px] md:max-w-[85%] mx-auto">
                {webinars.map((event) => (
                    <div key={event.id} className="flex flex-col space-y-6">
                        <img
                            src={event.image}
                            alt={event.title}
                            className="object-cover rounded transition-transform duration-300 ease-in-out hover:scale-110"
                        />
                        <h2 className="text-base sm:text-xl font-light leading-snug pt-1">
                            {event.title}
                        </h2>
                        <p className="text-[#63666A] pt-4 font-light text-[18px] leading-relaxed flex-grow">
                            {event.description}
                        </p>
                        <Link href={`/webinars/${event.slug}`}>
                            <button
                                className="frm_button_submit mt-3 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-sm px-[23px] py-[7px] w-fit"
                                type="button"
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
