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
                            Satish K. Kauta
                        </span>
                        <span className="text-lg font-normal font-['Open_Sans'] text-[#163D66]">
                            Founder & CEO
                        </span>
                        <p className="text-base font-normal font-['Open_Sans'] text-black">
                            Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and AbbVie, Satish also has deep experience in market research, new product planning, and business development. As a career-long forecaster, Satish was inspired to build a company with a focused mission to empower the life sciences industry with clarity and confidence through forecasting.
                        </p>
                        <a href="https://www.linkedin.com/in/satishkauta" className="w-12 h-12">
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
                        <img fetchpriority="high" decoding="async" width="796" height="476" src="https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide.webp" class="attachment-full size-full wp-image-23010" alt="" srcset="https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide.webp 796w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-644x385.webp 644w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-642x384.webp 642w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-768x459.webp 768w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-398x238.webp 398w" sizes="(max-width: 796px) 100vw, 796px" />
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
                            Satish has provided ongoing forecasting support for multibillion-dollar portfolios and also has extensive experience delivering strategic and analytical support for product launches in a wide variety of therapeutic areas.
                        </p>
                        <p className="text-[#474748] font-sans text-base">
                            Satish’s commitment to delivering clear, focused forecasts is the driving force behind Viscadia. He believes that the only way to achieve continuous growth is to design detailed, flexible plans built on a solid foundation of data.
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
                            <span className="text-[#133D66] font-sans text-base font-semibold">
                                AbbVie
                            </span>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Ther-Rx Corporation
                            </h2>
                        </div>
                        {/* Column 2 */}
                        <div className="flex flex-col gap-4">
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Pfizer
                            </h2>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Organon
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
                            Business Development & Licensing
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Forecasting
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
                            Cardiology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Oncology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Women’s Health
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
                            MBA, Olin Business School
                            Washington University in St. Louis
                        </span>
                        <p className="text-base font-normal italic font-['Open_Sans'] text-black">
                            BA in Economics
                            Ramapo College of New Jersey
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Page;