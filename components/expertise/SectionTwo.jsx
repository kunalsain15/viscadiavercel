import Link from "next/link";
import React from "react";

const SectionTwo = () => {
  return (
    <>
      <div className="banner1293 md:max-w-[85%] mx-auto 2xl:max-w-[1400px] flex my-10">
        <div className="w-[50%] min-h-[200px] px-6">
          <h3 className="mainColor text-[33px] leading-[35px] font-light">
            We help reduce the analytical burden and anxiety of developing,
            presenting and explaining forecasts to cross-disciplinary groups of
            key stakeholders.
          </h3>
        </div>
        <div className="w-[50%] min-h-[200px] px-6">
          <p className="text-[19px] text-stone-500 font-light">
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
          <div className="min-h-[500px] flex items-center bg-[#F1F1F1] py-8 2xl:max-w-[1400px] md:max-w-[85%] mx-auto">
            <div className="grid grid-cols-3 gap-3 mt-7  mx-auto">
              <div className="h-[250px] px-3 items-center flex flex-col justify-between">
                <div className="flex justify-center items-center flex-col">
                  <img
                    className="h-[80px] w-[80px] object-cover"
                    src="./expertiesPageImag/Forecasting-1.png"
                    alt=""
                  />
                  <p className="text-center text-[23px] font-light mt-2">
                    Forecasting Solutions
                  </p>
                  <p className="text-center text-[18px] font-light mt-2">
                    Accurate forecasting for critical business needs
                  </p>
                </div>
                <Link
                  href={"/forecasting-solutions"}
                  className="mainBg border-0 font-light text-[14px]  w-[134px] h-[38px] flex justify-center items-center"
                >
                  LEARN MORE
                </Link>
              </div>
              <div className="h-[250px] px-3 items-center flex flex-col justify-between">
                <div className="flex justify-center items-center flex-col">
                  <img
                    className="h-[80px] w-[80px] object-cover"
                    src="./expertiesPageImag/Therapuetic-2.png"
                    alt=""
                  />
                  <p className="text-center text-[23px] font-light mt-2">
                    Therapeutic Areas
                  </p>
                  <p className="text-center text-[18px] font-light mt-2">
                    Expertise in a wide variety of complex conditions
                  </p>
                </div>
                <Link
                  href={"/models-and-platforms"}
                  className="mainBg border-0 font-light text-[14px]  w-[134px] h-[38px] flex justify-center items-center"
                >
                  LEARN MORE
                </Link>
              </div>
              <div className="h-[250px] px-3 items-center flex flex-col justify-between">
                <div className="flex justify-center items-center flex-col">
                  <img
                    className="h-[80px] w-[80px] object-cover"
                    src="./expertiesPageImag/Who-we-serve-1.png"
                    alt=""
                  />
                  <p className="text-center text-[23px] font-light mt-2">
                    Who We Serve
                  </p>
                  <p className="text-center text-[18px] font-light mt-2">
                    Our partners' success always comes first
                  </p>
                </div>
                <Link
                  href={"/who-we-serve"}
                  className="mainBg border-0 font-light text-[14px]  w-[134px] h-[38px] flex justify-center items-center"
                >
                  LEARN MORE
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="min-h-[400px] md:max-w-[85%] mx-auto 2xl:max-w-[1400px] flex flex-col justify-center items-center">
        <h3 className="text-[35px] font-light text-center leading-[39px]">
          Ensure your forecasts are comprehensive, dynamic, and clear. <br />
          Driving decisions one forecast at a time™.
        </h3>
        <Link
          href={"/contact-us"}
          className="mainBg border-0  w-[150px] h-[40px] flex justify-center items-center uppercase mt-8 font-light"
        >
          Contact us
        </Link>
      </div>
    </>
  );
};

export default SectionTwo;
