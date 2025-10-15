import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white">
        <img
          className="h-full w-full opacity-80"
          src="./caseStudiesAssets/vis_hero_interior_CASE-STUDIES_flipped.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:px-0 px-2 banner1296 md:max-w-[85%] flex justify-end  lg:h-[80%]  2xl:h-[75%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
              Case Studies
            </h2>
            <h3 className="text-[32px] md:text-[40px]  lg:text-[48px] lg:max-w-[55%] leading-9 sm:leading-14 font-[300]">
              Rising to meet the key challenges our clients are facing
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
