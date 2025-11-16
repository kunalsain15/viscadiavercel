"use client";
import React from "react";

const SectionThree = () => {
  const awards = [
    {
      img: "./aboutAssets/Inc-Power-Partner-2025.png",
      text: "Viscadia is honored to receive the Inc. Business Media Power Partner Award for promoting confidence and growth in the life sciences industry",
    },
    {
      img: "./homeAssets/Group-849.webp",
      text: "Viscadia, a global management consulting firm specializing in value-driven forecasting for the life sciences industry, earned the 2022 & 2023 Inc. Best in Business Award",
    },
    {
      img: "./homeAssets/GPTW-All-Badges-681x385.png",
      text: "Viscadia is a Great Place to Work-Certified organization. GPTW® Certification is considered the gold standard in identifying and recognizing great workplace cultures",
    },
    {
      img: "./aboutAssets/vault-award-.png",
      text: "Viscadia, a premier global management consulting firm renowned for empowering life sciences companies with clarity and confidence through forecasting, proudly announces its recognition as a Vault Top Consulting Firm in the Asia Pacific Region for the year 2024.",
    },
  ];

  return (
    <div className="sm:py-16 py-8">
      <div className="max-w-7xl mx-auto sm:px-6 px-4">
        <h2 className="text-center text-2xl md:text-[34px] font-light sm:mb-12 mb-6">
          Awards and Accolades
        </h2>

        {/* Text under */}
        <div className="grid grid-cols-1  md:grid-cols-4 gap-8 text-center">
          {awards.map((award, index) => (
            <div
              key={index}
              className="flex flex-col justify-start items-center"
            >
              <img
                className="sm:h-[180px] h-[220px]"
                src={award.img}
                alt={award.img}
              />
              <p className="text-[14px] sm:mt-4 mt-4 leading-6 text-[#4E4E4E] font-normal ">
                {award.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionThree;
