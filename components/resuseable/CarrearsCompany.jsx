import Link from "next/link";
import React from "react";

const CarrearsComapny = ({ data, colorType = 1 }) => {
  return (
    <>
      {data.map((el, indx) => {
        return (
          <div
            key={indx}
            className={`sm:px-2 px-4  w-full ${
              indx % 2 === colorType ? "bg-[#E7E7E7]" : "bg-[#E7E7E7]"
            }`}
          >
            <div
              className={`lg:h-[450px] gap-10 2xl:gap-18  mt-3 sm:mt-0 2xl:mt-14 lg:py-10 py-3 xl:max-w-[80%]  md:flex justify-between flex-row 2xl:max-w-[1400px] mx-auto`}
            >
              {/* CONTENT LEFT */}
              <div className="md:h-full space-y-5 md:w-[50%] lg:w-[59%] 2xl:w-[76%] flex flex-col justify-center">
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

              {/* IMAGE RIGHT */}
              <div
                className={`md:h-full xl:py-0 py-3 md:w-[50%] lg:w-[70%] flex items-center justify-end`}
              >
                <img
                  className="lg:h-[80%] 2xl:h-[100%] object-cover"
                  src={el?.img}
                  alt={el?.img}
                />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default CarrearsComapny;
