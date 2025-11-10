import Link from "next/link";
import React from "react";

const RenderSectionsAlternate = () => {
  return (
    <>
      <div className="w-full bg-white sm:mt-0 mt-5 sm:px-0 px-4">
        <div className="md:h-[450px] md:max-w-[78%] md:gap-28 sm:flex justify-between philosphy flex-row 2xl:max-w-[1250px] mx-auto">
          <div className="md:h-full md:w-[50%] flex items-center justify-start">
            <img
              className="h-[330px] object-cover"
              src="./charityWater/charitywater.png"
              alt="charity-water"
            />
          </div>
          <div className="md:h-full space-y-2 sm:mt-0 mt-4 md:w-[58%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[38px] font-light">
              charity: water
            </h3>
            <p className="text-[24px] leading-7 font-light">
              663 million people around the world live without clean water.
            </p>
            <p className="text-[17px]  text-[#63666A] font-light mt-4 ">
              Clean water changes everything. Viscadia is proud to partner with
              charity: water to help provide clean and safe drinking water to
              people in developing nations.
            </p>
            <Link
              href="/charity-water"
              className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>
      <div className="w-full bg-[#DFDFDF] sm:mt-0 mt-5  sm:pt-0 pt-5 sm:px-0 px-4">
        <div className="md:h-[450px] md:max-w-[78%] sm:flex justify-between  philosphy flex-row-reverse 2xl:max-w-[1250px] mx-auto">
          <div className="md:h-full md:w-[50%] flex items-center justify-center">
            <img
              className="sm:px-14 px-0 bg-center object-cover"
              src="./charityWater/viscadia-impact.png"
              alt="viscadia-volunteers"
            />
          </div>
          <div className="md:h-full  sm:pb-0 pb-4 sm:space-y-3 space-y-4 sm:mt-0 mt-4 md:w-[49%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[38px] font-light">
              Viscadia Volunteers
            </h3>
            <p className="text-[22px]  text-black font-light ">
              Our colleagues donate their time and energy to a <br /> number of
              worthwhile causes.
            </p>
            <p className="text-[17px]  text-[#63666A] font-light">
              Our commitment to excellence includes being a servant-leader in{" "}
              our communities.
            </p>
            <Link
              href="/viscadia-volunteers"
              className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default RenderSectionsAlternate;
