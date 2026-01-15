import Link from "next/link";
import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 relative top-[45px] md:top-[65] text-white">
        <img src="./homeAssets/corevalue_homebanner.png" className="h-[100%] w-[100%] hidden md:block" />
        <img src="./homeAssets/mobile_homebanner.png" className="h-[100%] w-[100%] block md:hidden" />
        <div className="h-full w-full absolute top-[-50] md:top-[0] px-5 md:right-82 z-10 flex justify-center items-center flex-col">
          <div className="leading-snug md:leading-tight">
            <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
              Demand Studies
            </h2>
            <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
              Demand study solutions that <br></br>drive the forecast.
            </h3>
          </div>
        </div>
      </div>

      <div className="bg-white h-[40px] flex sm:py-0 py-3 flex-wrap justify-center items-center gap-4 sm:gap-7">
        <Link href={"market-research"} className="text-sm mainColor font-light">
          Market Research
        </Link>
        <Link
          href={"demand-studies"}
          className="text-sm text-stone-500 font-light"
        >
          Demand Studies
        </Link>
        <Link
          href={"models-and-platforms"}
          className="text-sm mainColor font-light"
        >
          Models and Platforms
        </Link>
        <Link href={"cycle-support"} className="text-sm mainColor font-light">
          Cycle Support
        </Link>
      </div>
    </div>
  );
};

export default SectionOne;
