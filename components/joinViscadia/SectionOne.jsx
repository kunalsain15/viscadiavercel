import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="./aboutAssets/vis_hero_interior_JOIN.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2 banner1294 lg:mr-9 md:max-w-[85%] flex justify-end  lg:h-[70%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
              Join Viscadia
            </h2>
            <h3 className="text-[32px] md:text-[40ppx] lg:text-[50px] lg:max-w-[75%] sm:leading-14 font-[300]">
              Are you passionate about forecasting?
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
