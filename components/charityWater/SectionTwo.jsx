import React from "react";

const SectionTwo = () => {
  return (
    <div>
      <div className="md:h-[250px] py-18 bg-stone-100 text-center mx-auto">
        <h3 className="text-[29px] leading-[32px] mainColor font-light text-center">
          Forecasting is complex, but sometimes the answer is clear right from
          the start:
        </h3>
        <h3 className="text-[35px] mt-3 mainColor font-light text-center">
          our communities need our support.
        </h3>
      </div>
      <div className="mx-auto md:max-w-[85%] 2xl:max-w-[1400px] py-20">
        <div className="md:min-h-[450px] flex justify-between">
          <div className="md:h-full md:w-[50%] flex  items-center">
            <img
              className="h-[350px] object-cover"
              src="https://viscadia.com/wp-content/uploads/2023/06/Charity-Water-Family-on-Road-1.webp"
            />
          </div>
          <div className="md:h-full md:w-[50%] flex flex-col justify-center">
            <h3 className="text-[40px] font-light">charity: water</h3>
            <p className="text-[24px] font-light">
              663 million people around the world live without clean water.
            </p>
            <p className="text-[17px] font-light mt-8 opacity-80">
              Clean water changes everything. Viscadia is proud to partner with
              charity: water to help provide clean and safe drinking water to
              people in developing nations.
            </p>
            <p className="text-[17px] font-light mt-3 opacity-80">
              Nearly 1 in 10 people worldwide, or twice the population of the
              United States, don’t have access to clean water. The majority live
              in isolated rural areas and spend hours every day walking to
              collect water for their families. This keeps children from
              attending school, parents from earning a living, and communities
              from thriving.
            </p>
            <p className="text-[17px] font-light mt-3 opacity-80">
              Giving a community access to clean water can change just about
              everything. It can improve health, increase access to food, grow
              local economies, and help kids spend more time in school.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
