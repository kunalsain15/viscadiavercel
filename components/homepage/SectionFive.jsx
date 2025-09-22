"use client"
import Link from "next/link";
import React from "react";
import CountUp from "react-countup";

const SectionFive = () => {
  const stats = [
    {
      value: 25,
      suffix: "",
      label: "DAYS",
      description: "Rapidly delivered an in-depth commercial assessment",
      btn: "READ MORE",
      link : "/case-studies"
    },
    {
      value: 15,
      suffix: "",
      label: "REGIONS",
      description:
        "Designed and built a global forecasting model for a complex oncology condition, cutting costs and timelines",
      btn: "SEE HOW",
        link : "/case-studies"
    },
    {
      value: 50,
      suffix: "%",
      label: "IMPROVEMENT",
      description:
        "Innovative forecasting models for an on-market product cut MAPE (Mean Absolute Percentage Error) in half",
      btn: "LEARN MORE",
        link : "/case-studies"
    },
  ];

  return (
    <div className="bg-white pb-25">
      <div className="2xl:max-w-[1400px] md:max-w-[85%] mx-auto px-6">
        <h2 className="text-center text-[38px] leading-[45px] font-light mb-13">
          Viscadia forecasting services empower life sciences companies with invaluable insight, revenue guidance, and confidence to make decisions.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stats.map((item, i) => (
            <div key={i} className="flex flex-col">
              {/* Animated number */}
              <h3 className="text-[85px] font-[100] mainColor leading-[83px]">
                <CountUp end={item.value} duration={3} />{item.suffix}
              </h3>
              <p className="uppercase text-[26px] font-light text-gray-700">
                {item.label}
              </p>
              <div className="w-full bg-gray-300 h-[3px] my-3" ></div>
              <p className="text-[15px] text-gray-600 min-h-[80px] max-w-[90%] text-start">
                {item.description}
              </p>
              <Link href={item?.link} className="mt-4 mainBg text-white w-[fit-content] text-sm px-5 py-2">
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
