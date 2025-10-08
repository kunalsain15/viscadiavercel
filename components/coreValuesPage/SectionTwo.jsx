// import React from "react";

// const SectionTwo = () => {
//   const data = [
//     {
//       img: "./coreValuesAssets/Resilience.svg",
//       title: "Resilience",
//       descripton:
//         "We work as a team and rise to the challenge, whether it’s for a client, a colleague, or our communities.",
//     },
//     {
//       img: "./coreValuesAssets/Innovation.svg",
//       title: "Innovation",
//       descripton:
//         "We push ourselves to deliver new and innovative methodologies to provide the best solutions for our clients and for communities fighting health and educational disparities around the world.",
//     },
//     {
//       img: "./coreValuesAssets/shared-success.svg",
//       title: "Shared Success",
//       descripton:
//         "Driving success for our clients is the most important benchmark of performance. We celebrate our colleagues’ success and share our time, talents and financial resources with charitable organizations that serve our communities.",
//     },
//     {
//       img: "./coreValuesAssets/Excellence.svg",
//       title: "Excellence",
//       descripton:
//         "We are servant leaders at our core. We raise the bar for excellence in all that we do for our clients, our colleagues and our communities.",
//     },
//   ];
//   return (
//     <div className=" mx-auto">
//       <div className="md:max-w-[85%] 2xl:max-w-[1400px] py-10 mx-auto">
//         <h2 className="text-center text-2xl sm:text-[38px] font-light ">
//           Our "R.I.S.E." core values drive our vision and success
//         </h2>
//         <div className="mx-auto md:max-w-[80%] gap-x-12 min-h-[600px] flex py-10 flex-col items-center">
//           {data.map((el, index) => {
//             return (
//               <div
//                 key={index}
//                 className="my-4 h-[160px] w-full flex justify-between"
//               >
//                 <img
//                   className="h-[130px] object-contain w-[20%]"
//                   src={el.img}
//                   alt={el.img}
//                 />
//                 <div className="w-[79%] ml-8  h-full">
//                   <h3 className="text-[38px] font-light">{el.title}</h3>
//                   <p className="text-[17px] font-light text-[#63666A]">
//                     {el.descripton}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//       <div className="w-full bg-[#EEEEEE]">
//         <div className="md:max-w-[85%] 2xl:max-w-[1400px] min-h-[400px] py-18 mx-auto">
//           <h3 className="text-[41px] font-light text-center leading-12 mainColor">
//             “At Viscadia our core values drive the success of our clients,
//             colleagues, and community. This integrated and overarching approach
//             ensures that we are always aligned in our shared vision of success.”
//           </h3>

//           <h5 className="text-[22px] mt-10 text-center font-medium">
//             Satish K. Kauta
//           </h5>
//           <p className="text-[18px] text-center font-light">Founder & CEO</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SectionTwo;

import React from "react";

const SectionTwo = () => {
  return (
    <div className="mx-auto">
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] justify-center py-10 mx-auto">
        <h2 className="text-center text-2xl sm:text-[38px] font-light ">
          Our "R.I.S.E." core values drive our vision and success
        </h2>

        <div className="mx-auto md:max-w-[82%] justify-center gap-x-12 min-h-[600px] flex py-10 flex-col items-center">
          <div className="my-4 h-[160px] sm:mt-0 mt-14 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/Resilience.svg"
              alt="Resilience"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[79%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left ml-8 sm:ml-6 sm:text-[38px] pb-3 font-light">
                Resilience
              </h3>
              <p className="sm:text-[17px] text-sm  text-left font-light ml-0 sm:ml-6 text-[#63666A]">
                We work as a team and rise to the challenge, whether it’s for a
                client, a colleague, or our{" "}
                <span className="inline sm:block"> communities.</span>
              </p>
            </div>
          </div>

          <div className="my-4 h-[160px] sm:mt-0 mt-40 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/Innovation.svg"
              alt="Innovation"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[79%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left ml-8 sm:ml-6 sm:text-[38px] pb-3 font-light">
                Innovation
              </h3>
              <p className="sm:text-[16px] lg:w-[670px] text-sm  text-left font-light ml-0 sm:ml-6 text-[#63666A]">
                We push ourselves to deliver new and innovative methodologies to
                provide the best solutions for our clients and for communities
                fighting health and educational disparities around the world.
              </p>
            </div>
          </div>

          <div className="my-4 h-[160px] sm:mt-0 mt-40 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/shared-success.svg"
              alt="Shared Success"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[79%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left ml-8 sm:ml-6 sm:text-[38px] pb-3 font-light">
                Shared Success
              </h3>
              <p className="sm:text-[16px] lg:w-[670px] text-sm text-left font-light ml-0 sm:ml-6 text-[#63666A]">
                Driving success for our clients is the most important benchmark
                of performance. We celebrate{" "}
                <span className="inline">
                  our colleagues’ success and share our time, talents and
                  financial resources with charitable organizations that serve
                  our communities.
                </span>
              </p>
            </div>
          </div>

          <div className="my-4 h-[160px] sm:mt-0 mt-40 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/Excellence.svg"
              alt="Excellence"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[79%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left ml-8 sm:ml-6 sm:text-[38px] pb-3 font-light">
                Excellence
              </h3>
              <p className="sm:text-[16px] lg:w-[680px] text-sm text-left font-light ml-0 sm:ml-6 text-[#63666A]">
                We are servant leaders at our core. We raise the bar for
                excellence in all that we do for our clients, our colleagues and
                our communities.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#EEEEEE]">
        <div className="md:max-w-[85%] sm:px-0 px-2 2xl:max-w-[1400px] h-full sm:min-h-[400px] py-7 sm:py-18 mx-auto">
          <h3 className="text-base md:text-[40px] font-light text-center sm:leading-12 mainColor">
            “At Viscadia our core values drive the success of our clients,
            colleagues, and community. This integrated and overarching approach
            ensures that we are always aligned in our shared vision of success.”
          </h3>

          <h5 className="text-[22px] mt-10 text-center font-medium">
            Satish K. Kauta
          </h5>
          <p className="text-[18px] text-center font-light">Founder & CEO</p>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
