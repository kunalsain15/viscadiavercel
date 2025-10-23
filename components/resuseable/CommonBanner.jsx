import React from "react";

const SectionOne = () => {
  return (
    <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
      <img className="h-full w-full " src="./casestudies/test.png" />
      {/* overlay text  */}
      <div className="h-full w-full absolute top-0 left-0 z-10">
        <div className="2xl:max-w-[1400px]  sm:px-0 px-2 banner1296 md:max-w-[85%] flex justify-end  lg:h-[78%]  2xl:h-[75%] flex-col mx-auto">
          <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
            Leadership
          </h2>
          <h3 className="text-[32px] md:text-[40ppx] leading-10 lg:text-[48px] lg:max-w-[57%] sm:leading-14 font-[300]">
            Providing deep therapeutic, industry, and analytical expertise
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
