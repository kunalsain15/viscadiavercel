import React from "react";

const SectionTwo = () => {
  return (
    <div className="mx-auto">
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] justify-center pt-7 pb-11 sm:pb-6 sm:pt-[40px] mx-auto">
        <h2 className="text-center sm:px-0 px-3 text-2xl sm:text-[38px] text-black font-light   ">
          Our "R.I.S.E." core values drive our vision and success
        </h2>

        <div className="mx-auto sm:mt-0 mt-4 md:max-w-[60%] justify-center gap-x-12 min-h-[600px] flex py-6 flex-col items-center">
          <div className="my-4 lg:gap-16 h-[160px] sm:mt-0 gap-6 mt-14 w-full flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/Resilience.svg"
              alt="Resilience"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[95%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left  sm:text-[38px] pb-3 font-light">
                Resilience
              </h3>
              <p className="sm:text-[17px] text-sm  text-left font-light ml-0  text-[#63666A]">
                We work as a team and rise to the challenge, whether it’s for a
                client, a colleague, or our communities.
              </p>
            </div>
          </div>

          <div className="my-4 lg:gap-10 h-[160px] sm:mt-4 mt-40 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/Innovation.svg"
              alt="Innovation"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[89%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left sm:ml-9 sm:text-[38px] pb-3 font-light">
                Innovation
              </h3>
              <p className="sm:text-[16px] lg:w-[600px] text-sm  text-left font-light ml-0 sm:ml-9 text-[#63666A]">
                We push ourselves to deliver new and innovative methodologies to
                provide the best solutions for our clients and for communities
                fighting health and educational disparities around the world.
              </p>
            </div>
          </div>

          <div className="my-4 lg:gap-10 h-[160px] sm:mt-0 mt-40 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/shared-success.svg"
              alt="Shared Success"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[89%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left sm:ml-10 sm:text-[38px] pb-3 font-light">
                Shared Success
              </h3>
              <p className="sm:text-[16px] lg:w-[600px] text-sm  text-left font-light ml-0 sm:ml-10 text-[#63666A]">
                Driving success for our clients is the most important benchmark
                of performance. We celebrate our colleagues’ success and share
                our time, talents and financial resources with charitable
                organizations that serve our communities.
              </p>
            </div>
          </div>

          <div className="my-4 lg:gap-10 h-[160px] sm:mt-0 mt-40 w-full flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-between mx-auto">
            <img
              className="h-[130px] w-[50%] sm:w-[20%] object-contain mb-4 sm:mb-0"
              src="./coreValuesAssets/Excellence.svg"
              alt="Excellence"
            />
            <div className="w-full sm:px-0 px-6 sm:w-[89%]  ">
              <h3 className="text-2xl sm:mt-0 mt-6 text-center sm:text-left sm:ml-10 sm:text-[38px] pb-3 font-light">
                Excellence
              </h3>
              <p className="sm:text-[16px] lg:w-[600px] text-sm  text-left font-light ml-0 sm:ml-10 text-[#63666A]">
                We are servant leaders at our core. We raise the bar for
                excellence in all that we do for our clients, our colleagues and
                our communities.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#EEEEEE]">
        <div className="md:max-w-[84%] sm:px-0 px-2 2xl:max-w-[1400px] h-full  py-7 sm:py-14 mx-auto">
          <h3 className="text-[24px] sm:text-[38px] leading-9 2xl:leading-12 font-light text-center mainColor">
            “At Viscadia our core values drive the success of our clients,
            colleagues, and community. This integrated and overarching approach
            ensures that we are always aligned in our shared vision of success.”
          </h3>

          <h5 className="text-[22px] mt-10 text-center font-bold">
            Satish K. Kauta
          </h5>
          <p className="text-[18px] font-normal  text-center text-[#4E4E4E]">
            Founder & CEO
          </p>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
