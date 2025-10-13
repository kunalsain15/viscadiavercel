import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px]  w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="./aboutAssets/vis_hero_interior_ABOUT.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2 banner1293 md:max-w-[83%] flex justify-end  lg:h-[76%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
              About Us
            </h2>
            <h3 className="text-[30px] md:text-[40ppx] lg:text-[50px] lg:max-w-[57%] sm:leading-14 font-[300]">
              Forecasting specialists for the life sciences industry
            </h3>
          </div>
        </div>
      </div>

      <div className="md:h-[380px] py-10 sm:py-18 bg-white sm:flex items-center 2xl:max-w-[1400px] md:max-w-[85%] mx-auto">
        <div className="h-full md:w-[50%] px-3">
          <h3 className="text-[23px] sm:text-[31px] leading-[32px] mainColor font-light">
            Our comprehensive, dynamic and clear forecasts drive optimized
            business planning and execution around the globe.
          </h3>
        </div>
        <div className="h-full sm:mt-0 mt-5 md:w-[50%] px-3">
          <p className="text-[17px] text-[#63666A] font-light">
            We leverage decades of experience to deliver custom forecast models
            that establish a solid foundation for accurately projecting product
            performance and they are agile, allowing for real-time scenario
            planning as the market landscape changes.{" "}
          </p>
          <p className="text-[17px] text-[#63666A] font-light mt-5">
            With teams in the United States, Switzerland, and India, we are
            well-equipped to provide the support global pharmaceutical and
            biotechnology companies need to make decisions quickly and with
            confidence.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
