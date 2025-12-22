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
              Krittika Tokas
            </span>
            <span className="text-lg font-normal font-['Open_Sans'] text-[#163D66]">
              Associate Principal
            </span>
            <p className="text-base font-normal font-['Open_Sans'] text-black">
              Krittika serves as the Associate Principal in our India office. She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.
            </p>
            <a href="https://www.linkedin.com/in/krittika-tokas/" className="w-12 h-12">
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
            <img
              src="https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot.png"
              alt="Krittika Tokas Headshot"
              className="w-full max-w-[796px] h-auto"
              fetchPriority="high"
              srcSet="https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot.png 796w, https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot-644x385.png 644w, https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot-642x384.png 642w, https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot-768x459.png 768w, https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot-398x238.png 398w"
              sizes="(max-width: 796px) 100vw, 796px"
            />
          </div>
        </div>
      </div>

      {/* Experience Section */}
      <div className="max-w-7xl mx-auto px-4 py-5 transition-all duration-300">
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-bold font-['Open_Sans'] text-[#163D66]">
            Experience
          </h2>
          <p className="text-base font-normal font-['Open_Sans'] text-black">
            Krittika has been responsible for delivering forecasts and impactful insights across multiple therapeutic areas for a global portfolio. She has led and mentored teams specializing in forecasting tool design and build, including online platform deployment. In addition, her work in vaccine forecasting and modelling make her a value asset to the Viscadia team.
          </p>
          <h2 className="text-3xl font-bold font-['Open_Sans'] text-[#163D66]">
            Prior to Viscadia:
          </h2>
          <span className="text-base font-normal font-['Open_Sans'] text-black">
            ZS Associates
          </span>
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
              Pipeline Portfolio Management
            </span>
            <span className="text-base font-normal font-['Open_Sans'] text-black">
              Opportunity Assessment
            </span>
            <span className="text-base font-normal font-['Open_Sans'] text-black">
              BD Analysis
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
              Vaccines
            </span>
            <span className="text-base font-normal font-['Open_Sans'] text-black">
              Epidemiology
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
              BE in Electronics and Communication
            </span>
            <p className="text-base font-normal italic font-['Open_Sans'] text-black">
              Netaji Subhas Institute of Technology, Delhi
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Page;