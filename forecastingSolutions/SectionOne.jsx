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
          <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2 banner1293 md:max-w-[85%] flex justify-end  lg:h-[76%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
              Forecasting Solutions
            </h2>
            <h3 className="text-[32px] md:text-[40ppx] lg:text-[50px] lg:max-w-[55%] sm:leading-14 font-[300]">
              Accurate forecasting for critical business needs
            </h3>
          </div>
        </div>
      </div>

      <div className="bg-[#F1F1F1]">
        <div className="min-h-[430px] md:max-w-[85%] mx-auto 2xl:max-w-[1300px] flex flex-col justify-center items-center">
          <h3 className="sm:text-[37px] text-[18px] mainColor font-light leading-[39px] text-center">
            Decades of pharmaceutical and biotechnology experience have taught
            us that forecasting models expose risks and opportunities.
          </h3>
          <p className="sm:text-[30px] text-[18px] leading-[34px] text-center mainColor font-light mt-10">
            Our forecasting platforms are carefully calibrated to support
            real-time scenario planning and "what-if" analyses by allowing
            cross-functional stakeholders to confidently characterize, compare
            and contrast scenarios based on variable inputs.
          </p>
        </div>
      </div>

      <h3 className="text-[37px] font-light text-center mt-25">
        Forecasting specialists for the life sciences industry
      </h3>
      <p className="text-[16px] font-light text-center mt-3">
        Providing critical overarching expertise across your cross-functional
        areas of need:
      </p>

      <div className="min-h-[500px] flex items-center  py-8 2xl:max-w-[1440px] md:max-w-[85%] mx-auto">
        <div className="grid w-full grid-cols-3 gap-3 mt-7  mx-auto">
          <div className="min-h-[300px] px-3 items-center flex flex-col justify-between">
            <div className="flex justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="/two.png"
                alt=""
              />
              <p className="text-center text-[26px] font-light mt-3">
                Market Research
              </p>
              <p className="text-center text-[18px] font-light mt-2">
                Explore how customized and cross-functional
              </p>
              <p className="text-center text-[18px] font-light ">
                market research drives confidence with stakeholders
              </p>
            </div>
            <Link
              href={"/market-research"}
              className="mainBg border-0  w-[150px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="min-h-[300px] px-3 items-center flex flex-col justify-between">
            <div className="flex justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="/forecastingimgone.png"
                alt=""
              />
              <p className="text-center text-[26px] font-light mt-3">
                Models and Platforms
              </p>
              <p className="text-center text-[18px] font-light mt-2">
                Leverage precision forecast models and platforms to make
                critical decisions quickly and effectively, to meet and exceed
                your growth objectives
              </p>
            </div>
            <Link
              href={"/models-and-platforms"}
              className="mainBg border-0  w-[150px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="min-h-[300px] px-3 items-center flex flex-col justify-between">
            <div className="flex justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="/Group 3467224.png"
                alt=""
              />
              <p className="text-center text-[26px] font-light mt-3">
                Cycle Support
              </p>
              <p className="text-center text-[18px] font-light mt-2">
                Optimize your decision-making with comprehensive cycle support -
                ensuring effective actions and clarity throughout the
                forecasting journey
              </p>
            </div>
            <Link
              href={"/cycle-support"}
              className="mainBg border-0  w-[150px] h-[40px] flex justify-center items-center"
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
