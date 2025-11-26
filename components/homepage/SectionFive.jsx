"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

const SectionFive = () => {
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
    // <div className="bg-white pt-0 sm:mt-6 sm:mb-6 2xl:md:pt-10 sm:pb-18 ">
    <div className="bg-white lg:pt-15 lg:pb-26 pt-9 pb-9 sm:pt-8 sm:pb-18 ">
      <div className=" forecastinghome md:max-w-[83%] mx-auto sm:px-0 px-5">
        <h2 className="sm:text-center text-left text-[22px] sm:text-[38px] sm:leading-[45px] font-light mb-10 sm:mb-[60px]">
          Viscadia forecasting delivers value throughout each stage of the life
          sciences product journey
        </h2>

        <div
          ref={ref}
          className="grid grid-cols-1 2xl:max-w-[1300px] mx-auto md:max-w-[97%] md:grid-cols-3 gap-14"
        >
          {/* ==== BLOCK 1 ==== */}
          <div className="flex flex-col h-full justify-between">
            <h3 className="text-[83px] font-[100] mainColor leading-[83px]">
              {startCount ? <CountUp end={25} duration={3} /> : 0}
            </h3>
            <p className="uppercase mt-[7px] mb-3 text-[25px] font-light text-black">
              DAYS
            </p>
            <div className="w-full bg-gray-300 h-[3px] my-1 sm:my-0"></div>
            <p className="text-[16px] tracking-wide mt-4 text-black font-light min-h-[73px] sm:min-h-[90px] max-w-[90%] text-start">
              Rapidly delivered an in-depth commercial assessment
            </p>
            <Link
              href="/case-studies"
              className="mainBg font-light text-white w-[fit-content] text-[16px] px-5 py-2"
            >
              READ MORE
            </Link>
          </div>

          {/* ==== BLOCK 2 ==== */}
          <div className="flex flex-col h-full justify-between">
            <h3 className="text-[83px] font-[100] mainColor leading-[83px]">
              {startCount ? <CountUp end={15} duration={3} /> : 0}
            </h3>
            <p className="uppercase mt-[7px] mb-3 text-[25px] font-light text-black">
              REGIONS
            </p>
            <div className="w-full bg-gray-300 h-[3px] my-1 sm:my-0"></div>
            <p className="text-[16px] tracking-wide mt-4 text-black font-light min-h-[95px] max-w-[90%] text-start">
              Designed and built a global forecasting model for a complex
              oncology condition, cutting costs and timelines
            </p>
            <Link
              href="/case-studies"
              className="mainBg font-light text-white w-[fit-content] text-[16px] px-5 py-2"
            >
              SEE HOW
            </Link>
          </div>

          {/* ==== BLOCK 3 ==== */}
          <div className="flex flex-col h-full justify-between">
            <h3 className="text-[83px] font-[100] mainColor leading-[83px]">
              {startCount ? <CountUp end={50} duration={3} /> : 0}%
            </h3>
            <p className="uppercase mt-[7px] mb-3 text-[25px] font-light text-black">
              IMPROVEMENT
            </p>
            <div className="w-full bg-gray-300 h-[3px] my-1 sm:my-0"></div>
            <p className="text-[16px] tracking-wide mt-4 text-black font-light min-h-[95px] max-w-[90%] text-start">
              Innovative forecasting models for an on-market product cut MAPE
              (Mean Absolute Percentage Error) in half
            </p>
            <Link
              href="/case-studies"
              className="mainBg font-light text-white w-[fit-content] text-[16px] px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionFive;
