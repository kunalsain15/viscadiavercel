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
          <div className="2xl:max-w-[1400px]  banner1295demandstudy  md:max-w-[81%] flex justify-end  lg:h-[72%]  2xl:h-[75%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[32px] md:mb-2 font-extralight leading-14  ">
              Join Viscadia
            </h2>
            <h3 className="text-[29px] md:text-[40px] lg:text-[50px] font-light md:max-w-[99%] sm:leading-12 ">
              Are you passionate about forecasting?
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
