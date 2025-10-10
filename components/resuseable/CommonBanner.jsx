"use client";
import React from "react";

const CommonBanner = () => {
  return (
    <div>
      <div
        className="leaderhsipcommonbanner sm:h-[510px] h-[400px] w-full bg-black relative text-white bg-cover bg-no-repeat bg-center"
        style={{
          backgroundImage: 'url("./casestudies/test.png")',
          backgroundPosition: "center",
        }}
      >
        <div className="h-full w-full absolute  top-0 left-0 z-10">
          <div className="2xl:max-w-[1425px] space-y-1 flex mt-8 justify-center md:max-w-[83%] items-start h-full flex-col mx-auto px-6">
            <h2 className="text-2xl md:text-[30px] font-light">Leadership</h2>
            <h3 className="text-white font-light mt-2 sm:leading-12 text-2xl sm:text-4xl md:text-[50px] sm:max-w-[65%]   ">
              Providing deep therapeutic, industry, and analytical expertise
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonBanner;
