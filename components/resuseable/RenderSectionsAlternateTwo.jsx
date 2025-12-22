import Link from "next/link";
import React from "react";

const RenderSectionsAlternateTwo = ({ data, colorType = 1 }) => {
  return (
    <>
      {data.map((el, indx) => {
        return (
          <div
            key={indx}
            className={`sm:px-2 px-4  w-full ${
              indx % 2 === colorType ? "bg-[#E7E7E7]" : "bg-white"
            }`}
          >
            <div
              className={`lg:h-[450px] gap-10 2xl:gap-0 mt-3 sm:mt-9 sm:mb-9 2xl:mt-14 xl:py-0 py-3 xl:max-w-[80%] 2xl:max-w-[1400px] mx-auto md:flex justify-between ${
                indx % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }  2xl:max-w-[1200px] mx-auto`}
            >
              <div
                className={`md:h-full xl:py-0 py-3 md:w-[50%] lg:w-[70%] flex  items-center ${
                  indx % 2 === 0 ? "justify-start" : "justify-center"
                }`}
              >
                <img
                  className="lg:h-[80%] 2xl:h-[100%] object-cover"
                  src={el?.img}
                  alt={el?.img}
                />
              </div>
              <div className="md:h-full space-y-5 md:w-[50%] lg:w-[59%] flex flex-col justify-center">
                <h3 className="text-2xl lg:text-[38px] text-black font-light ">
                  {el?.title}
                </h3>
                <p className="text-[24px] leading-7 font-light">
                  {el?.subTitle}
                </p>
                <p className="text-[16px] font-light text-[#63666A]  ">
                  {el?.description}
                </p>
                <Link
                  href={el?.link}
                  className="mt-4 bg-[#BD302B] hover:bg-[#8B0E0A] text-white font-light tracking-[0.6px] rounded-none px-[22px] py-[12px] w-fit"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default RenderSectionsAlternateTwo;
