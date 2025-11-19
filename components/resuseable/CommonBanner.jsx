import React from "react";

const SectionOne = () => {
  return (
    <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
      <img className="h-full w-full " src="./casestudies/test.png" />
      {/* overlay text  */}
      <div className="h-full w-full absolute top-0 left-0 z-10">
        <div className="2xl:max-w-[81%]  sm:mt-0   px-2 banner1295therapeutic  md:max-w-[82%] flex justify-end  lg:h-[72%] flex-col mx-auto">
          <h2 className="text-[24px] md:text-[32px] text-white font-light leading-14 ">
            Leadership
          </h2>
          <h3 className="text-[30px] md:text-[39px]  xl:text-[50px] sm:mt-3 lg:max-w-[55%] 2xl:max-w-[66%] leading-12  font-light ">
            Providing deep therapeutic, industry, and analytical expertise
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
