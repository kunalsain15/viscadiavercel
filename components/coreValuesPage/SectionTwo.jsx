import React from "react";

const SectionTwo = () => {
  return (
    <div className="mx-auto">
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] justify-center pt-7 pb-11 sm:pb-6 sm:pt-[40px] mx-auto">
        <h2 className="text-center sm:px-0 px-3 text-2xl sm:text-[38px] text-black font-light   ">
          Our "R.I.S.E." core values drive our vision and success
        </h2>

        <div className="mx-auto mt-10 md:max-w-[60%] flex flex-col gap-16">
          {/* Reusable Item */}
          {[
            {
              img: "Resilience.svg",
              title: "Resilience",
              text: "We work as a team and rise to the challenge, whether it’s for a client, a colleague, or our communities.",
            },
            {
              img: "Innovation.svg",
              title: "Innovation",
              text: "We push ourselves to deliver new and innovative methodologies to provide the best solutions for our clients and for communities fighting health and educational disparities around the world.",
            },
            {
              img: "shared-success.svg",
              title: "Shared Success",
              text: "Driving success for our clients is the most important benchmark of performance. We celebrate our colleagues’ success and share our time, talents and financial resources with charitable organizations that serve our communities.",
            },
            {
              img: "Excellence.svg",
              title: "Excellence",
              text: "We are servant leaders at our core. We raise the bar for excellence in all that we do for our clients, our colleagues and our communities.",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-8 sm:gap-16 w-full">
              {/* ICON FIXED WIDTH */}
              <img
                src={`./coreValuesAssets/${item.img}`}
                alt={item.title}
                className="w-[120px] h-[120px] object-contain flex-shrink-0"
              />

              {/* TEXT */}
              <div className="flex flex-col w-full">
                <h3 className="text-xl lg:text-[38px] font-light mb-2">
                  {item.title}
                </h3>
                <p className="text-[#63666A] text-[16px] leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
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
