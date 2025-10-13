// import Link from "next/link";
// import React from "react";

// const RenderSectionsAlternate = ({ data, colorType = 0 }) => {
//   return (
//     <>
//       {data.map((el, indx) => {
//         return (
//           <div
//             key={indx}
//             className={` w-full ${
//               indx % 2 === colorType ? "bg-[#DFDFDF]" : "bg-white"
//             }`}
//           >
//             <div
//               className={`md:h-[450px] md:max-w-[82%] flex justify-between ${
//                 indx % 2 === 0 ? "flex-row" : "flex-row-reverse"
//               }  2xl:max-w-[1300px] mx-auto`}
//             >
//               <div
//                 className={`md:h-full md:w-[50%] flex  items-center ${
//                   indx % 2 === 0 ? "justify-start" : "justify-end "
//                 }`}
//               >
//                 <img
//                   className="h-[330px] object-cover"
//                   src={el?.img}
//                   alt={el?.img}
//                 />
//               </div>
//               <div className="md:h-full md:w-[44%] flex flex-col justify-center">
//                 <h3 className="text-2xl sm:text-[38px] font-light">
//                   {el?.title}
//                 </h3>
//                 <p className="text-[24px]  font-light">{el?.subTitle}</p>
//                 <p className="text-[17px] font-extralight mt-7 opacity-80">
//                   {el?.description}
//                 </p>
//                 <Link
//                   href={el?.link}
//                   className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
//                 >
//                   LEARN MORE
//                 </Link>
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </>
//   );
// };

// export default RenderSectionsAlternate;

import Link from "next/link";
import React from "react";

const RenderSectionsAlternate = () => {
  return (
    <>
      <div className="w-full bg-[#DFDFDF] sm:mt-0 mt-5 sm:px-0 px-4">
        <div className="md:h-[450px] md:max-w-[82%] sm:flex justify-between flex-row 2xl:max-w-[1300px] mx-auto">
          <div className="md:h-full md:w-[50%] flex items-center justify-start">
            <img
              className="h-[330px] object-cover"
              src="./Shruti-Pulkit-Anindya_Edited-2048x1356-1-1-768x509.webp"
              alt="charity-water"
            />
          </div>
          <div className="md:h-full sm:mt-0 mt-4 md:w-[44%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[38px] font-light">
              charity: water
            </h3>
            <p className="text-[24px] font-light">
              663 million people around the world live without clean water.
            </p>
            <p className="text-[17px]  text-[#63666A] font-light mt-4 ">
              Clean water changes everything. Viscadia is proud to partner with
              charity: water to help provide clean and safe drinking water to
              people in developing nations.
            </p>
            <Link
              href="/core-values"
              className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full bg-white sm:mt-0 mt-5  sm:pt-0 pt-5 sm:px-0 px-4">
        <div className="md:h-[450px] md:max-w-[82%] sm:flex justify-between flex-row-reverse 2xl:max-w-[1300px] mx-auto">
          <div className="md:h-full md:w-[50%] flex items-center justify-center">
            <img
              className="sm:px-14 px-4 bg-center object-cover"
              src="./viscadia-leadership-1-1-768x510.webp"
              alt="viscadia-volunteers"
            />
          </div>
          <div className="md:h-full sm:pb-0 pb-4 sm:space-y-0 space-y-6 sm:mt-0 mt-4 md:w-[41%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[38px] font-light">Leadership</h3>
            <p className="text-[22px] sm:text-[24px] font-light">
              Our dedicated, experienced management team
            </p>
            <p className="text-[17px] text-[#63666A] font-light sm:mt-7 ">
              We deliver a forward-thinking approach to precision forecasting,
              guided by deep expertise.
            </p>
            <Link
              href="/leadership"
              className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#DFDFDF] sm:mt-0 mt-5  sm:pt-0 pt-5 sm:px-0 px-4">
        <div className="md:h-[450px] md:max-w-[82%] sm:flex justify-between flex-row 2xl:max-w-[1300px] mx-auto">
          <div className="md:h-full md:w-[50%] flex items-center justify-start">
            <img
              className="h-[330px] object-cover"
              src="./Anjali-Group-2048x1536-1-1-768x509.webp"
              alt="charity-water"
            />
          </div>
          <div className="md:h-full sm:mt-0 mt-4 md:w-[44%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[38px] font-light">
              Social Impact
            </h3>
            <p className="text-[24px] font-light">
              {" "}
              Making an impact in vulnerable communities
            </p>
            <p className="text-[17px]  text-[#63666A] font-light mt-4 ">
              We are dedicated to supporting innovative solutions to deep health
              and educational disparities in our local communities and around
              the world.
            </p>
            <Link
              href="/social-impact"
              className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default RenderSectionsAlternate;
