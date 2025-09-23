import React from "react";

const SectionOne = () => {
  return (
    <div className="h-[520px] w-full bg-black relative text-white">
      <video
        className="h-full w-full object-cover opacity-40"
        autoPlay
        muted
        loop
        src="./homeAssets/Viscadia-Data-Flow.mp4"
      ></video>

      {/* overlay text */}
      <div className="h-full w-full absolute top-0 left-0 z-10 flex justify-center items-center flex-col">
        <div className="pt-10">
          <h2 className="fade-in-1 md:text-[52px] text-stone-400 font-extralight">
          Clear, Confident, Actionable
        </h2>
        <h3 className="fade-in-2 text-center text-[52px] leading-[56px] font-[300]">
          Forecasting from Life Sciences <br /> Specialists
        </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
