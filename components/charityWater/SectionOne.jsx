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
          <div className="2xl:max-w-[1400px] md:px-0 px-4 space-y-2 md:max-w-[78%] flex justify-end h-[70%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-light">
              Social Impact
            </h2>
            <h3 className=" text-[32px] md:text-[50px] leading-14 font-[300]">
              charity: water
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
