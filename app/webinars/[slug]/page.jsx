"use client";
import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

const webinars = [
    {
        id: 1,
        title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modelling Fundamentals",
        slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
        bgimageone: "/webinars/VIS_Q4_webinarPage_Thumbnail.png",
        titletwo:
            "Join us for an in-depth webinar where we’ll explore the dynamic landscape of vaccine forecasting. We will examine the current and future market trends, share insights into the complexities of predicting vaccine demand, and break down the essential fundamentals of developing effective vaccine forecasting models. Don’t miss out on this opportunity to deepen your understanding of vaccine forecasts.",
        about: {
            title: "KEY TAKEAWAYS:",
            points: [
                "UNDERSTAND CURRENT AND FUTURE TRENDS IN THE VACCINE MARKET LANDSCAPE",
                "IDENTIFY KEY DRIVERS INFLUENCING VACCINE DEMAND INCLUDING VACCINE TYPES, RECOMMENDATION SCHEDULES, AND VACCINATION UPTAKE/HESITANCY",
                "LEARN THE MODELLING FUNDAMENTALS ESSENTIAL FOR SUCCESSFUL VACCINE DEMAND FORECASTING",
            ],
            image: "/webinars/Pharmacy.png",
        },
        forecasting: [
            { header: "Speaker" },
            {
                id: 1,
                image: '/casestudies/KT-Headshot.png',
                name: 'krittika Tokas',
                role: 'Associate Prinicple',
                description: 'Krittika is an Associate Principal located in our Delhi, India office.  She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.',
                click: "Click to learn more >",
            }
        ],
        webinarVideo: {
            text: "Webinar Video",
            image: "/webinars/Webinar-Cover-1536x828.png",
            alt: "Cover image for vaccine forecasting webinar",
        },
    },
    {
        id: 2,
        title: "THE DEVIL IS IN THE DETAILS - A CHECKLIST FOR DEVELOPING SUCCESSFUL EU PHARMA AND MEDTECH FORECASTS",
        slug: "developing_successful_eu_pharma_and_medtech_forecasts",
        bgimageone: "/webinars/Pills-Map.png",
        titletwo:
            "Forecasting the value of biopharmaceutical and Med Tech assets often begins with the US market due to its size and significance. However, successfully transitioning these forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise, often leading to redefinition of forecast structures and assumptions. Drawing on examples from our extensive forecasting experience, we outline a comprehensive checklist that highlights the critical differences between the US and European markets and forecasts.",
        about: {
            title: "KEY TAKEAWAYS:",
            points: [
                "EXPLORE KEY MARKET DIFFERENCES: UNDERSTAND HOW VARIATIONS IN MARKET LANDSCAPES, PATIENT AND PRESCRIBER ATTITUDES AND BEHAVIORS, REGULATION, AND MARKET ACCESS AND PRICING ENVIRONMENTS INFLUENCE THE STRUCTURE AND ASSUMPTIONS UNDERLYING EU FORECASTS.",
                "IDENTIFY SUCCESS FACTORS: PINPOINT THE MOST IMPORTANT ELEMENTS THAT CONTRIBUTE TO SUCCESSFUL FORECASTING IN EUROPEAN MARKETS.",
            ],
            image: "/webinars/Pharmacy.png",
        },
        forecasting: [
            { header: "Speaker" },
            {
                id: 1,
                image: '/casestudies/doug.webp',
                name: 'Doug Willson',
                role: 'Principal',
                description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                click: 'Click to learn more >',
            },
            {
                id: 2,
                image: "/casestudies/Rajat_DP.png",
                name: "Rajat Parmar",
                role: "Associate Principal",
                description: "Rajat leads Viscadia’s European office in Lucerne, Switzerland, bringing over 8 years of expertise in forecasting, market research, and financial modelling in the life sciences industry.",
                click: "Click to learn more >",
            },
        ],
        webinarVideo: {
            text: "Webinar Video",
            image: "/webinars/Webinar-Cover-1536x828.png",
            alt: "Cover image for vaccine forecasting webinar",
        },
    },
    {
        id: 3,
        title: "STRATEGIES FOR DEVELOPING SUCCESSFUL GLOBAL MED TECH FORECASTS",
        slug: "strategies-for-developing-successful-global-med-tech-forecasts",
        bgimageone: "/webinars/new-webinar3.png",
        titletwo:
            "Join us as we discuss the unique challenges in global forecasting for new medical technologies.",
        // buttonview: 'View Webinar',

        about: {
            title: "KEY TAKEAWAYS:",
            points: [
                "BUILDING A LONG RUN FORECAST – CAPTURING THE ROLE OF MARKET SHAPING INVESTMENTS ON PRODUCT ADOPTION AND PEAK MARKET SHARES.​",
                "IDENTIFY THE KEY FACTORS FOR DEVELOPING A SUCCESSFUL MED TECH FORECAST IN GLOBAL MARKETS.​",
            ],
            image: "/webinars/new-webinar2.png",
        },
        forecasting: [
            { header: "Speaker" },

            {
                id: 1,
                image: '/casestudies/doug.webp',
                name: 'Doug Willson',
                role: 'Principal',
                description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                click: 'Click to learn more >',
            },

        ],
        webinarVideo: {
            text: "Webinar Video",
            image: "/webinars/Webinar-Cover-1536x828.png",
            alt: "Cover image for vaccine forecasting webinar",
        },
    },
    {
        id: 4,
        title: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
        slug: "forecasting-cervical-cancer-treatment-trends-and-events",
        bgimageone: "/webinars/Frame-25-4.webp",
        titletwo:
            "Cervical cancer continues to impose a significant burden on women, underscoring the importance of widespread awareness regarding prevention, screening, and treatment. Recent advancements show promise in addressing unmet needs. This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.",
        // buttonview: 'View Webinar',

        about: {
            title: "KEY TAKEAWAYS:",
            points: [
                "Understanding treatment modalities​",
                "Reviewing key trends and market events​",
            ],
            image: "/webinars/Frame-scaled.webp",
        },
        forecasting: [
            { header: "Speaker" },

            {
                id: 1,
                image: "/casestudies/SKK-LinkedIn-1-1.webp",
                name: "Satish K. Kauta",
                role: "Founder & CEO",
                description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
            },
            {
                id: 2,
                image: '/casestudies/anindya.webp',
                name: 'Anindya Roy',
                role: 'Prinicple',
                description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',

            },

        ],
        webinarVideo: {
            text: "Webinar Video",
            image: "/webinars/image-73.webp",
            alt: "Cover image for vaccine forecasting webinar",
        },
    }
];

