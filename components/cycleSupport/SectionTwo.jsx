import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#F0F6FB]  sm:py-0 py-3">
        <div className="flex flex-wrap max-w-full py-4 sm:py-8 lg:py-14 2xl:py-18 xl:px-0 px-3 md:max-w-[81%] 2xl:max-w-[1400px] mx-auto">
          <div className="w-full lg:w-[45%]   flex flex-col justify-center">
            <h2 className="text-[18px] sm:text-[36px] font-light sm:leading-[35px]">
              Your Trusted Partner Every Step of the Way
            </h2>
            <p className="sm:mt-5 mt-4 text-[15px] text-[#63666A] sm:text-[19px] font-light">
              As your trusted partner throughout your forecasting journey,
              Viscadia excels in identifying assets, predicting market shifts,
              and facilitating swift decision-making in M&A scenarios. With our
              cross-functional collaboration and support, you can maneuver
              effortlessly through unforgiving timelines, staying one step ahead
              of your competition with unwavering confidence.
            </p>
          </div>
          <div className="w-full lg:w-[55%]  flex justify-center lg:justify-end order-2 lg:order-2">
            <img
              src="./homePageSubPagesImg/CycleSupport0724-681x363.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="md:max-w-[80%] sm:px-0 px-3 2xl:max-w-[1400px] md:min-h-[100px] mx-auto py-7 sm:py-12">
        <p className="text-base sm:text-xl lg:text-[24px] font-light">
          At Viscadia, our team of specialists goes above and beyond to help you
          create and fulfill a seamless forecasting process that aligns with
          your global objectives. We understand the challenges of integrating
          global forecasts and leading a forecast process across the enterprise,
          and that’s why our dynamic cycle support is designed to empower you
          with adaptability as a non-negotiable asset.
        </p>
      </div>
    </div>
  );
};

export default SectionTwo;
