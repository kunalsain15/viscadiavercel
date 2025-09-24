"use client";
import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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
                role: 'Associate principal',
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
                role: 'principal',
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
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        title: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const isValid = Object.values(formData).every(
            (field) => field.trim() !== ""
        );
        if (!isValid) {
            toast.error("Please fill all required fields.");
            return;
        }

        toast.loading("Redirecting to video...");
        setTimeout(() => {
            window.open("https://your-video-link.com", "_blank"); // 👉 यहां अपना video link डालना
            setIsOpen(false);
        }, 1000);
    };
    const webinars = [
        {
            id: 1,
            title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modelling Fundamentals",
            slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
            bgimageone: "/webinars/VIS_Q4_webinarPage_Thumbnail.png",
            titlethree:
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
                    role: 'Associate principal',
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
            titlethree:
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
            titlethree:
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
            titlethree:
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
                    role: 'principal',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',

                },

            ],
            webinarVideo: {
                text: "Webinar Video",
                image: "/webinars/image-73.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 5,
            titlefour: "Begin with the End in Mind",
            slug: "begin-with-the-end-in-mind",
            bgimageone: "/webinars/Frame-47.webp",
            titletwo: "Designing Demand Research to Drive the Forecast",
            titlethree:
                "Join us for an insightful webinar as we delve into the art and science of demand research, designed to empower your forecasting endeavors. Our webinar will equip you with essential strategies to align your demand research with your forecasting objectives.",
            buttonview: 'View Webinar',
            buttonLink: "https://viscadia.com/begin-with-the-end-in-mind/#video",

            about: {
                title: "KEY POINTS DISCUSSED:",
                points: [
                    "Aligning demand research methods with forecasting objectives​",
                    "Using demand research to inform dynamic forecast modeling, multi-stakeholder integration, risk analyses and other advanced topics​",
                    "Tips for avoiding common pitfalls, supercharging demand research for forecast success​",
                ],
                image: "/webinars/Frame-13-9-1536x415.png",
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
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },

            ],
            webinarVideo: {

                textone: "Webinar Video",
                image: "/webinars/image-31.webp",
                imgageone: "/webinars/image-31.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 6,
            titlefour: "ESTIMATING BOLUS PATIENTS",
            slug: "estimating-bolus-patients",
            bgimageone: "/webinars/Frame-47.webp",
            titletwo: "FORECASTING IN ONCOLOGY",
            titlethree:
                "Bolus demand in the pharmaceutical industry represents a sudden and substantial increase in demand that occurs during the drug’s launch. This surge is primarily driven by physicians prescribing the therapy to a group of patients who have eagerly anticipated the drug’s availability.",
            buttonview: 'View Webinar',
            buttonLink: "https://viscadia.com/begin-with-the-end-in-mind/#video",

            about: {
                title: "KEY POINTS DISCUSSED:",
                points: [
                    "INTRODUCTION TO FORECAST METHODS​",
                    "FACTORS CONTRIBUTING TO BOLUS DEMAND​",
                    "TYPES OF BOLUS DEMAND​",
                ],
                image: "/webinars/Frame-13-9-1536x415.png",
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
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },

            ],
            webinarVideo: {

                textone: "Webinar Video",
                image: "/webinars/image-31.webp",
                imgageone: "/webinars/image-31.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 7,
            titlefour: "Key patient flow constructs in BREAST CANCER",
            slug: "breastcancerwebinar",
            bgimageone: "/webinars/banner-image.png",
            titletwo: "FORECAST MODELING",
            titlethree:
                "Breast Cancer is a complex disease. There are several disease types and subtypes making every patient’s journey unique.",
            titlefive: "It is critical to design a patient flow model that is comprehensive, dynamic, and clear.",
            buttonview: 'View Webinar',
            buttonLink: "https://viscadia.netlify.app/viscadia.com/breastcancerwebinar/#webinar_in",

            about: {
                title: "KEY POINTS DISCUSSED:",
                points: [
                    "Breast Cancer treatment journey​",
                    "Key patient flow model design constructs",
                    "Identification of risk within Breast Cancer commercial assessments​",
                ],
                image: "/webinars/section2.png",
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
                    image: '/webinars/Shruti-Gupta_WEB_large.jpg',
                    name: 'Shruti Gupta',
                    role: 'Director, Viscadia India',
                    description: 'Shruti leads forecasting and commercial assessment teams in our New Delhi, India office. She has more than 13 years of analytical consulting experience for the pharmaceutical and biotech industry',
                    click: 'Click to learn more >',
                },
                {
                    id: 3,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },

            ],
            webinarVideo: {

                textone: "Webinar Video",
                image: "/webinars/image-31.webp",
                imgageone: "/webinars/image-31.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        }
    ];
    const { slug } = useParams();
    const webinar = webinars.find((w) => w.slug === slug) || webinars[0];
    return (
        <div>
            <div className="flex flex-col md:flex-row bg-white overflow-hidden relative">
                {/* Text Content Section */}
                <div className="flex-1 p-8 md:p-20 max-w-[640px] text-black font-light">
                    <h2 className="text-xl md:text-[40px] mb-4 leading-none">{webinar.titlefour}</h2>
                    <h2 className="text-xl md:text-[28px] mb-4">{webinar.title}</h2>
                    <p className="text-xl md:text-[28px] mb-4">{webinar.titletwo}</p>
                    <p className="text-base text-[#63666A] leading-tight">
                        {webinar.titlethree}
                    </p>
                    <p className="text-base text-[#63666A] mt-3 leading-tight">
                        {webinar.titlefive}
                    </p>
                    {/* {webinar.buttonview && (
                        <button
                            className="mt-6 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-[18px] px-[23px] py-[7px]"
                            type="button"
                        >
                            {webinar.buttonview}
                        </button>
                    )} */}
                    {webinar.buttonview && webinar.buttonLink && (
                        <a
                            href={webinar.buttonLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <button
                                className="mt-6 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-[18px] px-[23px] py-[7px]"
                                type="button"
                            >
                                {webinar.buttonview}
                            </button>
                        </a>
                    )}


                </div>

                {/* Image Section */}
                <div className="flex-1 relative">
                    <img
                        src={webinar.bgimageone}
                        alt={webinar.title}
                        className="w-full h-full "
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
                            <ul className="mt-6 space-y-5">
                                {webinar.about.points.map((point, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center text-white font-light text-base leading-snug"
                                    >
                                        <img
                                            src="/webinars/check-removebg-preview.png"
                                            className="w-10 h-10 mr-3"
                                            alt="check"
                                        />
                                        <span className="text-[14px]">{point}</span>
                                    </li>
                                ))}
                            </ul>

                        </div>
                    </div>
                </section>
            </div>
            {/* <div className="webinarvideo mt-15 mb-15 text-center">
                <h2 className="text-black text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.text}
                </h2>
                <h2 className="text-[#133D65] pb-6 text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.textone}
                </h2>
                <img
                    src={webinar.webinarVideo.imgageone}
                    className="w-[681px] h-[481px] mx-auto"
                    alt={webinar.webinarVideo.alt}
                />
            </div> */}
            <div className="webinarvideo mt-15 mb-15 text-center">
                <h2 className="text-black text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.text}
                </h2>
                <h2 className="text-[#133D65] pb-6 text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.textone}
                </h2>
                {webinar.webinarVideo.imgageone ? (
                    <img
                        src={webinar.webinarVideo.imgageone}
                        className="w-[681px] h-[481px] mx-auto cursor-pointer"
                        alt={webinar.webinarVideo.alt}
                        onClick={() => setIsOpen(true)}
                    />
                ) : webinar.webinarVideo.image ? (
                    <img
                        src={webinar.webinarVideo.image}
                        className="w-[681px] h-[481px] mx-auto cursor-pointer"
                        alt={webinar.webinarVideo.alt}
                    />
                ) : null}


                {/* Popup Form */}
                {isOpen && (
                    <div className="h-full w-full fixed top-0 left-0 bg-[#00000080] z-50 flex justify-center items-center">
                        <div className="h-[615px] relative w-[560px] bg-white shadow-lg rounded-lg p-8 flex flex-col items-center">
                            <i
                                onClick={() => setIsOpen(false)}
                                className="ri-close-line absolute top-0 right-0 bg-black text-md text-white h-[25px] m-2 cursor-pointer w-[25px] flex justify-center items-center rounded-full"
                            ></i>


                            <form className="w-full px-6 space-y-6 mt-4" onSubmit={handleSubmit}>
                                {/* Heading */}
                                <p className="text-center text-[#BD302B] max-w-[400px] mx-auto text-[20px] md:text-[32px] font-light">
                                    To watch the video, please submit the form below:
                                </p>

                                {/* Name */}
                                <div className="gap-3">
                                    <label className="block text-left text-black font-medium mb-1">
                                        Name <span className="text-red-600">*</span>
                                    </label>
                                    <div className="flex space-x-2">
                                        <input
                                            type="text"
                                            name="firstName"
                                            placeholder=""
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="w-1/2 border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                        />
                                        <input
                                            type="text"
                                            name="lastName"
                                            placeholder=""
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className="w-1/2 border px-3 py-2 border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5]"
                                        />
                                    </div>
                                    <div className="flex justify-between space-x-2 text-sm text-gray-500 mt-1">
                                        <span>First</span>
                                        <span>Last</span>
                                    </div>
                                </div>

                                {/* Work Email */}
                                <div className="text-left">
                                    <label className="block text-black font-medium mb-1">
                                        Work Email <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder=""
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                    />
                                </div>

                                {/* Company Name */}
                                <div className="text-left">
                                    <label className="block text-black font-medium mb-1">
                                        Company Name <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        placeholder=""
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                    />
                                </div>

                                {/* Telephone */}
                                <div className="text-left">
                                    <label className="block text-black font-medium mb-1">
                                        Telephone <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="telephone"
                                        placeholder=""
                                        value={formData.telephone}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="text-center">
                                    <button
                                        type="submit"
                                        className="bg-[#BD302B] text-white px-8 py-2 rounded hover:bg-red-700 transition duration-300"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>


                            <ToastContainer position="top-right" autoClose={2000} />
                        </div>
                    </div>
                )}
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
                                        <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal hover:text-[#E6BD2D]">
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
