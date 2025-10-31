import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#d3f5ff67]  sm:mt-0 mt-8 sm:py-0 py-3">
        <div className="bg-[#F0F6FB] sm:mt-0 mt-8 sm:py-0 py-3">
          <div className="flex  max-w-full  px-3 xl:max-w-[85%] 2xl:max-w-[1400px] mx-auto items-center gap-8 lg:gap-7">
            <div className="w-full lg:w-[50%] xl:py-0 pt-4 pb-6 xl:min-h-[500px] flex flex-col justify-center order-1 lg:order-1">
              <h2 className="text-[18px] sm:text-[35px] font-light sm:leading-[35px]">
                Research That Asks the Right Questions, Drives the Best
                Forecasts
              </h2>
              <p className="sm:mt-8 mt-4 text-[15px] text-[#63666A] sm:text-[19px] font-light">
                Predicting demand for pipeline assets and in-market brands is a
                core focus at Viscadia. As forecasting specialists you can be
                sure our demand studies are designed with the forecast in mind.
                Viscadia combines decades of experience designing and building
                custom forecast models with market-leading demand study
                methodologies to accurately predict future performance. Our
                demand research asks the right questions to frame the business
                case and drive the forecast, empowering you with clarity and
                confidence in forecasting to support your critical strategic
                decisions.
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
      </div>
      <div className="md:max-w-[85%] sm:px-0 px-3 2xl:max-w-[1400px] md:min-h-[100px] mx-auto py-9 sm:py-12">
        <p className="text-base sm:text-[23px] font-light">
          With a deep understanding of 65+ therapy areas and extensive
          experience across 40+ global markets, we provide custom solutions that
          navigate regional complexities and optimize demand research for
          success.
        </p>
      </div>
    </div>
  );
};

export default SectionTwo;
