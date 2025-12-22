"use client";

import React from "react";
import Navbar from "../CommonComponent/Navbar";
import Footer from "../CommonComponent/Footer";

const Page = () => {
    return (
        <div className="bg-white">
            <Navbar />
            {/* Back Link Section */}
            <div className="max-w-7xl mx-auto px-4 py-2 transition-all duration-300">
                <div className="flex flex-col">
                    <h2 className="text-3xl font-bold font-['Open_Sans'] text-[#163D66]">
                        <a href="/leadership/" className="hover:text-[#E6BD2D] transition-colors duration-300">
                            &lt; Back
                        </a>
                    </h2>
                </div>
            </div>

            {/* Profile Header Section */}
            <div className="max-w-7xl mx-auto px-4 py-5 transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-5">
                    {/* Text Content */}
                    <div className="flex flex-col gap-5 w-full md:w-1/2">
                        <span className="text-2xl font-semibold font-['Open_Sans'] text-[#163D66]">
                            Anindya Roy
                        </span>
                        <span className="text-lg font-normal font-['Open_Sans'] text-[#163D66]">
                            Principal
                        </span>
                        <p className="text-base font-normal font-['Open_Sans'] text-black">
                            Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.
                        </p>
                        <a href="https://www.linkedin.com/in/anindyaaroy" className="w-12 h-12">
                            <img
                                src="https://viscadia.com/wp-content/uploads/elementor/thumbs/linkedin-4-r1hvisg5hhjiip8ivpxyejcr05p0p4ajibid8i8rnk.png"
                                alt="LinkedIn"
                                className="w-full h-full object-contain"
                                loading="lazy"
                            />
                        </a>
                    </div>
                    {/* Headshot Image */}
                    <div className="w-full md:w-1/2">
                        <img fetchpriority="high" decoding="async" width="398" height="238" src="https://viscadia.com/wp-content/uploads/2024/02/anindya.webp" class="attachment-full size-full wp-image-23660" alt="" />
                    </div>
                </div>
            </div>

            <div className="bg-[#ECECEC] py-10 px-6 md:px-20 lg:px-36">
                <div className="max-w-7xl mx-auto">
                    {/* Experience Heading */}
                    <div className="mb-6">
                        <h2 className="text-[#133D66] font-sans text-2xl md:text-3xl font-normal">
                            Experience
                        </h2>
                    </div>

                    {/* Experience Description */}
                    <div className="mb-10">
                        <p className="text-[#474748] font-sans text-base">
                            For over eight years at Viscadia, Anindya has led, designed and implemented forecasting solutions and best practices for clients with multibillion-dollar portfolios, as well as for emerging drug-classes in previously underserved oncologies. Anindya has deep expertise in business strategy, promotional analytics and sales force design.
                        </p>
                    </div>

                    {/* Previous Leadership Roles Heading */}
                    <div className="mb-10">
                        <h2 className="text-[#133D66] font-sans text-base">
                            Prior to founding Viscadia, Satish held a variety of roles at:
                        </h2>
                    </div>

                    {/* Leadership Roles Grid */}
                    <div className="flex flex-col md:flex-row gap-10 md:gap-20">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-4">
                            {/* <span className="text-[#133D66] font-sans text-base font-semibold">
                                AbbVie
                            </span> */}
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                ZS Associates
                            </h2>
                        </div>
                        {/* Column 2 */}
                        <div className="flex flex-col gap-4">
                            {/* <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Pfizer
                            </h2> */}
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Deloitte Consulting
                            </h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* Expertise and Education Section */}
            <div className="max-w-7xl mx-auto px-4 py-5 transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-5">
                    {/* Business Expertise */}
                    <div className="flex flex-col gap-3 w-full md:w-1/3">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Expertise.png"
                            alt="Business Expertise"
                            className="w-12 h-12 object-contain"
                            loading="lazy"
                        />
                        <span className="text-base font-semibold font-['Open_Sans'] text-[#163D66]">
                            BUSINESS EXPERTISE
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Global Asset Forecasting
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Specialty Distribution Networks
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Sales and Marketing Analytics
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Segmentation and Targeting
                        </span>
                    </div>
                    {/* Therapeutic Expertise */}
                    <div className="flex flex-col gap-3 w-full md:w-1/3">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Therapuetic.png"
                            alt="Therapeutic Expertise"
                            className="w-12 h-12 object-contain"
                            loading="lazy"
                        />
                        <span className="text-base font-semibold font-['Open_Sans'] text-[#163D66]">
                            THERAPEUTIC EXPERTISE
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Immunology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Oncology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Rare and Orphan Diseases
                        </span>
                    </div>
                    {/* Education */}
                    <div className="flex flex-col gap-3 w-full md:w-1/3">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Education.png"
                            alt="Education"
                            className="w-12 h-12 object-contain"
                            loading="lazy"
                        />
                        <span className="text-base font-semibold font-['Open_Sans'] text-[#163D66]">
                            EDUCATION
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            MS in Mathematics & Computing
                            Indian Institute of Technology, Kharagpur
                        </span>
                        <p className="text-base font-normal italic font-['Open_Sans'] text-black">
                            BS in Mathematics & Computing
                            Indian Institute of Technology, Kharagpur
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Page;