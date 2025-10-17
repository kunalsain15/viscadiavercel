import Link from "next/link";
import React from "react";

const RenderSectionsAlternateTwo = ({ data, colorType = 1 }) => {
  return (
    <>
      {data.map((el, indx) => {
        return (
          <div
            key={indx}
            className={`px-2 w-full ${
              indx % 2 === colorType ? "bg-stone-300" : "bg-white"
            }`}
          >
            <div
              className={`lg:h-[450px] gap-7 xl:py-0 py-3 xl:max-w-[85%] md:flex justify-between ${
                indx % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }  2xl:max-w-[1400px] mx-auto`}
            >
              <div
                className={`md:h-full xl:py-0 py-3 md:w-[50%] lg:w-[70%] flex  items-center ${
                  indx % 2 === 0 ? "justify-start" : "justify-center"
                }`}
              >
                <img
                  className="lg:h-[80%] object-cover"
                  src={el?.img}
                  alt={el?.img}
                />
              </div>
              <div className="md:h-full space-y- md:w-[50%] lg:w-[70%] flex flex-col justify-center">
                <h3 className="text-2xl lg:text-[48px] text-black font-light leading-tight">
                  {el?.title}
                </h3>
                <p className="text-[24px] font-light">{el?.subTitle}</p>
                <p className="text-[17px] font-light mt-8 opacity-80">
                  {el?.description}
                </p>
                <Link
                  href={el?.link}
                  className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2"
                >
                  LEARN MORE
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
