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
          <div className="  sm:px-0 px-2 banner1294newsandpressrelease sm:max-w-[81%] flex justify-end 2xl:h-[75%]  lg:h-[69%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[32px] text-white font-extralight  leading-14 ">
              About Us
            </h2>
            <h3 className=" text-white font-light  sm:leading-12 text-[29px] sm:text-4xl md:text-[50px] ">
              News and Press Releases
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
