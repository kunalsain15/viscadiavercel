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
            title: 'Market Research',
            description: 'We assess market demand for products or services, helping businesses understand customer preferences and anticipate market needs.'
        },
        {
            title: 'Qualitative and Quantitative',
            description: 'We conduct comprehensive evaluations of the therapeutic and commercial landscape to identify key trends, competitors, and market dynamics, providing valuable analysis for strategic decision-making.'
        },
        {
            title: 'Global Reach',
            description: 'Our analysis focuses on identifying potential business opportunities, evaluating their feasibility, and recommending actionable strategies to capitalize on them.'
        },
        {
            title: 'Therapeutic Expertise',
            description: 'Our conjoint studies analyze customer preferences and trade-offs to determine the most appealing product attributes and pricing strategies.'
        },
        {
            title: 'Actionable Insights',
            description: 'We delve into payer perspectives and requirements, supporting pharmaceutical and healthcare organizations in navigating the complexities of pricing and reimbursement.'
        },
        {
            title: 'Customized Solutions',
            description: 'Our research examines the buying process from the customer’s perspective, providing valuable understanding of consumer behavior and purchase decision-making.'
        },
        {
            title: 'Stakeholder Engagement',
            description: 'Strategic and tactical segmentation solutions for maximizing product and portfolio opportunities by identifying and prioritizing customer groups.'
        },
        {
            title: 'Integrated Approach',
            description: 'We believe in the enduring value of analogue technologies and their relevance in today’s fast-paced digital era. Our dedicated team of specialists conducts meticulous research, experimenting with cutting-edge methodologies to develop groundbreaking solutions for the life sciences industries.'
        },
           {
            title: 'Real-World Evidence Analyses',
            description: 'Our RWE analyses utilize real-world data to assess the safety, effectiveness, and value of healthcare interventions, offering clear, evidence-based insights for decision-making in the medical field.'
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
                                    Research that Asks the Optimal Questions
                                </p>
                                <p className="text-[#163D66] font-['Open_Sans'] text-[20px] md:text-[20px] mt-4 text-center md:text-left max-w-[550px]">
                                    Too often, forecasting-related market research is undertaken as a stand-alone endeavor without full consideration of forecast needs. Results from the conventional approach are predictable – misalignment between market research and forecasting contributes to inaccuracies and limits results. As forecasting specialists our market research solutions are <em>designed with the end in mind</em> – we ask the right questions to frame the business case and use those findings to drive the design of the forecast model.
                                </p>
                            </div>
                        </div>
                        <div className="flex-1 flex justify-center pt-2.5 md:pt-0">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-681x363.png"
                                alt="Market Research"
                                className="w-full max-w-[681px] h-auto"
                                srcSet="https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-681x363.png 681w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-768x409.png 768w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1-1536x818.png 1536w, https://viscadia.com/wp-content/uploads/2024/07/MarketResearch0724-1.png 1588w"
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
                            Viscadia has decades of experience conducting qualitative and quantitative market research across key global geographies (North America, Europe, Japan, China, Latin America) in over 65 therapeutic areas. With Viscadia, you can be sure market research will empower you with the insights to provide clarity and inspire confidence in your forecast.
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
            {/* Empowering Section */}
            <div className="bg-white pt-0 pb-[100px] px-[59px] max-md:pt-5 max-md:pb-5 max-md:px-5">
                <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-4">
                    <h2 className="text-[#163D66] text-[36px] font-semibold leading-[44px] text-center max-md:text-[22px] max-md:text-left">
                        Empowering You with Confidence
                    </h2>
                    <p className="text-[#163D66] font-['Open_Sans'] text-[20px] text-center max-md:text-[14px] max-md:text-left">
                        Through our integrated approach, we seamlessly combine our specialized forecasting capabilities with extensive market research experience to provide comprehensive end-to-end solutions. This powerful combination allows us to identify the key insights that drive your forecast.
                    </p>
                    <a
                        href="/contact-us/"
                        className="bg-[#F4D35E] text-[#163D66] text-[16px] font-bold py-2 px-4 rounded-none text-center max-md:text-left"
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