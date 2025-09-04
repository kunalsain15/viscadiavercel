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
      <div className="py-5 md:max-w-[85%] 2xl:max-w-[1400px] mx-auto">
        <div className="max-w-6xl mx-auto px-6">
          {/* Text under */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {data.map((award, index) => (
              <div
                key={index}
                className="flex flex-col justify-start items-center"
              >
                <img className="h-[50px]" src={award.img} alt={award.img} />
                <h4 className="text-[24px] max-w-[100px] text-center flex justify-center font-light uppercase mt-3">
                  {award.title}
                </h4>
                <p className="text-[16px] leading-6 text-gray-700 font-light mt-3">
                  {award.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-stone-200">
        <div className="md:max-w-[85%] 2xl:max-w-[1400px] min-h-[400px] py-18 mx-auto">
          <h3 className="text-[41px] font-light text-center mainColor">
            “At Viscadia our core values drive the success of our clients,
            colleagues, and community. This integrated and overarching approach
            ensures that we are always aligned in our shared vision of success.”
          </h3>

          <h5 className="text-[22px] mt-10 text-center font-medium">
            Satish K. Kauta
          </h5>
        </div>
      </div>

      <div className="md:h-[450px] md:max-w-[85%] my-20 flex justify-between 2xl:max-w-[1400px] mx-auto">
        <div className="md:h-full md:w-[50%] flex  items-center">
          <img
            className="h-[450px] object-cover"
            src={"./charityWater/Charity-Water-Funded-Projects.webp"}
            alt={"Charity-Water-Funded-Projects.webp"}
          />
        </div>
        <div className="md:h-full md:w-[50%] flex flex-col">
          <h3 className="text-[25px] font-light">Funded Projects</h3>
          <p className="text-[17px] mt-5 font-light text-stone-500">
            BANTEAY KRANG, CAMBODIA
          </p>
          <p className="text-[17px] font-light mt-8 opacity-80">
            Clean water changes everything. Viscadia is proud to partner with
            charity: water to help provide clean and safe drinking water to
            people in developing nations.
          </p>
          <a href="https://www.charitywater.org/projects/104-20" target="_blank" className="mt-4 mainBg text-white w-[fit-content] font-light text-sm px-5 py-2">
            LEARN MORE
          </a>
        </div>
      </div>

      <div className="md:h-[450px] md:max-w-[85%] my-20 flex 2xl:max-w-[1400px] mx-auto">
        <div className="w-[50%] h-full bg-[#C2C2C2] flex flex-col justify-center items-center">
          <p className="text-[30px] font-light text-center">
            Dirty Water Impacts <br />
            Millions <br />
            of People Around the <br />
            World
          </p>
          <a href="https://vimeo.com/157474326" target="_blank" className="mt-4 mainBg uppercase text-white w-[fit-content] font-light text-sm px-5 py-2">
           GET INVOLVED
          </a>
        </div>
        <div className="w-[50%] h-full bg-[#F1F1F1] flex flex-col justify-center items-center">
            <img className="w-[200px]" src="./charityWater/charity_water-1.webp" alt="charity_water" />
          <p className="text-[30px] font-light text-center">
           Make a Difference <br /> Today
          </p>
           <a href="https://www.charitywater.org/donate" target="_blank" className="mt-4 mainBg uppercase text-white w-[fit-content] font-light text-sm px-5 py-2">
           GET INVOLVED
          </a>
        </div>
      </div>
    </div>
  );
};

export default SectionThree;
