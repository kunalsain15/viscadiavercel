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
    <div className="bg-[#EEEEEE]  py-16">
      <div className="md:max-w-[73%] 2xl:max-w-[1200px] mx-auto px-6">
        <h2 className="text-center text-2xl md:text-4xl font-light mb-12">
          Leadership & Accolades
        </h2>

        {/* Text under */}
        <div className="sm:flex  flex-wrap max-w-[1450px] justify-center mx-auto items-start gap-5 text-center">
          {awards?.map((award, i) => (
            <div
              key={i}
              className="flex flex-col  mt-5 items-start justify-start sm:w-[30%] h-[305px] text-center"
            >
              <img src={award.img} alt="" className="w-full h-full" />
              <p
                key={i}
                className="text-[16px] leading-6 text-black font-light mt-9"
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
