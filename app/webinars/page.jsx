"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/CommonComponent/Navbar";
import Footer from '@/app/CommonComponent/Footer';
import Link from "next/link";

const page = () => {

    const webinars = [
        {
            id: 1,
            title: 'Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modeling Fundamentals',
            description: 'A deep dive into vaccine forecasting. Viscadia addresses current and future trends and navigates through the complexities of modeling fundamentals necessary for vaccine forecasts.',
            image: 'https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-557x384.png',
            link: '/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals/',
        },
        {
            id: 2,
            title: 'The Devil is in the Details – A Checklist for Developing Successful EU Pharma and MedTech Forecasts',
            description: 'Successfully transitioning US forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise.',
            image: 'https://viscadia.com/wp-content/uploads/2024/09/world_of_pill-557x384.png',
            link: '/developing_successful_eu_pharma_and_medtech_forecasts/',
        },
        {
            id: 3,
            title: 'Strategies for Developing Successful Global Med Tech Forecasts',
            description: 'Join us as we discuss the unique challenges in global forecasting for new medical technologies.',
            image: 'https://viscadia.com/wp-content/uploads/2024/08/doctor-from-future-concept-557x384.png',
            link: '/strategies-for-developing-successful-global-med-tech-forecasts',
        },
        {
            id: 4,
            title: 'Forecasting Cervical Cancer: Treatment, Trends, and Events',
            description: 'This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.',
            image: 'https://viscadia.com/wp-content/uploads/2024/01/Upcoming-Webinar-Q1-2024-5-1-557x384.webp',
            link: '/forecasting-cervical-cancer-treatment-trends-and-events/',
        },
        {
            id: 5,
            title: 'Incorporating Risk in Early-Stage Forecasts',
            description: 'This webinar highlights tools for quantifying and effectively communicating risk in early-stage forecasting.',
            image: 'https://viscadia.com/wp-content/uploads/2024/08/businessman-analyzing-financial-data-computer-corporate-business-development-2-557x384.png',
            link: '/incorporating-risk-in-early-stage-forecasts/',
        },
        {
            id: 6,
            title: 'Begin with the End in Mind Designing Demand Research to Drive the Forecast',
            description: 'This webinar focuses on aligning cutting-edge demand study research methods with forecasting to achieve greater clarity and confidence in forecasts.',
            image: 'https://viscadia.com/wp-content/uploads/2023/11/Group-836-2-557x384.webp',
            link: '/begin-with-the-end-in-mind/',
        },
        {
            id: 7,
            title: 'Estimating Bolus Patients Forecasting in Oncology',
            description: 'This webinar focuses on the phenomenon of bolus demand during a drug’s launch and discusses tools for properly incorporating bolus demand in forecasts.',
            image: 'https://viscadia.com/wp-content/uploads/2023/11/radiation-onco-1-1-557x384.webp',
            link: '/estimating-bolus-patients/',
        },
        {
            id: 8,
            title: 'Key Patient Flow Constructs In Breast Cancer Forecast Modeling',
            description: 'This webinar highlights the intricate journey of breast cancer treatment, while delving into the constructs of patient flow modeling, and addresses the pertinent commercial risks associated with these dynamics.',
            image: 'https://viscadia.com/wp-content/uploads/2023/11/Group-79-1-557x384.webp',
            link: '/breastcancerwebinar/',
        },
    ];

    const router = useRouter();

    // Convert title to URL-friendly slug
    const slug = (title) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-") // replace spaces/special chars with hyphen
            .replace(/(^-|-$)/g, "");    // remove leading/trailing hyphens
    }



    return (
        <div className="font-arial">
            <Navbar />

            <section
                className="relative bg-[#133D65] min-h-[276px] md:min-h-[276px] flex items-center justify-center py-[60px] px-[20px] md:px-[140px]"
                style={{
                    backgroundImage: `url('https://viscadia.com/wp-content/uploads/2024/02/vis_hero_interior_EVENTS-WEBINARS.gif')`,
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                }}
            >
                <div className="absolute inset-0 bg-[#133D65] opacity-48"></div>
                <div className="relative max-w-[1440px] w-full mx-auto flex">
                    <div className="w-full md:w-[60%]">
                        <h1 className="text-white text-[36px] md:text-[50px] font-bold text-left">
                            Webinars
                        </h1>
                    </div>
                    <div className="hidden md:block md:w-[40%]"></div>
                </div>
            </section>

            {/* Webinar Grid Sections */}
            {Array.from({ length: Math.ceil(webinars.length / 3) }).map((_, sectionIndex) => (
                <section
                    key={sectionIndex}
                    className="bg-white py-[50px] md:py-[80px] px-[20px] md:px-[140px]"
                >
                    <div className="max-w-[1440px] mx-auto flex flex-wrap gap-[40px] md:gap-[30px]">
                        {webinars
                            .slice(sectionIndex * 3, (sectionIndex + 1) * 3)
                            .map((webinar) => (
                                <div
                                    key={webinar?.id}
                                    className="w-full md:w-[calc(33.333%-20px)] flex flex-col gap-[10px] md:gap-[30px]"
                                >
                                    <a href={webinar?.link}>
                                        <img
                                            src={webinar?.image}
                                            alt={webinar?.title}
                                            className="w-full h-auto transform transition-transform duration-300 hover:scale-105"
                                            loading={sectionIndex > 0 ? 'lazy' : 'eager'}
                                            fetchpriority={sectionIndex === 0 ? 'high' : 'auto'}
                                        />
                                    </a>
                                    <h2 className="text-[#133D65] text-[20px] md:text-[22px] font-bold">
                                        {webinar?.title}
                                    </h2>
                                    <div className="h-[20px] md:h-[42.5px]"></div>
                                    <p className="text-[#194B79] text-[17px] md:text-[18px]">
                                        {webinar?.description}
                                    </p>
                                    {/* <a
                                        href={webinar?.link}
                                        className="inline-block bg-[#163D66] text-white text-[14px] md:text-[12px] font-extrabold uppercase tracking-[0.6px] py-2 px-4 hover:bg-[#F4D35E] hover:text-[#163D66] transition-colors duration-300"
                                    >
                                        View Webinar
                                    </a> */}
                                    <Link
                                        href={`/webinars/${slug(webinar?.title)}`}
                                        className="inline-block bg-[#163D66] text-white text-[14px] md:text-[12px] font-extrabold uppercase tracking-[0.6px] py-2 px-4 hover:bg-[#F4D35E] hover:text-[#163D66] transition-colors duration-300"
                                    >
                                        Go to Webinar
                                    </Link>
                                </div>
                            ))}
                    </div>
                </section>
            ))}
            <Footer />
        </div>
    );
}

export default page;
