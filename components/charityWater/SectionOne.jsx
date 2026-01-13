import React from "react";

const SectionOne = () => {
  return (
    // <div>
    //   <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white">
    //     <img
    //       className="h-full w-full opacity-40"
    //       src="./aboutAssets/vis_hero_interior_ABOUT.gif"
    //     />
    //     {/* overlay text  */}
    //     <div className="h-full w-full absolute top-0 left-0 z-10">
    //       <div className=" sm:mt-0 mt-3 sm:px-0 px-2 banner1294social md:max-w-[81%] flex justify-end  lg:h-[70%] flex-col mx-auto">
    //         <h2 className="text-[24px] md:text-[30px] font-light sm:leading-14 ">
    //           Social Impact
    //         </h2>
    //         <h3 className=" text-[32px] md:text-[50px] leading-14 font-light">
    //           charity: water
    //         </h3>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 relative top-[45px] md:top-[65] text-white">
      <img src="./homeAssets/corevalue_homebanner.png" className="h-[100%] w-[100%] hidden md:block" />
      <img src="./homeAssets/mobile_homebanner.png" className="h-[100%] w-[100%] block md:hidden" />
      <div className="h-full w-full absolute top-[-50] md:top-[0] px-6 md:right-116 z-10 flex justify-center md:items-center items-start flex-col">
        <div className="leading-snug md:leading-tight">
          <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
            Social Impact
          </h2>
          <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
            charity: water
          </h3>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
