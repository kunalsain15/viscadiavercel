import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="bg-[#F0F6FB] sm:mt-0 mt-2 sm:py-0 py-3">
        <div className="flex flex-wrap max-w-full py-4 sm:py-8 lg:py-14 2xl:py-18 xl:px-0 px-3 md:max-w-[81%] 2xl:max-w-[1400px] mx-auto">
          <div className="w-full lg:w-[45%]   flex flex-col justify-center">
            <h2 className="text-[18px] sm:text-[32px] font-light sm:leading-[35px]">
              Transcending the Boundaries of Forecasting with Clarity
            </h2>
            <p className="sm:mt-8 mt-4 text-[15px] text-[#63666A] sm:text-[19px] font-light">
              Embark on a global journey with Viscadia, where we excel in
              providing specialized life sciences forecasting solutions across
              diverse regions and markets. Our extensive reach and understanding
              of the global landscape enable us to deliver tailored insights
              that transcend borders and drive success on an international
              scale.
            </p>
          </div>

          <div className="w-full lg:w-[55%]  flex justify-center lg:justify-end order-2 lg:order-2">
            <img
              src="./homePageSubPagesImg/ModelsPlatforms0724-681x363.png"
              alt="Forecasting illustration"
              className="w-full max-w-md lg:max-w-[540px] 2xl:max-w-full object-contain"
            />
          </div>
        </div>
      </div>
      <div className="md:max-w-[80%] sm:px-0 px-3 2xl:max-w-[1400px] md:min-h-[100px] mx-auto py-7 sm:py-12">
        <p className="text-base sm:text-xl lg:text-[24px] font-light">
          At Viscadia, our expertise extends beyond general forecasting as we
          also possess deep-rooted knowledge in several therapeutic areas. Our
          team of seasoned specialists, with an average of 20 years of
          experience, bring unmatched therapeutic expertise to the table. This
          enables us to offer refined and customized forecasting solutions that
          cater specifically to your unique therapeutic needs.
        </p>
      </div>
    </div>
  );
};

export default SectionTwo;
