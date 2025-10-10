"use client";
import React from "react";

const SectionSix = () => {
  const awards = [
    {
      img: "./homeAssets/Inc-PP-1-681x385.png",
      text: "For our endeavors to promote confidence and growth in the life sciences industry, Viscadia was honored with the Inc. Business Media Power Partner Award",
    },
    {
      img: "./homeAssets/Group-849.webp",
      text: "In both 2022 and 2023, Viscadia earned Inc.'s Best in Business Award for our innovative, value-driven life sciences industry forecasting",
    },
    {
      img: "./homeAssets/GPTW-All-Badges-681x385.png",
      text: "Viscadia is a Great Place to Work-Certified organization. GPTW® Certification is considered the gold standard in identifying and recognizing great workplace cultures",
    },
  ];

  return (
    <div className="bg-[#EEEEEE] py-16">
      <div className="md:max-w-[70%] max-w-[1000px] mx-auto px-6">
        <h2 className="text-center text-2xl md:text-4xl font-light mb-12">
          Leadership & Accolades
        </h2>

        {/* Text under */}
        <div className="flex flex-wrap max-w-[1440px] justify-center mx-auto items-start gap-8 text-center">
          {awards?.map((award, i) => (
            <div
              key={i}
              className="flex flex-col items-start justify-start w-[250px] h-[300px] text-center"
            >
              <img src={award.img} alt="" className="w-full h-[60%]" />
              <p
                key={i}
                className="text-[15px] leading-6 text-gray-700 font-light mt-3"
              >
                {award.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionSix;
