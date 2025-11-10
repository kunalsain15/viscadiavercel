import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#F0F6FB] sm:mt-0 mt-8 sm:py-0 py-3">
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-full xl:px-0 px-3 philosphy xl:max-w-[80%] 2xl:max-w-[1350px]  mx-auto">
          <div className="w-full  px-2 xl:py-0 pt-4 pb-4 xl:min-h-[500px] flex flex-col justify-center">
            <h2 className="text-[18px] sm:text-[35px] font-light sm:leading-[35px]">
              Your Trusted Partner Every Step of the Way
            </h2>
            <p className="sm:mt-8 mt-4 text-[15px] text-[#63666A] sm:text-[19px]  font-light">
              As your trusted partner throughout your forecasting journey,
              Viscadia excels in identifying assets, predicting market shifts,
              and facilitating swift decision-making in M&A scenarios. With our
              cross-functional collaboration and support, you can maneuver
              effortlessly through unforgiving timelines, staying one step ahead
              of your competition with unwavering confidence.
            </p>
          </div>
          <div className="w-full 2xl:w-full xl:min-h-[500px] flex items-center">
            <img
              src="./homePageSubPagesImg/CycleSupport0724-681x363.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="md:max-w-[79%] sm:px-0 px-3 2xl:max-w-[1350px] philosphy md:min-h-[100px] mx-auto py-9 sm:py-12">
        <p className="text-base sm:text-[20px] font-light">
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
