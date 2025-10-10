import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white">
        <img
          className="h-full w-full opacity-40"
          src="./aboutAssets/vis_hero_interior_ABOUT.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1425px] space-y-1 flex mt-8 justify-center md:max-w-[83%] items-start h-full flex-col mx-auto px-6">
            <h2 className="text-[24px] md:text-[30px] font-light">
              Social Impact
            </h2>
            <h3 className="text-[30px] md:text-[50px] md:max-w-[58%] sm:leading-14 font-[300]">
              Making an impact in vulnerable communities
            </h3>
          </div>
        </div>
      </div>

      <div className="md:h-[265px] sm:px-0 px-4 py-4 sm:py-18 bg-[#F1F1F1] text-center mx-auto">
        <h3 className="text-base  sm:text-[29px] sm:leading-[32px] mainColor font-light text-center">
          Forecasting is complex, but sometimes the answer is clear right from
          the start:
        </h3>
        <h3 className="text-xl sm:text-[35px] leading-[32px] mainColor font-light text-center">
          our communities need our support.
        </h3>
      </div>
    </div>
  );
};

export default SectionOne;
