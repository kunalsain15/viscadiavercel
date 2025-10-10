import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#d3f5ff67]">
        <div className="md:max-w-[85%] 2xl:max-w-[1400px] flex mx-auto">
          <div className="w-[45%] min-h-[500px] flex flex-col justify-center">
            <h2 className="text-[35px] font-light leading-[35px]">
             Research That Asks the Right Questions, Drives the Best Forecasts
            </h2>
            <p className="mt-8 text-[19px] font-light">
             Predicting demand for pipeline assets and in-market brands is a core focus at Viscadia. As forecasting specialists you can be sure our demand studies are designed with the forecast in mind. Viscadia combines decades of experience designing and building custom forecast models with market-leading demand study methodologies to accurately predict future performance. Our demand research asks the right questions to frame the business case and drive the forecast, empowering you with clarity and confidence in forecasting to support your critical strategic decisions.
            </p>
          </div>
          <div className="w-[55%] min-h-[500px] flex items-center">
            <img
              src="./homePageSubPagesImg/Section-2-Vector-384x384.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] min-h-[100px] mx-auto py-12">
        <p className="text-[23px] font-light">
        With a deep understanding of 65+ therapy areas and extensive experience across 40+ global markets, we provide custom solutions that navigate regional complexities and optimize demand research for success.
        </p>
      </div>
    </div>
  );
};

export default SectionTwo;
