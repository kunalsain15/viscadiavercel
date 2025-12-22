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
                            Doug Willson
                        </span>
                        <span className="text-lg font-normal font-['Open_Sans'] text-[#163D66]">
                            Principal
                        </span>
                        <p className="text-base font-normal font-['Open_Sans'] text-black">
                            Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.
                        </p>
                        <a href="https://www.linkedin.com/in/douglas-willson-bb04a616/" className="w-12 h-12">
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
                        <img fetchpriority="high" decoding="async" width="398" height="238" src="https://viscadia.com/wp-content/uploads/2024/05/Viscadia_Doug-Willson_wide.png" class="attachment-full size-full wp-image-27597" alt="" />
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
                            Doug specializes in early-stage commercial assessments, pre-launch and in-line forecasts, and market sizing studies for pharmaceuticals, biotechnology, medical devices, and diagnostics. Doug also possesses a strong background in business strategy and promotional analytics.
                        </p>
                    </div>

                    {/* Previous Leadership Roles Heading */}
                    <div className="mb-10">
                        <h2 className="text-[#133D66] font-sans text-base">
                            Prior to Viscadia, Doug held a variety of leadership roles at:
                        </h2>
                    </div>

                    {/* Leadership Roles Grid */}
                    <div className="flex flex-col md:flex-row gap-10 md:gap-20">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-4">
                            <span className="text-[#133D66] font-sans text-base font-semibold">
                                Ipsos Healthcare
                            </span>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                ZS Associates
                            </h2>
                        </div>
                        {/* Column 2 */}
                        <div className="flex flex-col gap-4">
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Bell Falla
                            </h2>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Cello Health Advantage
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
                            Demand Studies
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Conjoint and Choice Modeling
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Sales and Marketing Analytics
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Product Development and New Product Planning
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
                            Autoimmune
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Cardiovascular/Diabetes
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Oncology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Rare Diseases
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
                            Ph.D. in Economics (Econometrics, Finance)
                            University of Pennsylvania
                        </span>
                        <p className="text-base font-normal italic font-['Open_Sans'] text-black">
                            M.A. in Economics
                            University of Toronto
                        </p>
                        <p className="text-base font-normal italic font-['Open_Sans'] text-black">
                            B.Comm. in Finance
                            University of Toronto
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Page;