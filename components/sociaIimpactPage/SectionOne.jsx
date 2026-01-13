import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 relative top-[45px] md:top-[65] text-white">
        <img src="./homeAssets/corevalue_homebanner.png" className="h-[100%] w-[100%] hidden md:block" />
        <img src="./homeAssets/mobile_homebanner.png" className="h-[100%] w-[100%] block md:hidden" />
        <div className="h-full w-full absolute top-[-50] md:top-[0] px-6 md:right-48 z-10 flex justify-center items-center flex-col">
          <div className="leading-snug md:leading-tight">
            <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
              Social Impact
            </h2>
            <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
              Making an impact in vulnerable communities
            </h3>
          </div>
        </div>
      </div>
      <div className="bg-[#F8F8F8] py-6 md:py-10 px-6 md:px-0">
        <p className="text-center text-[#BE302C] text-[18px] md:text-[20px] font-light">Forecasting is complex, but sometimes the answer is clear right from the start:</p>
        <h3 className="text-[20px] md:text-[26px] font-normal text-[#BE302C] text-center">Our communities need our support.</h3>
      </div>
    </div>
  );
};

export default SectionOne;
