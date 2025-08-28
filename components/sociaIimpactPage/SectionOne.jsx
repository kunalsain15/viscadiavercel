import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="h-[430px] w-full bg-black relative text-white">
        <img
          className="h-full w-full object-cover opacity-60"
          autoPlay
          muted
          src="./aboutAssets/vis_hero_interior_ABOUT.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] md:max-w-[85%] flex justify-end h-[70%] flex-col mx-auto">
            <h2 className="md:text-[33px] font-extralight">Social Impact</h2>
            <h3 className=" text-[52px] leading-14 font-[300]">
              Making an impact in <br /> vulnerable communities
            </h3>
          </div>
        </div>
      </div>

      <div className="md:h-[250px] py-18 bg-stone-100 text-center mx-auto">
        <h3 className="text-[29px] leading-[32px] mainColor font-light text-center">
          Forecasting is complex, but sometimes the answer is clear right from
          the start:
        </h3>
        <h3 className="text-[35px] leading-[32px] mainColor font-light text-center">
          our communities need our support.
        </h3>
      </div>
    </div>
  );
};

export default SectionOne;
