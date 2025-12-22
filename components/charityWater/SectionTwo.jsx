"use client";
import React from "react";

const CharityWaterSection = () => {
  return (
    <section className="bg-white ">
      <div class=" space-y-1 sm:px-0 px-4 py-6 sm:py-20 bg-[#EEEEEE] text-center mx-auto">
        <h3 class="text-[18px] sm:text-[30px] lg:px-0 px-2  sm:leading-[30px] mainColor font-light text-center">
          {" "}
          Forecasting is complex, but sometimes the answer is clear right from
          the start:
        </h3>
        <h3 class="text-xl sm:text-[38px] sm:mt-4 text-[#BE302C] font-light  mainColor  text-center">
          Our communities need our support.
        </h3>
      </div>
      <div className="md:max-w-[89%] mt-[32px]  
charitywatersection sm:mt-17 mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-0 sm:gap-9 ">
        {/* Left: Image */}
        <div className="w-full my-2 sm:px-2">
          <img
            src="./charityWater/Charity-Water-Family-on-Road-1.webp"
            alt="charity: water"
            className="w-full h-full  shadow-lg"
          />
        </div>

        {/* Right: Content */}
        <div className="space-y-4">
          <h3 className="text-2xl mt-1 2xl:mt-0 sm:text-[38px] font-light">
            charity: water
          </h3>
          <p className="sm:text-[20px] md:text-2xl md:max-w-[90%] font-light">
            663 million people around the world live without clean water.
          </p>
          <p className="text-base font-light mt-4 2xl:mt-0 text-[#63666A]">
            Clean water changes everything. Viscadia is proud to partner with
            charity: water to help provide clean and safe drinking water to
            people in developing nations.
          </p>
          <p className="text-base font-light mt-2 2xl:mt-0 text-[#63666A]">
            Nearly 1 in 10 people worldwide, or twice the population of the
            United States, don’t have access to clean water. The majority live
            in isolated rural areas and spend hours every day walking to collect
            water for their families. This keeps children from attending school,
            parents from earning a living, and communities from thriving.
          </p>
          <p className="text-base font-light mt-2 text-[#63666A]">
            Giving a community access to clean water can change just about
            everything. It can improve health, increase access to food, grow
            local economies, and help kids spend more time in school.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CharityWaterSection;
