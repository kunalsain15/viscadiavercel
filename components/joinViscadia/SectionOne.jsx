import React from "react";

const SectionOne = () => {
  return (
      <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 flex justify-start items-center relative top-[45px] md:top-[65px] text-white">
        <img
          src="../homeAssets/corevalue_homebanner.png"
          className="h-full w-full hidden md:block"
          alt="Banner"
        />
        <img
          src="../homeAssets/mobile_homebanner.png"
          className="h-full w-full block md:hidden"
          alt="Mobile Banner"
        />
      <div className="h-full w-full absolute top-[-50] md:top-[0] px-5 md:right-62 z-10 flex justify-center items-center flex-col">
        <div className="leading-snug md:leading-tight">
          <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
            Join Viscadia
          </h2>
          <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
            Are you passionate about forecasting?
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