// Simple slugify function
const slugify = (text) =>
    text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "")
        .replace(/--+/g, "-")
        .replace(/^-+/, "")
        .replace(/-+$/, "");

const WebinarSection = () => {
    const { slug } = useParams();
    const webinar = webinars.find((w) => w.slug === slug) || webinars[0];
    return (
        <div>
            <div className="flex flex-col md:flex-row bg-white overflow-hidden relative">
                {/* Text Content Section */}
                <div className="flex-1 p-8 md:p-20 max-w-[640px] text-black font-light">
                    <h2 className="text-xl md:text-[28px] mb-4">{webinar.title}</h2>
                    <p className="text-base text-[#63666A] leading-tight">
                        {webinar.titletwo}
                    </p>

                </div>

                {/* Image Section */}
                <div className="flex-1 relative">
                    <img
                        src={webinar.bgimageone}
                        alt={webinar.title}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            <div className="font-sans text-[#2e2e2e]">
                <section
                    key={webinar.id}
                    className="relative min-h-[400px] bg-white bg-cover bg-no-repeat bg-left-top flex items-center"
                    style={{ backgroundImage: `url(${webinar.about.image})` }}
                >
                    <div className="container mx-auto py-12 md:py-16">
                        <div className="max-w-2xl ml-auto text-left">
                            <h2 className="text-white text-[32px] font-light leading-tight">
                                {webinar.about.title}
                            </h2>
                            <ul className="mt-6 space-y-5 items-center">
                                {webinar.about.points.map((point, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start text-white font-light text-base leading-snug"
                                    >
                                        <img src="/webinars/check-removebg-preview.png" className="w-10 h-10 mr-3" />
                                        <span className="text-[14px]">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
            <div className="webinarvideo mt-15 mb-15 text-center">
                <h2 className="text-black text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.text}
                </h2>
                <img
                    src={webinar.webinarVideo.image}
                    className="w-[681px] h-[381px] mx-auto"
                    alt={webinar.webinarVideo.alt}
                />
            </div>

            <div className="mt-[20px] mb-[30px] max-w-[1100px] mx-auto">
                
                <h2 className="text-black text-[18px] text-center sm:text-[34px] font-light mb-6">
                    {webinar.forecasting[0].header}
                </h2>

                {/* Speaker Grid */}
                <div className="flex flex-wrap justify-center gap-10 mb-24 sm:mb-48">
                    {webinar.forecasting
                        ?.filter((person) => person.id) 
                        .map((person) => (
                            <Link key={person.id} href={`/forecasting/${slugify(person.name)}`}>
                                <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                                    <div className="relative w-full h-[260px] group overflow-hidden">
                                        <img
                                            src={person.image}
                                            alt={person.name}
                                            className="w-full  h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-b from-[#163D66C9]/60 to-[#163D66C9]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">

                                            <p className="text-[14px] leading-4">{person.description}</p>
                                            {person.click && (
                                                <span className="mt-4 text-[14px]">{person.click}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="mt-2 text-center">
                                        <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
                                            {person.name}
                                        </h2>
                                        <p className="text-black text-[14px] px-1 font-light">
                                            {person.role}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                </div>
            </div>

        </div>
    );
};

export default WebinarSection;
