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
        <div className="pt-15 sm:space-y-2 space-y-3">
          <h2
            className="fade-in-1 text-[32px] sm:text-[32px] sm:px-0 px-3 text-center md:text-[54px] text-[#CCCCCC] font-thin
"
          >
            Clear, Confident, Actionable
          </h2>
          <h3 className="fade-in-2 max-w-[1100px] text-center text-[32px] md:text-[54px] sm:leading-[56px] font-[300]">
            Forecasting from Life Sciences Specialists
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
