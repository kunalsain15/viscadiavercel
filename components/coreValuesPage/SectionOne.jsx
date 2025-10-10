import React from "react";

const SectionOne = () => {
  return (
    <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white">
      <img
        className="h-full w-full opacity-40"
        src="./aboutAssets/vis_hero_interior_ABOUT.gif"
      />
      {/* overlay text  */}
      <div className="h-full w-full absolute top-0 left-0 z-10">
        <div className="2xl:max-w-[1425px] space-y-1 flex mt-8 justify-center md:max-w-[83%] items-start h-full flex-col mx-auto px-6">
          <h2 className="text-[24px] md:text-[30px] font-light">Core Values</h2>
          <h3 className="text-[32px] md:text-[50px] leading-14 font-[300]">
            The ideals that drive us
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
