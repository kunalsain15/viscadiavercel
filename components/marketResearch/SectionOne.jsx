import Link from "next/link";
import React from "react";

const SectionOne = () => {
  return (
    <div>
         <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 relative top-[45px] md:top-[65] text-white">
      <img src="./homeAssets/corevalue_homebanner.png" className="h-[100%] w-[100%] hidden md:block" />
      <img src="./homeAssets/mobile_homebanner.png" className="h-[100%] w-[100%] block md:hidden" />
      <div className="h-full w-full absolute top-[-50] md:top-[0] px-5 md:right-79 z-10 flex justify-center items-center flex-col">
        <div className="leading-snug md:leading-tight">
          <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
            Forecasting Solutions
          </h2>
          <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
            Framing the business case <br></br>and asking the right questions
          </h3>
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
