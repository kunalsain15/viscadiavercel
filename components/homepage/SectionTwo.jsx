import Link from "next/link";
import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="sm:h-[360px] h-[430px] bg-white py-[32px] sm:py-[50px] 2xl:max-w-[1400px] md:max-w-[98%] mx-auto">
        <div className="md:max-w-[100%] mx-auto">
          <h3 className="text-xl sm:text-[28px] px-2 sm:px-0 font-normal text-center homeservice sm:leading-[36px] mx-auto text-[#4E4E4E]">
            Viscadia forecasting services empower life sciences companies with
            invaluable insight, revenue guidance, and confidence to make
            decisions.
          </h3>
        </div>
        <div className="flex sm:px-9 flex-wrap sm:space-y-0 space-y-3 justify-center gap-3 mt-10  mx-auto">
          <div className="h-[193px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="./homeAssets/Market-Research-Icon.png"
                alt=""
              />
              <p className="text-center text-[20px] text-[#4E4E4E] font-normal mt-5">
                Life Sciences Market Research
              </p>
            </div>
            <Link
              href={"/market-research"}
              className="mainBg  font-normal text-base border-0 sm:mt-0 mt-4  w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="h-[193px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="./homeAssets/Platform-and-Modeling-Icon.png"
                alt=""
              />
              <p className="text-center text-[20px] text-[#4E4E4E] font-normal mt-5">
                Forecasting Models & Platforms
              </p>
            </div>
            <Link
              href={"/models-and-platforms"}
              className="mainBg border-0 font-normal text-base sm:mt-0 mt-4 w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="h-[193px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="./homeAssets/Cycle-Suppost-Icon.png"
                alt=""
              />
              <p className="text-center text-[20px] text-[#4E4E4E] font-normal  mt-5">
                Strategic Lifecycle Support
              </p>
            </div>
            <Link
              href={"/cycle-support"}
              className="mainBg border-0 font-normal text-base mt-4 sm:mt-0 w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
        <div className="2xl:max-w-[1400px] md:max-w-[92%] my-[32px] sm:my-[53px] mx-auto">
          <div className="border-b-[1px] border-b-black "></div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
