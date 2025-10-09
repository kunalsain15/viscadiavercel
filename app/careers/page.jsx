// "use client";
// import React, { useState, useEffect } from "react";
// import Career from "@/components/career/career";
// import Link from "next/link";
// import axios from "axios";

// const page = () => {
//   const [joblist, setJobList] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const response = await axios.get(
//           "http://192.168.0.193:4005/api/v1/career"
//         );
//         setJobList(response.data.data);
//         console.log("Fetched jobs:", response.data.data);
//       } catch (err) {
//         console.log("Error fetching job list:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchJobs();
//   }, []);

//   return (
//     <>
//       <div>
//         <div className="sm:h-[480px] h-[390px] w-full bg-black relative text-white">
//           <img
//             className="h-full bg-cover bg-center w-full opacity-40"
//             src="/lifeAtViscadia/vis_hero_interior_JOIN.gif"
//           />
//           <div className="h-full w-full md:px-0 px-4 absolute top-0 left-0 z-10">
//             <div className="2xl:max-w-[1400px] sm:px-0 px-4 md:max-w-[85%] flex justify-end h-[65%] flex-col mx-auto">
//               <h2 className="sm:text-[33px] text-[22px] font-extralight">
//                 Careers
//               </h2>
//               <h3 className="sm:text-[52px] text-[29px] sm:leading-14 leading-9 font-[300]">
//                 At Viscadia, our people are <br /> our brand
//               </h3>
//             </div>
//           </div>
//         </div>

//         <div className="absolute  sm:block hidden top-22 right-16">
//           <img
//             src="/careers/GPTW-25-1.png"
//             alt="Great Place to Work Certified"
//             className="w-24 h-auto sm:w-32"
//           />
//         </div>
//       </div>
//       <div className="bg-[#DfDfDf]">
//         <div className="xl:w-[1180px] w-full mx-auto px-4 sm:px-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-0 lg:gap-12 items-center">
//             <div className="space-y-6 md:pb-0 pb-7 order-2 lg:order-1">
//               <h2 className="text-2xl lg:text-[48px] text-black font-light leading-tight">
//                 Who We Are
//               </h2>
//               <div className="space-y-4">
//                 <p className="text-[#63666A] text-base font-light leading-relaxed">
//                   At Viscadia, we are passionate about delivering excellence at
//                   whatever we do.
//                 </p>
//                 <p className="text-[#63666A] text-base font-light leading-relaxed">
//                   We are resolute to work through challenges and create
//                   opportunities to learn and grow. As visionary leaders, we
//                   celebrate our past, embrace present, and are fueled by future.
//                 </p>
//               </div>
//             </div>
//             <div className="order-1 lg:order-2">
//               <Career
//                 className="w-full h-full rounded-lg"
//                 slides={[
//                   { img: "/careers/HRC09366.webp" },
//                   { img: "/careers/HRC09187.webp" },
//                   { img: "/careers/HRC09366.webp" },
//                 ]}
//               />
//             </div>
//           </div>
//         </div>
//         <div className="bg-white">
//           <div className="xl:w-[1180px] w-full mx-auto">
//             <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-center mx-auto">
//               <div className="flex text-left justify-center mb-0 xl:mb-30">
//                 <Career
//                   className="w-full h-full px-9"
//                   reverse={true}
//                   slides={[
//                     { img: "/careers/Sathish_1800x.webp" },
//                     { img: "/careers/HRC09260.webp" },
//                     { img: "/careers/HRC09011.webp" },
//                   ]}
//                 />
//               </div>

