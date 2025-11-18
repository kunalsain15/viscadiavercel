import React from "react";

const SectionThree = () => {
  const data = [
    {
      img: "./charityWater/Health-1.png",
      title: "HEALTH",
      text: "Access to clean water and basic sanitation can save around 16,000 lives every week.",
    },
    {
      img: "./charityWater/Time-1.png",
      title: "TIME",
      text: "In Africa alone, women spend 40 billion hours a year walking for water.",
    },
    {
      img: "./charityWater/Education-2.png",
      title: "EDUCATION",
      text: "Less time collecting water and better sanitation helps keep kids in school, especially girls.",
    },
    {
      img: "./charityWater/Empowering-Women-1.png",
      title: "EMPOWERING WOMEN",
      text: "When women and girls get their time back, they improve their lives, start businesses, and take charge of their own futures.",
    },
  ];
  return (
    <div className="">
      <div className="sm:py-5 min-h-[300px]  mt-10 sm:mb-0 mb-6 md:max-w-[85%] 2xl:max-w-[1470px] mx-auto">
        <div className="max-w-6xl 2xl:max-w-[1460px] mx-auto px-6">
          {/* Text under */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {data.map((award, index) => (
              <div
                key={index}
                className="flex flex-col justify-start items-center"
              >
                <img className="h-[50px]" src={award.img} alt={award.img} />
                <h4 className="text-[24px] max-w-[300px] text-center flex justify-center font-light uppercase mt-3">
                  {award.title}
                </h4>
                <p className="text-base  leading-6 text-black font-light mt-3">
                  {award.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-[#EEEEEE]">
        <div className="md:px-7 max-w-[80%] 2xl:max-w-[1400px] py-6 sm:py-8 2xl:py-16 mx-auto">
          <h3 className="text-xl sm:leading-12 sm:px-0  px-4 text-[#BE302C] sm:text-[40px] font-light text-center mainColor">
            “Clean drinking water is something many of us take for granted, but
            over half a billion people spend hours every day collecting unsafe
            water for themselves and their families. We work with charity: water
            to build wells that improve communities and save lives.”
          </h3>

          <h5 className="sm:text-[20px] mt-10 text-center font-bold">
            Satish K. Kauta
          </h5>
          <p className="text-[16px] text-center text-[#4E4E4E] mt-1">
            Founder & CEO
          </p>
        </div>
      </div>

      {/* 
max-w-[1250px] sm:mt-22 mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-4 sm:gap-9  */}

      <div className="lg:h-[516px] 2xl:min-h-[630px] gap-2 sm:gap-12 sm:px-0  md:max-w-[80%]  2xl:max-w-[1415px] grid grid-cols-1 lg:grid-cols-2 my-6 sm:my-17  lg:flex justify-between  mx-auto">
        <div className="md:h-full xl:px-0 px-5 sm:px-0 flex  items-center">
          <img
            className="object-cover lg:max-w-[552px] 2xl:max-w-[8000px] max-h-[532px] 2xl:max-h-[600px]"
            src={"./charityWater/Charity-Water-Funded-Projects.webp"}
            alt={"Charity-Water-Funded-Projects.webp"}
          />
        </div>
        <div className="md:h-full xl:px-0 px-4 space-y-3 sm:space-y-5 2xl:space-y-3 sm:mt-0 mt-4 md:w-[50%] flex flex-col">
          <h3 className="text-[25px] mt-1 font-light">Funded Projects</h3>
          <p className="text-[16px]  font-extralight text-[#4E4E4E]">
            BANTEAY KRANG, CAMBODIA
          </p>
          <p className="text-[16px] text-[#63666A] font-light  ">
            Clean water changes everything. Viscadia is proud to partner with
            charity: water to help provide clean and safe drinking water to
            people in developing nations.
          </p>
          <a
            href="https://www.charitywater.org/projects/104-20"
            target="_blank"
            className="mt-4 mainBg uppercase tracking-widest text-white w-[fit-content] font-light text-sm px-5 py-2"
          >
            View Project
          </a>
        </div>
      </div>

      <div className="md:h-[400px] md:max-w-[80%] 2xl:max-w-[74%] sm:px-0 px-4 dirtywater  grid grid-cols-1 lg:grid-cols-2   lg:flex justify-between  mx-auto">
        <div className="lg:w-[50%] lg:py-0 py-7 h-[350px] sm:h-full bg-[#C2C2C2] flex flex-col justify-center items-center">
          <p className="text-2xl sm:text-[30px] font-light text-center">
            Dirty Water Impacts <br />
            Millions <br />
            of People Around the <br />
            World
          </p>
          <a
            href="https://vimeo.com/157474326"
            target="_blank"
            className="mt-4 mainBg uppercase text-white w-[fit-content] tracking-[0.2em] font-light text-[12px] px-5 py-2"
          >
            WATCH THE VIDEO
          </a>
        </div>
        <div className="lg:w-[50%]  lg:py-0 py-7  h-[350px] sm:h-full bg-[#F1F1F1] flex flex-col justify-center items-center">
          <img
            className="w-[200px]"
            src="./charityWater/charity_water-1.webp"
            alt="charity_water"
          />
          <p className="text-2xl sm:text-[30px] font-light text-center">
            Make a Difference <br /> Today
          </p>
          <a
            href="https://www.charitywater.org/donate"
            target="_blank"
            className="mt-16 2xl:mt-16 mainBg uppercase text-white w-[fit-content] tracking-[0.2em] font-light text-[12px] px-5 py-2"
          >
            GET INVOLVED
          </a>
        </div>
      </div>
    </div>
  );
};

export default SectionThree;
