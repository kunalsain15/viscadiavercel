import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="./experties/vis_hero_interior_EXPERTISE.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:mt-0 mt-3  banner1293expertise md:max-w-[81%] flex justify-end  lg:h-[70%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-extralight leading-14 ">
              {" "}
              Expertise{" "}
            </h2>
            <h3 className="text-[32px] md:text-[40px] lg:text-[50px] md:max-w-[500px] 2xl:max-w-[670px]  sm:leading-14 font-[300]">
              {" "}
              Deep pharmaceutical industry experience{" "}
            </h3>{" "}
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
