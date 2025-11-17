import Link from "next/link";
import React from "react";

const RenderSectionsAlternate = () => {
  return (
    <>
      <div className="w-full bg-white lg:max-w-[86%] xl:max-w-[72%] 2xl:max-w-[1040px] mx-auto sm:mt-0 mt-8 mb-8 lg:px-0 px-4">
        <div className="lg:h-[450px] md:h-[400px] gap-16 lg:gap-28 md:flex justify-between philosphy flex-row ">
          <div className="md:h-full md:w-[50%] flex items-center justify-start">
            <img
              className="h-[290px] object-cover"
              src="./charityWater/charitywater.png"
              alt="charity-water"
            />
          </div>
          <div className="md:h-full space-y-2 sm:mt-0 mt-4 md:w-[58%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[25px] font-light">
              charity: water
            </h3>
            <p className="text-[21px] leading-7 mt-2 font-light">
              663 million people around the world live without clean water.
            </p>
            <p className="text-[18px]  text-[#63666A] font-light mt-4 ">
              Clean water changes everything. Viscadia is proud to partner with
              charity: water to help provide clean and safe drinking water to
              people in developing nations.
            </p>
            <Link
              href="/charity-water"
              className="mt-4 mainBg text-white w-[fit-content] font-normal text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>
      <div className="w-full bg-[#DFDFDF] sm:mt-0 mt-5   sm:pt-0 pt-5 lg:px-0 px-4">
        <div className="2xl:max-w-[1040px] mx-auto  lg:max-w-[86%] xl:max-w-[72%]">
          <div className="lg:h-[450px] md:h-[400px] gap-16 lg:gap-28 md:flex justify-between  philosphy flex-row-reverse ">
            <div className="md:h-full sm:mt-0 mt-4 md:w-[50%] flex items-center justify-center">
              <img
                className=" h-[290px] object-cover"
                src="./charityWater/viscadia-impact.png"
                alt="viscadia-volunteers"
              />
            </div>
            <div className="md:h-full  pb-7 sm:pb-0  sm:space-y-4 space-y-4 sm:mt-0 mt-4 md:w-[59%] flex flex-col justify-center">
              <h3 className="text-2xl sm:text-[25px] font-light">
                Viscadia Volunteers
              </h3>
              <p className="text-[21px] mt-1 text-black font-light ">
                Our colleagues donate their time and energy to a number of
                worthwhile causes.
              </p>
              <p className="text-[18px]  text-[#63666A] font-light">
                Our commitment to excellence includes being a servant-leader in{" "}
                our communities.
              </p>
              <Link
                href="/viscadia-volunteers"
                className="mt-4 mainBg text-white w-[fit-content] font-normal text-sm px-5 py-2"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RenderSectionsAlternate;
