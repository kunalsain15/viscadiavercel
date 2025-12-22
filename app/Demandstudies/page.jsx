"use client";

import React from "react";
import { useState } from "react";
import Navbar from "../CommonComponent/Navbar";
import Footer from "../CommonComponent/Footer";

const page = () => {

    const [activeTab, setActiveTab] = React.useState('market-research');

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const tabs = [
        { id: 'market-research', label: 'Market Research', href: '/market-research/' },
        { id: 'demand-studies', label: 'Demand Studies', href: '/demand-studies/' },
        { id: 'models-platforms', label: 'Models and Platforms', href: '/models-and-platforms/' },
        { id: 'cycle-support', label: 'Cycle Support', href: '/cycle-support/' }
    ];

    const features = [
        {
            title: 'Conjoint/Choice Models',
            description: 'PStandardized approaches for quick-turnaround studies, supporting Business Development & Licensing (BD&L).'
        },
        {
            title: 'Calibration & Share Adjustments',
            description: 'Practical, transparent, and validated share adjustments by forecasting specialists.'
        },
        {
            title: 'Secondary Analytics',
            description: 'Utilizing secondary data to enhance the accuracy of demand study estimates.'
        },
        {
            title: 'Risk Analysis',
            description: 'Both qualitative and quantitative approaches to incorporate and communicate risk in demand estimates.'
        },
        {
            title: 'Multi-Stakeholder Integration',
            description: 'Incorporating attitudes and behaviors of payers, HCPs, patients and other stakeholders.'
        },
        {
            title: 'Rapid Response Capabilities',
            description: 'Standardized approaches for quick-turnaround studies, supporting Business Development & Licensing (BD&L).'
        }
    ];

    const whyViscadiaCards = [
        {
            number: '65+',
            title: 'Therapy Areas',
            description: 'Extensive experience across therapy areas including cardiology, oncology, immunology, pain, rare diseases, respiratory conditions, women’s health, and more'
        },
        {
            number: '40+',
            title: 'Countries',
            description: 'Partnerships and experience fielding demand studies across all key developed and developing geographies, including North America, Europe, Japan, China, and Latin America'
        },
        {
            number: '14',
            title: 'of the Top 20 Biopharma Companies',
            description: 'Clients for demand research in the past 5 years'
        }
    ];

    return (
        <div>
            <Navbar />
            <div className="font-arial">
                <section className="relative min-h-[200px] bg-gray-100 flex items-center justify-center">
                    <div className="absolute inset-0 bg-opacity-50 z-0">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2024/02/vis_hero_interior_EXPERTISE.gif"
                            alt="Viscadia Hero Interior"
                            className="w-full h-auto"
                        />
                    </div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
                        <div className="flex flex-col justify-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Expertise</h2>
                            <h2 className="text-2xl md:text-3xl font-bold text-white">Deep pharmaceutical industry experience</h2>
                        </div>
                        <div></div>
                    </div>
                </section>
            </div>
            <div>
                <div className="py-2.5 px-0 flex justify-center items-center mt-33">
                    <div className="max-w-[1440px] w-full flex flex-row flex-wrap justify-center items-center gap-4 md:gap-[30px] px-5 md:px-0">
                        {tabs.map((tab) => (
                            <a
                                key={tab.id}
                                href={tab.href}
                                className={`text-[14px] md:text-[14px] font-semibold text-center transition-colors duration-300 ${activeTab === tab.id
                                    ? "text-[#163D66] underline"
                                    : "text-[#0D2C4F] hover:underline"
                                    }`}
                                onClick={() => handleTabClick(tab.id)}
                            >
                                {tab.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="bg-[#F0F6FB] py-24 md:pt-[100px] md:pb-[100px] px-4 md:px-[100px]">
                    <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-stretch gap-2.5">
                        <div className="flex-1 flex justify-center items-start md:max-w-[570px]">
                            <div>
                                <p className="text-[#163D66] text-[36px] md:text-[36px] font-semibold leading-[44px] text-center md:text-left">
                                    Research That Asks the Right Questions, Drives the Best Forecasts
                                </p>
                                <p className="text-[#163D66] font-['Open_Sans'] text-[20px] md:text-[20px] mt-4 text-center md:text-left max-w-[550px]">
                                    Predicting demand for pipeline assets and in-market brands is a core focus at Viscadia. As forecasting specialists you can be sure our demand studies are designed with the forecast in mind. Viscadia combines decades of experience designing and building custom forecast models with market-leading demand study methodologies to accurately predict future performance. Our demand research asks the right questions to frame the business case and drive the forecast, empowering you with clarity and confidence in forecasting to support your critical strategic decisions.
                                </p>
                            </div>
                        </div>
                        <div className="flex-1 flex justify-center pt-2.5 md:pt-0">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2025/03/Section-2-Vector-350x350.png"
                                alt="Market Research"
                                className="w-full max-w-[681px] h-auto"
                                srcSet="https://viscadia.com/wp-content/uploads/2025/03/Section-2-Vector-350x350.png 681w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-768x409.png 768w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-1536x818.png 1536w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1.png 1588w"
                                sizes="(max-width: 681px) 100vw, 681px"
                                fetchPriority="high"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div>
                {/* Market Research Experience Section */}
                <div className="bg-white pt-[59px] px-[100px] max-md:pt-5 max-md:px-5">
                    <div className="max-w-[1440px] mx-auto">
                        <p className="text-[#163D66] text-[24px] font-normal leading-[44px] text-center max-md:text-[14px]">
                            With a deep understanding of 65+ therapy areas and extensive experience across 40+ global markets, we provide custom solutions that navigate regional complexities and optimize demand research for success.
                        </p>
                    </div>
                </div>

                {/* Features Section */}
                <div className="bg-white pb-[100px] max-md:pb-5">
                    <div className="max-w-[1440px] mx-auto flex flex-col gap-10 max-md:gap-5">
                        <div className="flex flex-row flex-wrap items-stretch gap-[10px] px-[59px] max-md:px-0">
                            {features.slice(0, 3).map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex-1 min-w-[280px] border-2 border-[#E0E6ED] rounded-[11px] shadow-[0_7px_14px_0_#D3DAE2] mt-9 mb-9 p-8 max-md:m-5"
                                >
                                    <h3 className="text-[#BD302B] text-[24px] font-light text-center mb-2.5 max-md:text-[24px]" style={{lineHeight:"25px"}}>
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#63666A] text-[16px] text-start max-md:text-[14px]">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-row flex-wrap items-stretch gap-[10px] px-[59px] max-md:px-0">
                            {features.slice(3, 6).map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex-1 min-w-[280px] border-2 border-[#E0E6ED] rounded-[11px] shadow-[0_7px_14px_0_#D3DAE2] mt-9 mb-9 p-8 max-md:m-5"
                                >
                                    <h3 className="text-[#BD302B] text-[24px] font-light text-center mb-2.5 max-md:text-[24px]" style={{lineHeight:"25px"}}>
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#63666A] text-[16px] text-start max-md:text-[14px]">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-row flex-wrap items-stretch gap-[10px] px-[59px] max-md:px-0">
                            {features.slice(6).map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex-1 min-w-[280px] border-2 border-[#E0E6ED] rounded-[11px] shadow-[0_7px_14px_0_#D3DAE2] mt-9 mb-9 p-8 max-md:m-5"
                                >
                                    <h3 className="text-[#BD302B] text-[24px] font-light text-center mb-2.5 max-md:text-[24px]" style={{lineHeight:"25px"}}>
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#63666A] text-[16px] text-start max-md:text-[14px]">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Why Viscadia Section */}
            <div className="bg-white pt-0 pb-[50px] px-0 max-md:pt-5 max-md:pb-5 max-md:px-5">
                <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-4">
                    <h2 className="text-[#163D66] text-[36px] font-semibold leading-[44px] text-center max-md:text-[22px] max-md:text-left">
                        Why Viscadia?
                    </h2>
                    <div className="flex flex-row flex-wrap items-stretch gap-[10px] max-md:gap-5">
                        {whyViscadiaCards.map((card, index) => (
                            <div
                                key={index}
                                className="flex-1 min-w-[280px] mt-9 mb-2.5 max-md:m-5 pt-[10px] pb-[10px] pl-[10px] pr-[10px]"
                            >
                                <h3 className="text-[#0D2C4F] text-[60px] font-bold text-left max-md:text-[60px] mb-2.5" style={{ WebkitTextStroke: '1px #000' }}>
                                    {card.number}
                                </h3>
                                <h2 className="text-[#163D66] text-[20px] font-bold text-left max-md:text-[20px] mb-2.5" style={{ WebkitTextStroke: '1px #000' }}>
                                    {card.title}
                                </h2>
                                <div className="w-[55px] h-[1px] bg-[#000000] my-0.5"></div>
                                <p className="text-[#163D66] text-[16px] font-normal text-left max-md:text-[14px] pt-2.5">
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>
                    <a
                        href="/contact-us/"
                        className="bg-[#F4D35E] text-[#163D66] text-[16px] font-bold py-2 px-4 rounded-none text-center max-md:text-left mt-4"
                    >
                        Get in Touch
                    </a>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default page;