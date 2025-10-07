"use client";
import React from "react";

const CommonBanner = () => {
  return (
    <div>
      <div
        className="leaderhsipcommonbanner sm:h-[480px] h-[400px] w-full bg-black relative text-white bg-cover bg-no-repeat bg-center"
        style={{
          backgroundImage: 'url("./casestudies/test.png")',
          backgroundPosition: "center",
        }}
      >
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px]  flex mt-8 justify-center md:max-w-[85%] items-start h-full flex-col mx-auto px-6">
            <h2 className="text-2xl md:text-[33px] font-extralight">
              Leadership
            </h2>
            <h3 className="text-white font-light tracking-wide mt-2 text-2xl sm:text-4xl md:text-5xl sm:max-w-[65%]   ">
              Providing deep therapeutic, industry, and analytical expertise
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonBanner;
