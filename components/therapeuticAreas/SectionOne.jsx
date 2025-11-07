import Link from "next/link";
import React from "react";

const SectionOne = () => {
  return (
    <div>
      {/* <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="/therapeutic-areas.png"
        />
    
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2 banner1294 md:max-w-[85%] flex justify-end  lg:h-[75%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
              Therapeutic Areas
            </h2>
            <h3 className="text-[32px] md:text-[40ppx] lg:text-[50px] lg:max-w-[55%] sm:leading-14 font-[300]">
              Expertise in a wide variety of complex conditions and therapies
            </h3>
          </div>
        </div>
      </div> */}

      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="/forecastingSolutions/vis_hero_interior_EXPERTISE.gif"
        />
        {/* overlay text */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px]  sm:mt-0  -mt-4 px-2 banner1295therapeutic  md:max-w-[80%] flex justify-end  lg:h-[72%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[32px] font-normal leading-14 ">
              Therapeutic Areas
            </h2>
            <h3 className="text-[29px] md:text-[40px] lg:text-[40px] font-normal md:max-w-[99%] sm:leading-12 ">
              Expertise in a wide variety of complex conditions and therapies
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
