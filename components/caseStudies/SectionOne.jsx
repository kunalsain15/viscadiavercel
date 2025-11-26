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
          <div className=" 2xl:max-w-[81%]  sm:mt-0   px-2 sm:px-0 banner1295therapeutic  md:max-w-[82%] flex justify-end  lg:h-[72%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px]  text-white font-extralight leading-14 ">
              Case Studies
            </h2>
            <h3 className="text-[30px] md:text-[39px]  xl:text-[50px] sm:mt-3 lg:max-w-[55%] 2xl:max-w-[60%] sm:leading-12  font-light ">
              Rising to meet the key challenges our clients are facing
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
