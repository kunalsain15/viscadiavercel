import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img className="h-full w-full opacity-40" src="/whoweare.png" />
        {/* overlay text */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1350px]  sm:px-0 px-2 banner1295therapeutic md:max-w-[80%] flex justify-end  lg:h-[72%] flex-col mx-auto">
            <h2 className="text-[24px] mb-1 md:text-[30px] font-extralight xl:leading-14 ">
              Who We Serve
            </h2>
            <h3 className="text-[28px] md:text-[40px]  xl:text-[40px] lg:max-w-[80%] leading-10 sm:leading-12  font-light">
              Meeting unique, complex forecasting needs for companies like yours
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
