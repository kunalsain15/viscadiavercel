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
                            Rajat Parmar
                        </span>
                        <span className="text-lg font-normal font-['Open_Sans'] text-[#163D66]">
                            Associate Principal
                        </span>
                        <p className="text-base font-normal font-['Open_Sans'] text-black">
                            Rajat Parmar is an Associate Principal at Viscadia, spearheading the establishment and growth of Viscadia Europe in Luzern, Switzerland. With over eight years of experience in life sciences consulting, he specializes in forecasting for pharmaceutical and biotech companies across the US, Europe, and Japan. His expertise spans pre-launch and post-launch strategies, focusing on forecasting, market research, and financial planning & analytics. In addition to driving growth, he is committed to fostering a strong team culture at Viscadia.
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
                        <img fetchpriority="high" decoding="async" width="398" height="238" src="https://viscadia.com/wp-content/uploads/2025/02/Rajat_DP.png" class="attachment-full size-full wp-image-27597" alt="" />
                    </div>
                </div>
            </div>
            2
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
                            Rajat has led forecasting initiatives for billion-dollar portfolios, supporting pre-launch and post-launch strategies across the US, Europe, and Japan. He has extensive experience delivering forecasting solutions across diverse therapeutic areas and geographies, providing end-to-end support—from deriving insights through market research to building confident, data-driven forecasts.
                        </p>
                        <p className="text-[#474748] font-sans text-base">
                            As the leader of Viscadia Europe in Luzern, Switzerland, Rajat is driving the firm’s growth and expansion in the region. He oversees foundational setup, business and team development, and operational strategy to establish Viscadia’s strong presence in Europe.
                        </p>
                    </div>

                    {/* Leadership Roles Grid */}
                    <div className="flex flex-col md:flex-row gap-10 md:gap-20">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-4">
                            <span className="text-[#133D66] font-sans text-base font-semibold">
                                Prior to Viscadia, Rajat worked at:
                            </span>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                ZS Associates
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
                            Global Oncology Forecasting
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Financial Planning & Modeling
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Market Research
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
                            Oncology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Rare Disease
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Cardiovascular Disease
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
                            BS in Mechanical Engineering
                            Thapar University
                        </span>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Page;