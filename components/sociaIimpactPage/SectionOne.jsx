import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="./aboutAssets/vis_hero_interior_ABOUT.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className=" philosphy  banner1293social md:max-w-[80%] 2xl:mt-9 flex justify-end  lg:h-[68%] flex-col mx-auto">
            <h2 className="text-[24px] text-white font-extralight md:text-[32px]  leading-14 ">
              Social Impact
            </h2>
            <h3 className="text-[32px] md:text-[40px] xl:text-[50px] 2xl:max-w-[900px] font-light  leading-10 sm:leading-14 ">
              Making an impact in vulnerable communities
            </h3>
          </div>
        </div>
      </div>

      <div className=" space-y-1 sm:px-0 px-4 py-6 sm:py-18 bg-[#EEEEEE] text-center mx-auto">
        <h3 className="text-[18px] sm:text-[30px] lg:px-0 px-2  sm:leading-[30px] mainColor font-light text-center">
          Forecasting is complex, but sometimes the answer is clear right from
          the start:
        </h3>
        <h3 className="text-xl sm:text-[38px] text-[#BE302C] font-light  mainColor  text-center">
          Our communities need our support.
        </h3>
      </div>
    </div>
  );
};

export default SectionOne;
