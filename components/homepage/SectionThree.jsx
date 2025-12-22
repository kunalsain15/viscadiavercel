// "use client";
// import React from "react";
// import Link from "next/link";

// const SectionThree = () => {
//   return (
//     <div>
//       {/* <div
//         className="2xl:max-w-[84.75rem]
//  devildetailsection sm:gap-5 2xl:gap-12  md:px-0 px-6  md:max-w-[80%] lg:max-w-[81%] mx-auto  flex lg:flex-row flex-col sm:mb-16"
//       > */}
//       <div
//         className="2xl:max-w-[74%]
//  devildetailsection sm:gap-8 2xl:gap-12  md:px-0 px-6  md:max-w-[80%] lg:max-w-[85%] mx-auto  flex lg:flex-row flex-col sm:mb-16"
//       >
//         <div className="lg:w-[74%] 2xl:space-y-5 2xl:max-w-[1300px] h-full">
//           <h3 className=" 2xl:mt-2 devilsdetailfont  leading-[1.1] md:leading-[34px] xl:leading-[45px] font-light">
//             The Devil is in the Details - A Checklist for Developing Successful
//             EU Pharma and MedTech Forecasts
//           </h3>
//           <div className="md:w-[25%]   block h-full sm:hidden mt-6 lg:mt-0 sm:mt-10 justify-start lg:justify-end">
//             <img
//               className="lg:w-[90%]  sm:w-[50%]"
//               src="./homeAssets/Viscadia-Opens-European-Offices.png"
//               alt=""
//             />
//           </div>
//           <p className="text-[14px] lg:text-[16px]  text-[#4E4E4E] sm:leading-[25px] lg:leading-[28px]   mt-4 font-light">
//             Discover how Viscadia’s presence and experience in the EU empowers
//             European Pharma and MedTech companies to elevate their forecasting
//             strategies. We discuss the complex dynamics of EU markets and the
//             unique forecasting approaches required to succeed. Our experts share
//             industry insights and proven methodologies, highlighting how
//             Viscadia’s global forecasting expertise enables more accurate,
//             actionable forecasts tailored to European needs. With a dedicated
//             presence in Lucerne, Switzerland, Viscadia is poised to provide
//             local support and deeper insights, helping clients achieve
//             forecasting excellence across the European life sciences sector.
//           </p>
//           <Link href="/developing_successful_eu_pharma_and_medtech_forecasts">
//             <button className="mainBg border-0 w-[220px] font-light text-base mt-7 h-[40px] flex justify-center items-center">
//               WATCH WEBINAR NOW
//             </button>
//           </Link>
//         </div>

//         <div className="lg:w-[25%] w-full devilsdetail hidden  sm:flex mt-10 lg:mt-3 sm:mt-10 justify-start lg:justify-end">
//           <img
//             className="lg:w-[97%] sm:w-[50%] "
//             src="./homeAssets/Viscadia-Opens-European-Offices.png"
//             alt=""
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SectionThree;

"use client";
import React from "react";
import Link from "next/link";

const SectionThree = () => {
  return (
    <div>
      <div
        // className="2xl:max-w-[87%]
        className="
 devildetailsection sm:gap-5 2xl:gap-12  md:px-0 px-6  md:max-w-[80%] lg:max-w-[85%] mx-auto  flex lg:flex-row flex-col sm:mb-16"
      >
        <div className="lg:w-[74%]  2xl:space-y-5 h-full">
          <h3 className=" 2xl:mt-2 devilsdetailfont  leading-[1.1] md:leading-[34px] xl:leading-[45px] font-light">
            The Devil is in the Details - A Checklist for Developing Successful
            EU Pharma and MedTech Forecasts
          </h3>
          <div className="md:w-[25%]   block h-full sm:hidden mt-6 lg:mt-0 sm:mt-10 justify-start lg:justify-end">
            <img
              className="lg:w-[90%]  sm:w-[50%]"
              src="./homeAssets/Viscadia-Opens-European-Offices.png"
              alt=""
            />
          </div>
          <p className="text-[14px] lg:text-[16px]  text-[#4E4E4E] sm:leading-[25px] lg:leading-[28px]   mt-4 font-light">
            Discover how Viscadia’s presence and experience in the EU empowers
            European Pharma and MedTech companies to elevate their forecasting
            strategies. We discuss the complex dynamics of EU markets and the
            unique forecasting approaches required to succeed. Our experts share
            industry insights and proven methodologies, highlighting how
            Viscadia’s global forecasting expertise enables more accurate,
            actionable forecasts tailored to European needs. With a dedicated
            presence in Lucerne, Switzerland, Viscadia is poised to provide
            local support and deeper insights, helping clients achieve
            forecasting excellence across the European life sciences sector.
          </p>
          <Link href="/developing_successful_eu_pharma_and_medtech_forecasts">
            <button className="mainBg border-0 w-[220px] font-light text-base mt-7 h-[40px] flex justify-center items-center">
              WATCH WEBINAR NOW
            </button>
          </Link>
        </div>

        <div className="lg:w-[25%] w-full devilsdetail hidden  sm:flex mt-10 lg:mt-3 sm:mt-10 justify-start lg:justify-end">
          <img
            className="lg:w-[97%] sm:w-[50%] "
            src="./homeAssets/Viscadia-Opens-European-Offices.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default SectionThree;
