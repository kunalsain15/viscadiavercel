import Link from "next/link";
import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="sm:h-[360px] h-[430px] bg-white py-8 2xl:max-w-[1400px] md:max-w-[98%] mx-auto">
        <div className="md:max-w-[100%] mx-auto">
          <h3 className="text-xl sm:text-[38px] px-2 font-light text-center max-w-[100%] sm:leading-[46px] mx-auto text-black">
            Viscadia forecasting services empower life sciences companies with{" "}
            <br />
            invaluable insight, revenue guidance, and confidence to make
            decisions.
          </h3>
        </div>
        <div className="flex sm:px-9 flex-wrap justify-center gap-3 mt-9  mx-auto">
          <div className="h-[210px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex justify-center items-center flex-col">
              <imgViscadia forecasting services empower life sciences companies withnpm run dev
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
              className="mainBg sm:mt-0 font-light mt-4 border-0  w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="h-[210px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
            <div className="flex justify-center items-center flex-col">
              <img
                className="h-[80px] w-[80px] object-cover"
                src="./homeAssets/Platform-and-Modeling-Icon.png"
                alt=""
              />
              <p className="text-center text-[23px] font-light mt-2">
                Forecasting Models & Platforms
              </p>
            </div>
            <Link
              href={"/models-and-platforms"}
              className="mainBg border-0 font-light mt-4 sm:mt-0 w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="h-[210px] w-full sm:w-[45%] md:w-[30%] items-center flex flex-col sm:justify-between">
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
              className="mainBg border-0 font-light mt-4 sm:mt-0 w-[140px] h-[40px] flex justify-center items-center"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
        <div className="2xl:max-w-[1400px] md:max-w-[88%] mt-2 sm:my-25 mx-auto">
          <div className="border-b-[1px] border-b-black "></div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
