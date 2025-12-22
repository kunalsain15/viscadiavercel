import Link from "next/link";
import React from "react";

const SectionOne = () => {
  const forecastingData = [
    {
      img: "/forecastingSolutions/focastingone.png",
      title: "Market Research",
      desc: "Explore how customized and cross-functional market research drives confidence with stakeholders",
      link: "/market-research",
    },
    {
      img: "/forecastingSolutions/forecastingtwo.png",
      title: "Models and Platforms",
      desc: "Leverage precision forecast models and platforms to make critical decisions quickly and effectively, to meet and exceed your growth objectives",
      link: "/models-and-platforms",
    },
    {
      img: "/forecastingSolutions/forecastingthree.png",
      title: "Cycle Support",
      desc: "Optimize your decision-making with comprehensive cycle support - ensuring effective actions and clarity throughout the forecasting journey",
      link: "/cycle-support",
    },
  ];

  return (
    <div>
      <div className="sm:h-[470px] 2xl:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
        <img
          className="h-full w-full opacity-40"
          src="/forecastingSolutions/vis_hero_interior_EXPERTISE.gif"
        />
        {/* overlay text */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px]   banner1293forecasting max-w-[90%] md:max-w-[81%]  flex justify-end  lg:h-[75%]  flex-col mx-auto">
            <h2 className="text-[24px] md:text-[32px] font-light leading-14 ">
              Forecasting Solutions
            </h2>
            <h3 className="text-[32px] md:text-[40px] lg:text-[50px] lg:max-w-[55%] 2xl:max-w-[60%] leading-10 sm:leading-14 font-light">
              Accurate forecasting for critical business needs
            </h3>
          </div>
        </div>
      </div>

      <div className="bg-[#F1F1F1]">
        <div className="lg:min-h-[395px] px-2 xl:px-1 h-full xl:py-0 sm:py-6 py-7 md:max-w-[85%] mx-auto 2xl:max-w-[1200px] flex flex-col justify-center items-center">
          <h3 className="lg:text-[38px] text-[20px] text-[#BD2F2C] font-light sm:px-0 px-3 mainColor  lg:leading-[39px] text-center">
            Decades of pharmaceutical and biotechnology experience have taught
            us that forecasting models expose risks and opportunities.
          </h3>
          <p className=" lg:text-[30px] text-xl text-[#BE302C] sm:px-0 px-2 lg:leading-[34px] text-center mainColor font-light mt-5">
            Our forecasting platforms are carefully calibrated to support
            real-time scenario planning and "what-if" analyses by allowing
            cross-functional stakeholders to confidently characterize, compare
            and contrast scenarios based on variable inputs.
          </p>
        </div>
      </div>
      <div className=" mt-7 sm:mt-6 lg:mt-20 lg:mb-20">
        <h3 className="text-xl sm:text-[24px]  lg:text-[38px] text-black font-light text-center">
          Forecasting specialists for the life sciences industry
        </h3>
        <p className="text-[14px] sm:text-[16px]  sm:px-0 px-2 text-[#474748] font-light text-center mt-3 sm:mt-1">
          Providing critical overarching expertise across your cross-functional
          areas of need:
        </p>

        <div className="min-h-[400px] sm:min-h-[380px] flex items-center sm:mb-0 mb-5 py-3 lg:py-0 2xl:max-w-[1440px] md:max-w-[85%] mx-auto">
          <div className="grid w-full lg:space-y-0 space-y-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4 mx-auto">
            {forecastingData.map((item, index) => (
              <div
                key={index}
                className="px-3 items-center flex flex-col justify-center"
              >
                <div className="flex space-y-2 justify-center items-center flex-col">
                  <img
                    className="h-[80px] w-[80px] object-cover"
                    src={item.img}
                    alt={item.title}
                  />
                  <p className="text-center text-[26px] font-light">
                    {item.title}
                  </p>
                  <p className="text-center text-[16px] text-black font-light">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.link}
                  className="mainBg border-0 mt-8 lg:mt-9 font-light text-[14px] w-[145px] h-[40px] flex justify-center items-center"
                >
                  LEARN MORE
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
