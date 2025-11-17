import Link from "next/link";
import React from "react";

const SectionTwo = () => {
  return (
    <>
      <div className=" md:max-w-[95%] mx-auto 2xl:max-w-[1500px] md:flex my-7 sm:my-10">
        <div className="md:w-[59%] min-h-[110px] sm:min-h-[180px] px-5">
          <h3 className="text-[#BD302B] sm:leading-8 analytical text-xl lg:text-[28px] font-light sm:font-normal">
            We help reduce the analytical burden and anxiety of developing,
            presenting and explaining forecasts to cross-disciplinary groups of
            key stakeholders.
          </h3>
        </div>
        <div className="md:w-[56%] sm:mt-0 mt-5 min-h-[180px] px-6">
          <p className="text-[16px] text-[#4E4E4E] font-light">
            We work collaboratively with your teams to identify and incorporate
            the most important drivers in your forecast. Once your custom model
            is designed and built, we provide ongoing technical, analytical, and
            strategic support. Each custom forecast platform is designed with
            scalable commercial and financial outputs to ensure seamless
            integration into internal planning and processes.
          </p>
        </div>
      </div>
      <div className="bg-white">
        <div className="bg-[#F1F1F1] mx-auto px-6">
          <div className="min-h-[390px] flex items-center bg-[#F1F1F1] py-10 sm:py-8 2xl:max-w-[1400px] md:max-w-[98%] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:space-y-0 space-y-4  mx-auto">
              <div className="h-[220px] sm:h-[210px] px-3 items-center flex flex-col justify-between">
                <div className="flex justify-center items-center flex-col">
                  <img
                    className="h-[80px] object-cover"
                    src="./expertiesPageImag/Forecasting-1.png"
                    alt=""
                  />
                  <p className="text-center text-[23px] font-light mt-2">
                    Forecasting Solutions
                  </p>
                  <p className="text-center text-[16px] font-light mt-2">
                    Accurate forecasting for critical business needs
                  </p>
                </div>
                <Link
                  href={"/forecasting-solutions"}
                  className="mainBg border-0 font-normal text-[16px]  w-[134px] h-[38px] flex justify-center items-center"
                >
                  LEARN MORE
                </Link>
              </div>
              <div className="h-[220px] sm:h-[210px] px-3 items-center flex flex-col justify-between">
                <div className="flex justify-center items-center flex-col">
                  <img
                    className="h-[80px]  object-cover"
                    src="./expertiesPageImag/Therapuetic-2.png"
                    alt=""
                  />
                  <p className="text-center text-[23px] font-light mt-2">
                    Therapeutic Areas
                  </p>
                  <p className="text-center text-[16px] font-light mt-2">
                    Expertise in a wide variety of complex conditions
                  </p>
                </div>
                <Link
                  href={"/therapeutic-areas"}
                  className="mainBg border-0 font-normal text-[16px]  w-[134px] h-[38px] flex justify-center items-center"
                >
                  LEARN MORE
                </Link>
              </div>
              <div className="h-[220px] sm:h-[210px] px-3 items-center flex flex-col justify-between">
                <div className="flex justify-center items-center flex-col">
                  <img
                    className="h-[80px]  object-cover"
                    src="./expertiesPageImag/Who-we-serve-1.png"
                    alt=""
                  />
                  <p className="text-center text-[23px] font-light mt-2">
                    Who We Serve
                  </p>
                  <p className="text-center text-[16px] font-light mt-2">
                    Our partners' success always comes first
                  </p>
                </div>
                <Link
                  href={"/who-we-serve"}
                  className="mainBg border-0 font-normal text-[16px]  w-[134px] h-[38px] flex justify-center items-center"
                >
                  LEARN MORE
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="sm:min-h-[220px] sm:py-0 py-7 sm:px-0 px-2 min-h-[280px] md:max-w-[85%] mx-auto 2xl:max-w-[1400px] flex flex-col justify-center items-center">
        <h3 className="text-[20px] sm:text-[28px] lg:text-[32px] font-light text-center leading-[39px]">
          Ensure your forecasts are comprehensive, dynamic, and clear.
          <br className="hidden md:block md:mt-2 mt-0" />
          Driving decisions one forecast at a time™.
        </h3>

        <Link
          href={"/contact-us"}
          className="mainBg border-0  w-[150px] h-[40px] flex justify-center items-center uppercase mt-8 font-normal"
        >
          Contact us
        </Link>
      </div>
    </>
  );
};

export default SectionTwo;
