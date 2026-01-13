import Link from "next/link";
import React from "react";

const SectionOne = () => {
  return (
    <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 relative top-[45px] md:top-[65] text-white">
      <img src="./homeAssets/corevalue_homebanner.png" className="h-[100%] w-[100%] hidden md:block" />
      <img src="./homeAssets/mobile_homebanner.png" className="h-[100%] w-[100%] block md:hidden" />
      <div className="h-full w-full absolute top-[-50] md:top-[0] px-6 md:right-66 z-10 flex justify-center items-center flex-col">
        <div className="leading-snug md:leading-tight">
          <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
            Therapeutic Areas
          </h2>
          <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
            Expertise in a wide variety <br></br>of complex conditions and therapies{" "}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
