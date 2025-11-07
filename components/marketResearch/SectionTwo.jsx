import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#F0F6FB] ">
        <div className="flex flex-wrap max-w-full xl:px-0 px-3 md:max-w-[79%] 2xl:max-w-[1400px] mx-auto">
          <div className="w-full lg:w-[45%] pt-4 pb-4 xl:min-h-[500px] flex flex-col justify-center">
            <h2 className="text-[18px] sm:text-[32px] font-light sm:leading-[35px]">
              Research that Asks the Optimal Questions
            </h2>
            <p className="sm:mt-8 mt-4 text-[15px] text-[#63666A] sm:text-[16px] font-light">
              Too often, forecasting-related market research is undertaken as a
              stand-alone endeavor without full consideration of forecast needs.
              Results from the conventional approach are predictable –
              misalignment between market research and forecasting contributes
              to inaccuracies and limits results. As forecasting specialists our
              market research solutions are designed with the end in mind – we
              ask the right questions to frame the business case and use those
              findings to drive the design of the forecast model.
            </p>
          </div>

          <div className="w-full lg:w-[55%] xl:min-h-[470px] flex justify-center lg:justify-end order-2 lg:order-2">
            <img
              src="./homePageSubPagesImg/Section-2-Vector-384x384.png"
              alt="Forecasting illustration"
              className="w-full max-w-md lg:max-w-[540px] object-contain"
            />
          </div>
        </div>
      </div>

      <div className="md:max-w-[80%] sm:px-0 px-3 2xl:max-w-[1400px] md:min-h-[100px] mx-auto py-9 sm:py-12">
        <p className="text-base sm:text-[19px] font-light">
          Viscadia has decades of experience conducting qualitative and
          quantitative market research across key global geographies (North
          America, Europe, Japan, China, Latin America) in over 65 therapeutic
          areas. With Viscadia, you can be sure market research will empower you
          with the insights to provide clarity and inspire confidence in your
          forecast.
        </p>
      </div>
    </div>
  );
};

export default SectionTwo;
