import Link from "next/link";
import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div>
        <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
          <img
            className="h-full w-full opacity-40"
            src="/market-researchbg.png"
          />
          {/* overlay text */}
          <div className="h-full w-full absolute top-0 left-0 z-10">
            <div className=" sm:px-0 px-2 banner1295demandstudy md:max-w-[80%] flex justify-end lg:h-[68%] xl:h-[70%]  2xl:h-[75%] flex-col mx-auto">
              <h2 className="text-[24px] font-light md:text-[30px]  leading-14 ">
                Demand Studies
              </h2>
              <h3 className="text-[30px] md:text-[40px] font-light leading-9 lg:text-[50px] lg:max-w-[60%] sm:leading-14">
                Demand study solutions that drive the forecast.
              </h3>
            </div>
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
