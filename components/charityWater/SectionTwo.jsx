// import React from "react";

// const SectionTwo = () => {
//   return (
//     <div>
//       <div className="md:h-[265px] sm:space-y-5 space-y-0 sm:px-0 px-4 py-4 sm:py-18 bg-[#F1F1F1] text-center mx-auto">
//         <h3 className="text-base  sm:text-[29px] sm:leading-[32px] mainColor font-light text-center">
//           Forecasting is complex, but sometimes the answer is clear right from
//           the start:
//         </h3>
//         <h3 className="text-xl sm:text-[35px] leading-[32px] mainColor font-light text-center">
//           our communities need our support.
//         </h3>
//       </div>
//       <div className="mx-auto lg:max-w-[85%] sm:px-0 px-4 2xl:max-w-[1400px] sm:mt-0 mt-5 sm:py-16">
//         <div className="md:min-h-[400px] xl:gap-0 gap-8 lg:flex justify-between">
//           <div className="md:h-full md:w-[50%] flex  items-center">
//             <img
//               className="h-[390px] w-[490px] mt-3 object-cover"
//               src="https://viscadia.com/wp-content/uploads/2023/06/Charity-Water-Family-on-Road-1.webp"
//             />
//           </div>
//           <div className="md:h-full md:w-[50%] sm:mt-0 mt-2  flex flex-col justify-center">
//             <h3 className="text-2xl mt-3 sm:text-[34px] font-light">
//               charity: water
//             </h3>
//             <p className="text-[24px] md:max-w-[74%] font-light">
//               663 million people around the world live without clean water.
//             </p>
//             <p className="text-base font-light mt-6 text-[#63666A]">
//               Clean water changes everything. Viscadia is proud to partner with
//               charity: water to help provide clean and safe drinking water to
//               people in developing nations.
//             </p>
//             <p className="text-base font-light mt-3 text-[#63666A]">
//               Nearly 1 in 10 people worldwide, or twice the population of the
//               United States, don’t have access to clean water. The majority live
//               in isolated rural areas and spend hours every day walking to
//               collect water for their families. This keeps children from
//               attending school, parents from earning a living, and communities
//               from thriving.
//             </p>
//             <p className="text-base font-light mt-3 text-[#63666A]">
//               Giving a community access to clean water can change just about
//               everything. It can improve health, increase access to food, grow
//               local economies, and help kids spend more time in school.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SectionTwo;

"use client";
import React from "react";

const CharityWaterSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-4 sm:gap-12 ">
        {/* Left: Image */}
        <div className="w-full">
          <img
            src="https://viscadia.com/wp-content/uploads/2023/06/Charity-Water-Family-on-Road-1.webp" // 🔄 replace with your image path
            alt="charity: water"
            className="w-full h-full  shadow-lg"
          />
        </div>

        {/* Right: Content */}
        <div className="space-y-5">
          <h3 className="text-2xl mt-3 sm:text-[34px] font-light">
            charity: water
          </h3>
          <p className="text-[24px] md:max-w-[74%] font-light">
            663 million people around the world live without clean water.
          </p>
          <p className="text-base font-light mt-6 text-[#63666A]">
            Clean water changes everything. Viscadia is proud to partner with
            charity: water to help provide clean and safe drinking water to
            people in developing nations.
          </p>
          <p className="text-base font-light mt-3 text-[#63666A]">
            Nearly 1 in 10 people worldwide, or twice the population of the
            United States, don’t have access to clean water. The majority live
            in isolated rural areas and spend hours every day walking to collect
            water for their families. This keeps children from attending school,
            parents from earning a living, and communities from thriving.
          </p>
          <p className="text-base font-light mt-3 text-[#63666A]">
            Giving a community access to clean water can change just about
            everything. It can improve health, increase access to food, grow
            local economies, and help kids spend more time in school.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CharityWaterSection;
