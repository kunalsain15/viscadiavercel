import Link from "next/link";
import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div>
        <div className="sm:h-[470px] 2xl:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
          <img
            className="h-full w-full opacity-40"
            src="/market-researchbg.png"
          />
          {/* overlay text */}
          <div className="h-full w-full absolute top-0 left-0 z-10">
            <div className="2xl:max-w-[1400px]  sm:px-0 px-2 banner1295therapeutic md:max-w-[80%] flex justify-end lg:h-[68%] xl:h-[70%]  2xl:h-[75%] flex-col mx-auto">
              <h2 className="text-[24px] md:text-[32px] font-light  ">
                Forecasting Solutions
              </h2>
              <h3 className="text-[30px] md:text-[39px]  xl:text-[50px] sm:mt-3 lg:max-w-[55%] leading-12  font-light">
                Framing the business case and asking the right questions
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white sm:h-[40px] sm:px-0 sm:space-x-4 px-2 flex sm:py-2 py-3 flex-wrap justify-center items-center gap-3">
        <Link
          href={"market-research"}
          className="text-sm text-[#4E4E4E] font-light"
        >
          Market Research
        </Link>
        <Link
          href={"demand-studies"}
          className="text-sm mainColor text-[#4E4E4E] font-light"
        >
          Demand Studies
        </Link>
        <Link
          href={"models-and-platforms"}
          className="text-sm mainColor text-[#4E4E4E] font-light"
        >
          Models and Platforms
        </Link>
        <Link
          href={"cycle-support"}
          className="text-sm mainColor text-[#4E4E4E] font-light"
        >
          Cycle Support
        </Link>
      </div>
    </div>
  );
};

export default SectionOne;
