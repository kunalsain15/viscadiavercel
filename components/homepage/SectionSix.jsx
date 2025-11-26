"use client";
import React from "react";

const SectionSix = () => {
  return (
    <div className="bg-[#EEEEEE] sm:mt-0 mt-9 py-10 sm:py-10">
      <div className="md:max-w-[74%] 2xl:max-w-[1360px] mx-auto px-6">
        <h2 className="text-center text-2xl md:text-[38px] font-light lg:mb-6 mb-6 sm:mb-0">
          Leadership & Accolades
        </h2>

        {/* Text under */}
        <div className="sm:flex flex-wrap sm:mt-12 mb-5 max-w-[1450px] justify-center mx-auto items-start gap-5 sm:gap-5 2xl:gap-3  text-center">
          {/* 1st box */}
          <div className="flex flex-col items-center justify-between sm:w-[30%] h-full text-center">
            <div className="flex justify-center h-[210px] items-center">
              <img
                src="./homeAssets/Inc-PP-1-681x385.png"
                alt=""
                className="w-full h-[170px] 2xl:h-[200px] object-contain"
              />
            </div>
            <p className="text-[16px] 2xl:mt-6 sm:mb-0 mb-5 leading-6 text-black font-light mt-6 sm:mt-0 min-h-[100px]">
              For our endeavors to promote confidence and growth in the life
              sciences industry, Viscadia was honored with the Inc. Business
              Media Power Partner Award
            </p>
          </div>

          {/* 2nd box */}
          <div className="flex flex-col items-center justify-between sm:w-[30%] h-full text-center">
            <div className="flex justify-center h-[210px] items-center">
              <img
                src="./homeAssets/Group-849.webp"
                alt=""
                className="w-full h-[170px] 2xl:h-[200px] object-contain"
              />
            </div>
            <p className="text-[16px] 2xl:mt-6 leading-6  text-black font-light sm:mt-0 mt-6 min-h-[100px]">
              In both 2022 and 2023, Viscadia earned Inc.'s Best in Business
              Award for our innovative, value-driven life sciences industry
              forecasting
            </p>
          </div>

          {/* 3rd box */}
          <div className="flex flex-col items-center justify-between sm:w-[30%] h-full text-center">
            <div className="flex justify-center h-[210px] items-center">
              <img
                src="./homeAssets/GPTW-All-Badges-681x385.png"
                alt=""
                className="w-full h-[170px] 2xl:h-[200px] object-contain"
              />
            </div>
            <p className="text-[16px] 2xl:mt-6 leading-6  text-black font-light sm:mt-0 mt-6 min-h-[100px]">
              Viscadia is a Great Place to Work-Certified organization. GPTW®
              Certification is considered the gold standard in identifying and
              recognizing great workplace cultures
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionSix;
