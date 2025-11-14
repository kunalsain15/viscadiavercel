// "use client";
// import Link from "next/link";
// import React, { useEffect, useRef, useState } from "react";
// import CountUp from "react-countup";

// const SectionFive = () => {
//   const statsData = [
//     {
//       value: 25,
//       suffix: "",
//       label: "DAYS",
//       description: "Rapidly delivered an in-depth commercial assessment",
//       btn: "READ MORE",
//       link: "/case-studies",
//     },
//     {
//       value: 15,
//       suffix: "",
//       label: "REGIONS",
//       description:
//         "Designed and built a global forecasting model for a complex oncology condition, cutting costs and timelines",
//       btn: "SEE HOW",
//       link: "/case-studies",
//     },
//     {
//       value: 50,
//       suffix: "%",
//       label: "IMPROVEMENT",
//       description:
//         "Innovative forecasting models for an on-market product cut MAPE (Mean Absolute Percentage Error) in half",
//       btn: "LEARN MORE",
//       link: "/case-studies",
//     },
//   ];

//   const [startCount, setStartCount] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setStartCount(true);
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     if (ref.current) observer.observe(ref.current);

//     return () => {
//       if (ref.current) observer.unobserve(ref.current);
//     };
//   }, []);

//   return (
//     <div className="bg-white pb-12 sm:pb-25 ">
//       <div className="2xl:max-w-[1900px] md:max-w-[87%] mx-auto sm:px-6 px-5">
//         <h2 className="sm:text-center text-left text-[22px] sm:text-[27px] sm:leading-[45px] font-light mb-10 sm:mb-[42px]">
//           Viscadia forecasting delivers value throughout each stage of the life
//           sciences product journey
//         </h2>
//         <div
//           ref={ref}
//           className="grid grid-cols-1 2xl:max-w-[1400px] mx-auto md:max-w-[93%] md:grid-cols-3 gap-14"
//         >
//           {statsData.map((item, i) => (
//             <div key={i} className="flex  flex-col">
//               {/* Animated number */}
//               <h3 className="text-[85px] font-[100] mainColor leading-[83px]">
//                 {startCount ? <CountUp end={item.value} duration={3} /> : 0}
//                 {item.suffix}
//               </h3>
//               <p className="uppercase mt-[10px] mb-5 text-[25px] font-light text-black">
//                 {item.label}
//               </p>
//               <div className="w-full bg-gray-300 h-[3px] my-1 sm:my-3"></div>
//               <p className="text-[16px] tracking-wide mt-4 text-[#4E4E4E] font-normal min-h-0 sm:py-0 py-0 sm:min-h-[80px] max-w-[90%] text-start">
//                 {item.description}
//               </p>
//               <Link
//                 href={item.link}
//                 className="sm:mt-4 mt-5 mainBg font-normal text-white w-[fit-content] text-[16px] px-5 py-2"
//               >
//                 {item.btn}
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SectionFive;

"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

const SectionFive = () => {
  const statsData = [
    {
      value: 25,
      suffix: "",
      label: "DAYS",
      description: "Rapidly delivered an in-depth commercial assessment",
      btn: "READ MORE",
      link: "/case-studies",
    },
    {
      value: 15,
      suffix: "",
      label: "REGIONS",
      description:
        "Designed and built a global forecasting model for a complex oncology condition, cutting costs and timelines",
      btn: "SEE HOW",
      link: "/case-studies",
    },
    {
      value: 50,
      suffix: "%",

      label: "IMPROVEMENT",
      description:
        "Innovative forecasting models for an on-market product cut MAPE (Mean Absolute Percentage Error) in half",
      btn: "LEARN MORE",
      link: "/case-studies",
    },
  ];

  const [startCount, setStartCount] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartCount(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div className="bg-white pb-12 sm:pb-18 ">
      <div className="2xl:max-w-[1100px] forecastinghome md:max-w-[83%] mx-auto sm:px-0 px-5">
        <h2 className="sm:text-center text-left text-[22px] sm:text-[24px] sm:leading-[45px] font-light mb-10 sm:mb-[35px]">
          Viscadia forecasting delivers value throughout each stage of the life
          sciences product journey
        </h2>
        <div
          ref={ref}
          className="grid grid-cols-1 2xl:max-w-[1300px] mx-auto md:max-w-[97%] md:grid-cols-3 gap-14"
        >
          {statsData.map((item, i) => (
            <div key={i} className="flex flex-col h-full justify-between">
              <h3 className="text-[85px] font-[100] mainColor leading-[83px]">
                {startCount ? <CountUp end={item.value} duration={3} /> : 0}
                {item.suffix}
              </h3>
              <p className="uppercase mt-[10px] mb-5 text-[25px] font-light text-black">
                {item.label}
              </p>
              <div className="w-full bg-gray-300 h-[3px] my-1 sm:my-0"></div>
              <p className="text-[16px] tracking-wide mt-4 text-[#4E4E4E] font-normal min-h-[100px] max-w-[90%] text-start">
                {item.description}
              </p>
              <Link
                href={item.link}
                className=" mainBg font-light text-white w-[fit-content] text-[16px] px-5 py-2"
              >
                {item.btn}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionFive;
