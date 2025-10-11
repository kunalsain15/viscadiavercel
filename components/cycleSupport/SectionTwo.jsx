import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#d3f5ff67]">
        <div className="md:max-w-[85%] 2xl:max-w-[1400px] flex mx-auto">
          <div className="w-[45%] min-h-[500px] flex flex-col justify-center">
            <h2 className="text-[35px] font-light leading-[35px]">
             Your Trusted Partner Every Step of the Way
            </h2>
            <p className="mt-8 text-[19px] font-light">
             As your trusted partner throughout your forecasting journey, Viscadia excels in identifying assets, predicting market shifts, and facilitating swift decision-making in M&A scenarios. With our cross-functional collaboration and support, you can maneuver effortlessly through unforgiving timelines, staying one step ahead of your competition with unwavering confidence.
            </p>
          </div>
          <div className="w-[55%] min-h-[500px] flex items-center">
            <img
              src="./homePageSubPagesImg/CycleSupport0724-681x363.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] min-h-[100px] mx-auto py-12">
        <p className="text-[23px] font-light">
       At Viscadia, our team of specialists goes above and beyond to help you create and fulfill a seamless forecasting process that aligns with your global objectives. We understand the challenges of integrating global forecasts and leading a forecast process across the enterprise, and that’s why our dynamic cycle support is designed to empower you with adaptability as a non-negotiable asset.
        </p>
      </div>
    </div>
  );
};

export default SectionTwo;