//               <div className="space-y-3 md:pb-0 pb-7 px-6 xl:px-16 text-left">
//                 <h2 className="text-2xl lg:text-[48px] text-black font-light">
//                   What Drives Us
//                 </h2>
//                 <p className="text-[#63666A] text-base font-light">
//                   At Viscadia, our effectiveness is driven by a clear vision,
//                   results-oriented management, and highly self-driven employees.
//                 </p>
//                 <p className="text-[#63666A] text-base font-light">
//                   We are committed to building long-lasting relationships with
//                   our clients by delivering unique solutions to their most
//                   complex challenges. With our worldwide presence, Viscadia is
//                   adept at combining state-of-the-art forecasting advances with
//                   deep market insights to produce consistently superior
//                   outcomes.
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className="bg-[#EEEEEE] xl:px-0 px-6 py-16">
//             <div className="xl:w-[1180px] w-full mx-auto">
//               <h2 className="text-[32px] text-black font-light">
//                 Career Opportunities
//               </h2>
//               <p className="text-[#63666A] text-[18px] font-light">
//                 We are looking for smart team workers with go-getter attitude to
//                 work in an intellectually stimulating <br /> ecosystem. Up for a
//                 challenge?
//               </p>
//             </div>

//             <div className="bg-[#EEEEEE] xl:w-[1180px] w-full mx-auto py-16">
//               {loading ? (
//                 <div className="flex justify-center items-center  h-[300px]">
//                   <img
//                     src="/__Iphone-spinner-1.gif"
//                     alt="Loading..."
//                     className="w-16 h-16 bg-transparent"
//                   />
//                 </div>
//               ) : joblist && joblist.length > 0 ? (
//                 <div className="mt-8 space-y-4">
//                   {joblist.map((job) => (
//                     <div
//                       key={job.id}
//                       className="flex items-center justify-between border-b pb-6 border-gray-300"
//                     >
//                       <span className="text-[#BD302B] text-[18px] font-light">
//                         {job.heading}
//                       </span>
//                       <Link href={`/job/${job.id}`}>
//                         <button className="bg-[#BD302B] hover:bg-red-800 cursor-pointer text-white text-[12px] font-light px-7 py-[10px]">
//                           APPLY NOW
//                         </button>
//                       </Link>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-center text-gray-600 mt-10">
//                   No job openings available at the moment.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default page;

