"use client";
import React from "react";

const CharityWaterSection = () => {
  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-4 sm:gap-9 ">
        {/* Left: Image */}
        <div className="w-full">
          <img
            src="./charityWater/Charity-Water-Family-on-Road-1.webp" // 🔄 replace with your image path
            alt="charity: water"
            className="w-full h-full  shadow-lg"
          />
        </div>

        {/* Right: Content */}
        <div className="space-y-5">
          <h3 className="text-2xl mt-3 sm:text-[34px] font-light">
            charity: water
          </h3>
          <p className="text-[24px] md:max-w-[74%] font-light">
            663 million people around the world live without clean water.
          </p>
          <p className="text-base font-light mt-6 text-[#63666A]">
            Clean water changes everything. Viscadia is proud to partner with
            charity: water to help provide clean and safe drinking water to
            people in developing nations.
          </p>
          <p className="text-base font-light mt-3 text-[#63666A]">
            Nearly 1 in 10 people worldwide, or twice the population of the
            United States, don’t have access to clean water. The majority live
            in isolated rural areas and spend hours every day walking to collect
            water for their families. This keeps children from attending school,
            parents from earning a living, and communities from thriving.
          </p>
          <p className="text-base font-light mt-3 text-[#63666A]">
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
