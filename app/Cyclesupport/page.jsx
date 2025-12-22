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
            title: 'Monthly/ Quarterly/ Annual Forecasting',
            description: 'Our skilled specialists provide accurate forecasting with storyboard-ing and supporting reports, enabling optimized resource allocation and strategic alignment with market demands. Whether short-term insights for monthly planning, medium-term projections for quarterly assessments, or long-term vision for annual strategies, our comprehensive forecasting solutions have you covered at every stage of your business journey.'
        },
        {
            title: 'Landscape Evaluations',
            description: ' Our long-range planning forecasts assist businesses in developing strategic plans and making projections for the future, considering potential market shifts and opportunities.'
        },
        {
            title: 'Opportunity Assessments',
            description: 'We standardize forecasting processes across global markets, ensuring consistency and accuracy in forecast data and methodologies.'
        },
        {
            title: 'Lifecycle Management',
            description: 'We offer continuous forecasting support throughout a product’s lifecycle, optimizing strategies and adapting to changing market dynamics.'
        },
        {
            title: 'Business Development & Licensing',
            description: 'Leveraging our forecasting expertise, we provide comprehensive assistance throughout the Business Development and Licensing cycle. Our services enable thorough evaluations of potential partnerships and acquisitions, empowering clients to make confident decisions and seize strategic opportunities in the market.'
        },
        {
            title: 'Gap Analyses',
            description: 'Our assessments identify gaps between forecasted and actual performance, helping businesses understand discrepancies and take corrective actions.'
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
                                    ? "text-[#000000] text-[14px] font-light"
                                    : "text-[#BD302B] text-[14px] font-light"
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
                                <p className="text-black text-[36px] md:text-[36px] font-light leading-[44px] text-center md:text-left">
                                    Your Trusted Partner Every Step of the Way
                                </p>
                                <p className="text-[#63666A] font-light text-[20px] md:text-[20px] mt-4 text-center md:text-left max-w-[550px]">
                                    As your trusted partner throughout your forecasting journey, Viscadia excels in identifying assets, predicting market shifts, and facilitating swift decision-making in M&A scenarios. With our cross-functional collaboration and support, you can maneuver effortlessly through unforgiving timelines, staying one step ahead of your competition with unwavering confidence.
                                </p>
                            </div>
                        </div>
                        <div className="flex-1 flex justify-center pt-2.5 md:pt-0">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2024/07/CycleSupport0724-681x363.png"
                                alt="Market Research"
                                className="w-full max-w-[681px] h-auto"
                                srcSet="https://viscadia.com/wp-content/uploads/2024/07/CycleSupport0724-681x363.png 681w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-768x409.png 768w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-1536x818.png 1536w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1.png 1588w"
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
                        <p className="text-[#63666A] text-[24px] font-light leading-[32px] text-start max-md:text-[14px]">
                            At Viscadia, our team of specialists goes above and beyond to help you create and fulfill a seamless forecasting process that aligns with your global objectives. We understand the challenges of integrating global forecasts and leading a forecast process across the enterprise, and that’s why our dynamic cycle support is designed to empower you with adaptability as a non-negotiable asset.
                        </p>
                    </div>
                </div>

                {/* Features Section */}
                <div className="bg-white pb-[50px] max-md:pb-5">
                    <div className="max-w-[1440px] mx-auto flex flex-col gap-10 max-md:gap-5">
                        <div className="flex flex-row flex-wrap items-stretch gap-[10px] px-[59px] max-md:px-0">
                            {features.slice(0, 3).map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex-1 min-w-[280px] border-2 border-[#E0E6ED] rounded-[11px] shadow-[0_7px_14px_0_#D3DAE2] mt-9 mb-9 p-8 max-md:m-5"
                                >
                                    <h3 className="text-[#BD302B] text-[24px] font-light text-center mb-2.5 max-md:text-[24px]" style={{ lineHeight: "25px" }}>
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
                                    <h3 className="text-[#BD302B] text-[24px] font-light text-center mb-2.5 max-md:text-[24px]" style={{ lineHeight: "25px" }}>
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
                                    <h3 className="text-[#BD302B] text-[24px] font-light text-center mb-2.5 max-md:text-[24px]" style={{ lineHeight: "25px" }}>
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
            {/* Empowering Section */}
            <div className="bg-white pt-0 pb-[100px] px-[59px] max-md:pt-5 max-md:pb-5 max-md:px-5">
                <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-4">
                    <h2 className="text-black text-[36px] font-light leading-[44px] text-center max-md:text-[36px] max-md:text-left">
                        Empowering You with Confidence
                    </h2>
                    <p className="text-[#63666A] text-[20px] text-center max-md:text-[14px] font-light max-md:text-left">
                        Elevate your strategic planning and resource allocation to new heights in the dynamic world of life sciences, powered by the unparalleled capabilities of Viscadia’s specialized cycle support. With our specialized expertise, you’ll navigate the complexities of the industry with clarity and confidence, transforming challenges into opportunities for growth and success.
                    </p>
                    <a
                        href="/contact-us/"
                        className="text-[14px] mt-10 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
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