"use client";
import React from "react";
// import CommonSwiperSection from "@/components/career/CommonSwiperSection";
import Career from "@/components/career/career";
import Link from "next/link";
const page = () => {
  const jobs = [
    {
      title: "Principal, Integrated Insights, United States",
      location: "United States",
      id: 1,
      link: "principal-integrated-insights-united-states",
    },
    {
      title: "Associate, Gurgaon, India",
      location: "Gurgaon, India",
      id: 2,
      link: "associate-gurgaon-india",
    },
    {
      title: "Associate Consultant, Gurgaon, India",
      location: "Gurgaon, India",
      id: 3,
      link: "associate-consultant-gurgaon-india",
    },
    {
      title: "Marketing Director, Arlington, VA, United States",
      location: "Arlington, VA, United States",
      id: 4,
      link: "marketing-director-arlington-va-united-states",
    },
    {
      title: "Finance Manager, Arlington, VA, United States",
      location: "Arlington, VA, United States",
      id: 5,
      link: "finance-manager-arlington-va-united-states",
    },
    {
      title: "HR & Admin Specialist, Gurgaon, India",
      location: "Gurgaon, India",
      id: 6,
      link: "hr-admin-specialist",
    },
  ];

  return (
    <>
      <div>
        <div className="sm:h-[480px] h-[390px]  w-full bg-black relative text-white">
          <img
            className="h-full bg-cover bg-center w-full opacity-40"
            src="/lifeAtViscadia/vis_hero_interior_JOIN.gif"
          />

          <div className="h-full w-full md:px-0 px-4 absolute top-0 left-0 z-10">
            <div className="2xl:max-w-[1400px] space-y-3  md:max-w-[80%] flex justify-end h-[70%] sm:h-[80%] flex-col mx-auto">
              <h2 className="sm:text-[33px] text-[22px] font-extralight">
                Careers
              </h2>
              <h3 className=" sm:text-[52px] text-[29px] sm:leading-14 leading-9 font-[300]">
                At Viscadia, our people are <br /> our brand
              </h3>
            </div>
          </div>
        </div>
        <div className="absolute sm:block hidden top-22 right-16 ">
          <img
            src="/careers/GPTW-25-1.png"
            alt="Great Place to Work Certified"
            className="w-24 h-auto sm:w-32"
          />
        </div>
      </div>

      <div className="bg-[#DfDfDf]">
        <div className="xl:w-[1180px] w-full mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 lg:gap-12 items-center">
            {/* Text Content - Left Side */}
            <div className="space-y-6 md:pb-0 pb-7 order-2 lg:order-1">
              <h2 className="text-2xl  lg:text-[48px] text-black font-light leading-tight">
                Who We Are
              </h2>
              <div className="space-y-4">
                <p className="text-[#63666A] text-base font-light leading-relaxed">
                  At Viscadia, we are passionate about delivering excellence at
                  whatever we do.
                </p>
                <p className="text-[#63666A] text-base font-light leading-relaxed">
                  We are resolute to work through challenges and create
                  opportunities to learn and grow. As visionary leaders, we
                  celebrate our past, embrace present, and are fueled by future.
                </p>
              </div>
            </div>

            {/* Image - Right Side */}
            <div className="order-1 lg:order-2">
              <Career
                className="w-full h-full rounded-lg"
                slides={[
                  {
                    img: "/careers/HRC09366.webp",
                  },
                  {
                    img: "/careers/HRC09187.webp",
                  },
                  {
                    img: "/careers/HRC09366.webp",
                  },
                ]}
              />
            </div>
          </div>
        </div>
        <div className="bg-white ">
          <div className="xl:w-[1180px] w-full mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2  items-center justify-center mx-auto">
              <div className="flex text-left justify-center mb-0 xl:mb-30 ">
                <Career
                  className="w-full h-full px-9"
                  reverse={true}
                  slides={[
                    { img: "/careers/Sathish_1800x.webp" },
                    {
                      img: "/careers/HRC09260.webp",
                    },
                    { img: "/careers/HRC09011.webp" },
                  ]}
                />
              </div>
              <div className="space-y-3 md:pb-0 pb-7 px-6 xl:px-16 text-left">
                <h2 className="text-2xl  lg:text-[48px] text-black font-light">
                  What Drives Us
                </h2>
                <p className="text-[#63666A] text-base font-light">
                  At Viscadia, our effectiveness is driven by a clear vision,
                  results
                  <br /> -oriented management, and highly self-driven employees.
                </p>
                <p className="text-[#63666A] text-base font-light">
                  We are committed to building long-lasting relationships with
                  our clients by delivering unique solutions to their most
                  complex challenges. With our worldwide presence, Viscadia is
                  adept at combining state-of-the-art forecasting advances with
                  deep market insights to produce consistently superior
                  outcomes.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#EEEEEE] xl:px-0 px-6  py-16">
            <div className=" xl:w-[1180px] w-full   mx-auto">
              <h2 className="text-[32px] text-black font-light">
                Career Opportunities
              </h2>
              <p className="text-[#63666A] text-[18px] font-light">
                We are looking for smart team workers with go-getter attitude to
                work in an intellectually stimulating <br /> ecosystem. Up for a
                challenge?
              </p>
            </div>
            <div className="bg-[#EEEEEE] xl:w-[1180px] w-full mx-auto py-16">
              <div className="mt-8 space-y-4">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between border-b pb-6 border-gray-300 "
                  >
                    <span className="text-[#BD302B] text-[18px] font-light">
                      {job.title}
                    </span>
                    <Link href={`/job/${job.link}`}>
                      <button className="bg-[#BD302B] hover:bg-red-800 cursor-pointer text-white text-[12px] font-light px-7 py-[10px]">
                        APPLY NOW
                      </button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
