"use client";

import React, { useState } from "react";
import Navbar from "../CommonComponent/Navbar";
import Footer from "../CommonComponent/Footer";


const Page = () => {
    return (
        <>
            <div className="font-arial">
                <Navbar />
                <div className="container-wrap flex justify-center items-center min-h-screen bg-white">
                    <div className="container max-w-[1140px] mx-auto px-4 lg:max-w-[1024px] md:max-w-[767px]">
                        <div className="flex flex-col items-center text-center">
                            <h1 className="text-[#BD302B] font-['Roboto'] font-light text-6xl md:text-5xl sm:text-4xl mb-4">
                                404
                            </h1>
                            <h2 className="text-black font-['Roboto'] font-light text-3xl md:text-2xl sm:text-xl mb-6">
                                Page Not Found
                            </h2>
                            <a
                                href="https://viscadia.com"
                                className="flex items-center bg-[#BD302B] hover:bg-[#8B0E0A] text-white font-['Roboto'] font-normal text-lg md:text-base px-8 py-3 rounded-none transition-colors duration-300"
                            >
                                <span>Back Home</span>
                                <i className="ml-2">
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                </i>
                            </a>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </>
    )
}

export default Page;
