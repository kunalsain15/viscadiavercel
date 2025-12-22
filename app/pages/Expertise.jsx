"use client";

import React, { useState } from 'react'


const expertise = () => {

    return (
        <div className="font-arial">
            {/* Top Section */}
            <section className="relative min-h-[200px] bg-gray-100 flex items-center justify-center">
                <div className="absolute inset-0 bg-opacity-50 z-0">
                    <img src="https://viscadia.com/wp-content/uploads/2024/02/vis_hero_interior_EXPERTISE.gif" alt="Viscadia Hero Interior" class="w-full h-auto" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
                    <div className="flex flex-col justify-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Expertise</h2>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">Deep pharmaceutical industry experience</h2>
                    </div>
                    <div></div> {/* Empty column for layout */}
                </div>
            </section>


            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-50 mb-20 container flex justify-center">
                <div class="grid grid-cols-2 gap-4 w-[90%]">
                    <div class="text-white p-0 text-center">
                        <h2 className="text-2xl md:text-[30px] font-light text-[#BD302B] mb-4 text-start" style={{lineHeight:"30px"}}>
                            We help reduce the analytical burden and anxiety of developing, presenting and explaining forecasts to cross-disciplinary groups of key stakeholders.
                        </h2>
                    </div>
                    <div class="text-white p-0 text-center">
                        <p className="text-base font-light md:text-md text-start text-[#63666A]">
                            We work collaboratively with your teams to identify and incorporate the most important drivers in your forecast. Once your custom model is designed and built, we provide ongoing technical, analytical, and strategic support. Each custom forecast platform is designed with scalable commercial and financial outputs to ensure seamless integration into internal planning and processes.
                        </p>

                    </div>
                </div>
            </div>


            {/* Intro Text Section */}
            {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
                <div className="flex flex-col">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#e63946] mb-4 text-center">
                        We help reduce the analytical burden and anxiety of developing, presenting and explaining forecasts to cross-disciplinary groups of key stakeholders.
                    </h2>
                    <p className="text-gray-700 text-base md:text-lg text-center">
                        We work collaboratively with your teams to identify and incorporate the most important drivers in your forecast. Once your custom model is designed and built, we provide ongoing technical, analytical, and strategic support. Each custom forecast platform is designed with scalable commercial and financial outputs to ensure seamless integration into internal planning and processes.
                    </p>
                </div>
            </div> */}

            {/* Forecasting Solutions, Therapeutic Areas, Who We Serve */}
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gray-50 flex justify-center">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-[90%]">

                    <div className="flex flex-col items-center p-6">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Forecasting-1.png"
                            alt="Forecasting Solutions"
                            className="w-16 h-16 mb-4 max-w-full"
                        />
                        <span className="text-[24px] text-black font-light mb-2">Forecasting Solutions</span>
                        <span className="text-[16px] text-black text-center font-light mb-4">
                            Accurate forecasting for critical business needs
                        </span>
                        <a
                            href="/expertise/forecasting-solutions/"
                            className="text-[14px] mt-5 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
                        >
                            LEARN MORE
                        </a>
                    </div>

                    {/* Therapeutic Areas */}
                    <div className="flex flex-col items-center p-6">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Therapuetic-2.png"
                            alt="Therapeutic Areas"
                            className="w-16 h-16 mb-4 max-w-full"
                        />
                        <span className="text-[24px] text-black font-light mb-2">Therapeutic Areas</span>
                        <span className="text-[16px] text-black text-center font-light mb-4">
                            Expertise in a wide variety of complex conditions
                        </span>
                        <a
                            href="/expertise/therapeutic-areas/"
                            className="text-[14px] mt-5 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
                        >
                            LEARN MORE
                        </a>
                    </div>

                    {/* Who We Serve */}
                    <div className="flex flex-col items-center p-6">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Who-we-serve-1.png"
                            alt="Who We Serve"
                            className="w-16 h-16 mb-4 max-w-full"
                        />
                        <span className="text-[24px] text-black font-light mb-2">Who We Serve</span>
                        <span className="text-[16px] text-black text-center font-light mb-4">
                            Our partners' success always comes first
                        </span>
                        <a
                            href="/expertise/who-we-serve/"
                            className="text-[14px] mt-10 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
                        >
                            LEARN MORE
                        </a>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white text-center mt-15 mb-15">
                <h2 className="text-2xl md:text-[34px] font-light text-black mb-4" style={{lineHeight:"35px"}}>
                    Ensure your forecasts are comprehensive, dynamic, and clear.<br />
                    Driving decisions one forecast at a time™.
                </h2>
                <a
                    href="/contact-us/"
                    className="text-[14px] mt-10 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
                >
                    CONTACT US
                </a>
            </div>
        </div>
    );
}

export default expertise;
