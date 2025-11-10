// import React from "react";

// const SectionOne = () => {
//   return (
//     <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
//       <img
//         className="h-full w-full opacity-40"
//         src="./aboutAssets/vis_hero_interior_ABOUT.gif"
//       />
//       {/* overlay text  */}
//       <div className="h-full w-full absolute top-0 left-0 z-10">
//         <div className="2xl:max-w-[1400px] md:max-w-[85%] sm:mt-0 mt-3 sm:px-0 px-2 banner1293 flex flex-col mx-auto text-left h-full justify-center">
//           <h2 className="text-[24px] md:text-[30px] font-light leading-14">
//             Core Values
//           </h2>
//           <h3 className="text-[32px] md:text-[50px] leading-14 font-[300]">
//             The ideals that drive us
//           </h3>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SectionOne;

import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="./aboutAssets/vis_hero_interior_ABOUT.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1350px] sm:mt-0 mt-3   banner1294core md:max-w-[81%] flex justify-end  xl:h-[66%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] text-white font-normal leading-14 ">
              {" "}
              Core Values{" "}
            </h2>
            <h3 className="text-[32px] md:text-[40ppx] lg:text-[50px] lg:max-w-[55%] sm:leading-14 font-[300]">
              {" "}
              The ideals that drive us{" "}
            </h3>{" "}
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
