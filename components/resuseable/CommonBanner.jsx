// "use client";
// import React from "react";

// const CommonBanner = () => {
//   return (
//     <div>
//       <div
//         className="sm:h-[480px] h-[450px] w-full bg-black relative text-white bg-cover bg-no-repeat bg-center"
//         style={{
//           backgroundImage: 'url("./casestudies/test.png")',
//           backgroundPosition: "center 60px",
//           backgroundPosition: "left 40px",
//         }}
//       >
//         {/* overlay text  */}
//         <div className="h-full w-full absolute top-10 left-0 z-10">
//           <div className="2xl:max-w-[1400px] leadershiptext flex justify-end h-[70%] flex-col mx-auto">
//             <h2 className="md:text-[33px] font-extralight">Leadership</h2>
//             <h3 className="text-white font-light tracking-wide mt-2 text-2xl sm:text-4xl md:text-5xl w-full sm:w-[60%]">
//               Providing deep therapeutic, industry, and analytical expertise
//             </h3>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CommonBanner;

"use client";
import React from "react";

const CommonBanner = () => {
  return (
    <div>
      <div
        className="sm:h-[480px] h-[450px] w-full bg-black relative text-white bg-cover bg-no-repeat bg-center"
        style={{
          backgroundImage: 'url("./casestudies/test.png")',
          backgroundPosition: "center",
        }}
      >
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] leadershiptext flex justify-center items-start h-full flex-col mx-auto px-6">
            <h2 className="md:text-[33px] font-extralight">Leadership</h2>
            <h3 className="text-white font-light tracking-wide mt-2 text-2xl sm:text-4xl md:text-5xl w-full sm:w-[60%]">
              Providing deep therapeutic, industry, and analytical expertise
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonBanner;
