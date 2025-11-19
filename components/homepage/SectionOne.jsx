import React from "react";

const SectionOne = () => {
  return (
    <div className="h-[503px] w-full bg-black relative text-white">
      <video
        className="h-full w-full object-cover opacity-40"
        autoPlay
        muted
        loop
        src="./homeAssets/Viscadia-Data-Flow.mp4"
      ></video>

      {/* overlay text */}
      <div className="h-full w-full absolute top-0 left-0 z-10 flex justify-center items-center flex-col">
        <div className="pt-15">
          <h2 className="fade-in-1 text-[32px] md:text-[54px] sm:px-0 px-3 text-center  text-[#CCCCCC] font-extralight">
            Clear, Confident, Actionable
          </h2>
          <h3 className="fade-in-2 max-w-[1100px] font-normal sm:font-light text-center text-[32px] md:text-[54px] leading-tight">
            Forecasting from Life Sciences
            <span className="hidden md:inline">
              <br />
            </span>
            Specialists
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
