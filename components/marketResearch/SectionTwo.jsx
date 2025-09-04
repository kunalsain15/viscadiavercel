import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#d3f5ff67]">
        <div className="md:max-w-[85%] 2xl:max-w-[1400px] flex mx-auto">
          <div className="w-[45%] min-h-[500px] flex flex-col justify-center">
            <h2 className="text-[35px] font-light leading-[35px]">
              Research that Asks the Optimal <br /> Questions
            </h2>
            <p className="mt-8 text-[19px] font-light">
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
          <div className="w-[55%] min-h-[500px] flex items-center">
            <img
              src="./homePageSubPagesImg/MarketResearch0724-1-681x363.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] min-h-[100px] mx-auto py-12">
        <p className="text-[23px] font-light">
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
