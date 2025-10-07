import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="h-[480px] w-full bg-black relative text-white">
        <img
          className="h-full w-full opacity-80"
          src="./caseStudiesAssets/vis_hero_interior_CASE-STUDIES_flipped.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] md:max-w-[85%] flex justify-end h-[70%] flex-col mx-auto">
            <h2 className="text-2xl md:text-[33px] font-extralight">
              Case Studies
            </h2>
            <h3 className="text-2xl sm:text-4xl md:text-5xl leading-14 font-[300]">
              Rising to meet the key challenges <br /> our clients are facing
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
