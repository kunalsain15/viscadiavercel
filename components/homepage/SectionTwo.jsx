import Link from "next/link";
import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="sm:h-[360px] h-[430px] bg-white py-[32px] sm:py-[28px] 2xl:max-w-[1400px] md:max-w-[98%] mx-auto">
        <div className="lg:max-w-[70%] mx-auto 2xl:max-w-[1400px]">
          <h3 className="text-xl md:text-[38px] px-3 sm:px-0 font-light text-center homeservice sm:leading-[45px] mx-auto text-black">
            Viscadia forecasting services empower life sciences companies with
            invaluable insight, revenue guidance, an confidence to make
            decisions.
          </h3>
        </div>
        <div className="flex sm:px-9 flex-wrap sm:space-y-0 space-y-3 justify-center gap-3 mt-10  mx-auto">
          <div className="sm:h-[193px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex   justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="./homeAssets/Market-Research-Icon.png"
                alt=""
              />
              <p className="text-center text-[24px] text-black font-light mt-5">
                Life Sciences Market Research
              </p>
            </div>
            <br />
            <Link
              href={"/market-research"}
              className="mainBg  font-light text-base border-0 sm:mt-5 mt-0 py-2 w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="sm:h-[193px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex   justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="./homeAssets/Platform-and-Modeling-Icon.png"
                alt=""
              />
              <p className="text-center text-[24px] text-black font-light mt-5">
                Forecasting Models & Platforms
              </p>
            </div>
            <br />
            <Link
              href={"/models-and-platforms"}
              className="mainBg  font-light text-base border-0 sm:mt-5 mt-0 py-2 w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="sm:h-[193px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex   justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="./homeAssets/Cycle-Suppost-Icon.png"
                alt=""
              />
              <p className="text-center text-[24px] text-black font-light  mt-5">
                Strategic Lifecycle Support
              </p>
            </div>
            <br />
            <Link
              href={"/cycle-support"}
              className="mainBg  font-light text-base border-0 sm:mt-5 mt-0 py-2 w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
        <div className="2xl:max-w-[1400px] md:max-w-[92%] my-[32px] sm:my-[150px] lg:my-[100px] mx-auto">
          <div className="border-b-[1px] border-b-black "></div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
