import React from "react";

const SectionOne = () => {
  return (
    <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
      <img className="h-full w-full " src="./casestudies/test.png" />
      {/* overlay text  */}
      <div className="h-full w-full absolute top-0 left-0 z-10">
        <div className="2xl:max-w-[1350px]  sm:px-0 px-2  banner1296providing md:max-w-[80%] flex justify-end md:h-[70%] lg:h-[70%]  2xl:h-[70%] flex-col mx-auto">
          <h2 className="text-[24px] md:text-[32px] font-extralight leading-14 ">
            Leadership
          </h2>
          <h3 className="text-[32px] md:text-[40px] leading-10 lg:text-[40px]  md:leading-14 font-[300]">
            Providing deep therapeutic, industry, and analytical expertise
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
