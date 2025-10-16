import React from "react";

const DetailsSectionOne = ({ data }) => {
  return (
    <div>
      <div className="sm:h-[480px] w-full bg-black relative text-white">
        <img
          className="h-full w-full opacity-80"
          src="/caseStudiesAssets/detailsBg.png"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] md:max-w-[85%] flex justify-end h-[70%] flex-col mx-auto">
            <h2 className="md:text-[33px] font-extralight">Case Studies</h2>
            <h3 className=" text-[45px] leading-14 font-[300] max-w-[54%] ">
              {data?.urlTitle}
            </h3>
          </div>
        </div>
      </div>
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] mx-auto py-10">
        <div className="min-h-[360px] w-full shadow-lg flex gap-10">
          <div className="max-w-[400px] min-h-[100%]">
            <img
              className="h-full max-w-[400px] object-cover"
              src={data?.img}
              alt=""
            />
          </div>
          <div className="max-w-[calc(100%-550px)] min-h-[100%] flex flex-col justify-center">
            <h1 className="text-xl sm:text-[40px] leading-[40px] font-light">
              {data?.title}
            </h1>
            <div className="">
              {data?.texts?.map((el, index) => (
                <p
                  key={index}
                  className="text-[18px] mt-8 font-light text-stone-600 leading-[20px]"
                >
                  {el}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsSectionOne;
