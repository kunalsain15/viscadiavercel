import Link from "next/link";
import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="/forecastingSolutions/vis_hero_interior_EXPERTISE.gif"
        />
        {/* overlay text */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1260px]   banner1293forecasting max-w-[90%] md:max-w-[81%] flex justify-end  lg:h-[70%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[32px] font-extralight leading-14 ">
              Forecasting Solutions
            </h2>
            <h3 className="text-[32px] md:text-[40px] lg:text-[40px]  leading-10 sm:leading-14 font-light">
              Accurate forecasting for critical business needs
            </h3>
          </div>
        </div>
      </div>

      <div className="bg-[#F1F1F1]">
        <div className="lg:min-h-[267px] px-2 xl:px-1 h-full xl:py-0 sm:py-6 py-7 md:max-w-[85%] mx-auto 2xl:max-w-[1300px] flex flex-col justify-center items-center">
          <h3 className="md:text-[32px] text-[20px] text-[#BD2F2C] font-normal sm:px-0 px-3 mainColor  lg:leading-[39px] text-center">
            Decades of pharmaceutical and biotechnology experience have taught
            us that forecasting models expose risks and opportunities.
          </h3>
          <p className="md:text-[24px] text-base text-[#BE302C] sm:px-0 px-2 lg:leading-[34px] text-center mainColor font-light mt-5">
            Our forecasting platforms are carefully calibrated to support
            real-time scenario planning and "what-if" analyses by allowing
            cross-functional stakeholders to confidently characterize, compare
            and contrast scenarios based on variable inputs.
          </p>
        </div>
      </div>

      <h3 className="text-xl sm:text-[26px] text-black font-light text-center mt-7 sm:mt-6 lg:mt-9">
        Forecasting specialists for the life sciences industry
      </h3>
      <p className="text-[14px] sm:text-xl  sm:px-0 px-2 text-[#474748] font-light text-center mt-3 sm:mt-1">
        Providing critical overarching expertise across your cross-functional
        areas of need:
      </p>

      <div className="min-h-[400px] sm:min-h-[380px] flex items-center sm:mb-0 mb-5 py-3 sm:py-8 2xl:max-w-[1440px] md:max-w-[85%] mx-auto">
        <div className="grid w-full sm:pb-12 lg:space-y-0 space-y-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4  mx-auto">
          <div className="min-h-[260px] px-3 items-center flex flex-col justify-between">
            <div className="flex lg:space-y-0 space-y-2  justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="/forecastingSolutions/analytics.svg"
                alt=""
              />
              <p className="text-center text-[26px] font-light mt-3">
                Market Research
              </p>
              <p className="text-center text-[16px] text-black font-light mt-2">
                Explore how customized and cross-functional market research
                drives confidence with stakeholders
              </p>
            </div>
            <Link
              href={"/market-research"}
              className="mainBg border-0 sm:mt-4 mt-5 font-normal text-[15px]  w-[145px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="min-h-[300px] px-3 items-center flex flex-col justify-between">
            <div className="flex lg:space-y-0 space-y-2 justify-center items-center flex-col">
              <img
                className="h-[80px] text-[#BD2F2C] w-[80px] object-cover"
                src="/forecastingSolutions/market-search.svg"
                alt=""
              />
              <p className="text-center text-[26px] font-light mt-3">
                Models and Platforms
              </p>
              <p className="text-center text-[16px] text-black  font-light mt-2">
                Leverage precision forecast models and platforms to make
                critical decisions quickly and effectively, to meet and exceed
                your growth objectives
              </p>
            </div>
            <Link
              href={"/models-and-platforms"}
              className="mainBg border-0 sm:mt-4 mt-2 font-normal text-[15px]  w-[145px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="min-h-[300px] px-3 items-center flex flex-col justify-between">
            <div className="flex lg:space-y-0 space-y-2 justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="/forecastingSolutions/cycle-support.svg"
                alt=""
              />
              <p className="text-center text-[26px] font-light mt-3">
                Cycle Support
              </p>
              <p className="text-center text-black  text-[16px] font-light mt-2">
                Optimize your decision-making with comprehensive cycle support -
                ensuring effective actions and clarity throughout the
                forecasting journey
              </p>
            </div>
            <Link
              href={"/cycle-support"}
              className="mainBg border-0 sm:mt-4 mt-4 font-normal text-[15px] w-[145px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
