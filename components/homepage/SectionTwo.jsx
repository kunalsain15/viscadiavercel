import Link from "next/link";
import React from "react";

const SectionTwo = () => {
  return (
    <div className="md:h-[550px] sm:px-0 px-3 h-[500px] bg-white py-8 2xl:max-w-[1400px] md:max-w-[80%] mx-auto">
      <div className="md:max-w-[100%] mx-auto">
        <h3 className="text-xl sm:text-[38px] font-light text-center max-w-[90%] sm:max-w-[100%] sm:leading-[46px] mx-auto text-black">
          Viscadia forecasting services empower life sciences companies with
          invaluable insight, revenue guidance, and confidence to make
          decisions.
        </h3>
      </div>
      <div className="flex flex-wrap justify-center gap-3 mt-7  mx-auto">
        <div className="h-[250px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
          <div className="flex justify-center items-center flex-col">
            <img
              className="h-[80px] w-[80px] object-cover"
              src="./homeAssets/Market-Research-Icon.png"
              alt=""
            />
            <p className="text-center text-[23px] font-light mt-2">
              Life Sciences Market Research
            </p>
          </div>
          <Link
            href={"/market-research"}
            className="mainBg border-0 sm:mt-0 mt-6 w-[150px] h-[40px] flex justify-center items-center"
          >
            LEARN MORE
          </Link>
        </div>
        <div className="h-[250px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
          <div className="flex justify-center items-center flex-col">
            <img
              className="h-[80px] w-[80px] object-cover"
              src="./homeAssets/Platform-and-Modeling-Icon.png"
              alt=""
            />
            <p className="text-center text-[23px] font-light mt-2">
              Forecasting Models & <br />
              Platforms
            </p>
          </div>
          <Link
            href={"/models-and-platforms"}
            className="mainBg border-0 sm:mt-0 mt-6 w-[150px] h-[40px] flex justify-center items-center"
          >
            LEARN MORE
          </Link>
        </div>
        <div className="h-[250px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
          <div className="flex justify-center items-center flex-col">
            <img
              className="h-[80px] w-[80px] object-cover"
              src="./homeAssets/Cycle-Suppost-Icon.png"
              alt=""
            />
            <p className="text-center text-[23px] font-light mt-2">
              Strategic Lifecycle Support
            </p>
          </div>
          <Link
            href={"/cycle-support"}
            className="mainBg border-0 sm:mt-0 mt-6  w-[150px] h-[40px] flex justify-center items-center"
          >
            LEARN MORE
          </Link>
        </div>
      </div>
      <div className="border-b-[1px] border-b-black my-0 sm:my-25"></div>
    </div>
  );
};

export default SectionTwo;
