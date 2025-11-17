import Link from "next/link";
import React from "react";

const RenderSectionsAlternate = () => {
  return (
    <>
      <div className="w-full bg-[#EEEEEE]  py-4">
        <div className="md:h-[450px] 2xl:h-[510px] sm:py-[50px] py-[14px] banner1293aboutforcasting  md:max-w-[80%] md:flex justify-between flex-row 2xl:max-w-[1850px] mx-auto">
          <div className="md:h-full md:w-[50%] flex items-center justify-start">
            <img
              className="sm:h-[330px] 2xl:h-[400px] object-cover"
              src="./Shruti-Pulkit-Anindya_Edited-2048x1356-1-1-768x509.webp"
              alt="charity-water"
            />
          </div>
          <div className="md:h-full space-y-3 sm:py-3 sm:mt-0 mt-2  md:w-[44%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[38px] sm:mt-0 mt-4 font-light">
              Core Values
            </h3>
            <p className="text-[24px] font-light">The ideals that drive us</p>
            <p className="text-[18px]  text-[#4E4E4E] font-light ">
              We are deeply committed to a vision of shared growth and success
              for our clients, colleagues and communities.
            </p>
            <Link
              href="/core-values"
              className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full bg-white">
        <div className="md:h-[450px] 2xl:h-[510px] sm:py-[35px] py-[35px] banner1293aboutforcasting  md:max-w-[80%] md:flex justify-between flex-row 2xl:max-w-[1150px] mx-auto">
          <div className="md:h-full  space-y-3  md:w-[49%] flex flex-col justify-center">
            <div className="block  md:hidden md:h-full leadershpaboutone md:w-[60%] items-center justify-center">
              <img
                className="sm:px-10 2xl:px-0  2xl:h-[400px] forwardthinking bg-center object-cover"
                src="./viscadia-leadership-1-1-768x510.webp"
                alt="viscadia-volunteers"
              />
            </div>

            <h3 className="text-2xl sm:mt-0 mt-4 sm:text-[38px] font-light">
              Leadership
            </h3>

            <p className="text-[22px] w-[100%] sm:text-[24px] managemetnteam font-light">
              Our dedicated, experienced management team
            </p>
            <p className="text-[16px] text-[#63666A] font-light  ">
              We deliver a forward-thinking approach to precision{" "}
              <span className="hidden md:inline">
                <br />
              </span>{" "}
              forecasting, guided by deep expertise.
            </p>
            <Link
              href="/leadership"
              className="mt-4  mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
            >
              LEARN MORE
            </Link>
          </div>
          <div className="hidden md:flex md:h-full leadershpabouttwo  md:w-[60%] items-center justify-center">
            <img
              className="sm:px-10 sm:h-[330px]  2xl:h-[400px] object-cover forwardthinking bg-center"
              src="./viscadia-leadership-1-1-768x510.webp"
              alt="viscadia-volunteers"
            />
          </div>
        </div>
      </div>

      <div className="w-full bg-[#DFDFDF]  sm:py-[50px] py-[32px]">
        <div className="md:h-[450px] 2xl:h-[510px]  py-[7px] banner1293aboutforcasting md:max-w-[80%]   sm:flex justify-between  2xl:max-w-[1150px] mx-auto">
          <div className="md:h-full md:w-[50%] flex items-center justify-start">
            <img
              className="sm:h-[330px] 2xl:h-[400px] object-cover"
              src="./Anjali-Group-2048x1536-1-1-768x509.webp"
              alt="charity-water"
            />
          </div>
          <div className="md:h-full space-y-3 sm:py-3 sm:mt-0 mt-2  md:w-[44%] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-[38px] sm:mt-0 mt-4 font-light">
              Social Impact
            </h3>
            <p className="text-[24px] font-light">
              Making an impact in vulnerable communities
            </p>
            <p className="text-[18px]  text-[#4E4E4E] font-light ">
              We are dedicated to supporting innovative solutions to deep health
              and educational disparities in our local communities and around
              the world.
            </p>
            <Link
              href="/social-impact"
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
