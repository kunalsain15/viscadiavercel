"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SectionFour = () => {
  const data = [
    {
      name: "Rob Hernandez",
      description:
        "Viscadia brought additional dimensions to the existing forecast, which aided buy-in from our stakeholders. I needed someone to work alongside me, and they were the ideal partner",
      img: "./homeAssets/sectionFourSlider/Rob-Hernandez.webp",
      designation: "Director, Forecasting & Financial Planning Daiichi Sankyo",
    },
    {
      name: "Irina Baramova",
      description:
        "I have worked with Viscadia across many companies and clients. I keep returning to them because they stay on point, grasp and incorporate changes quickly, and their team can provide a different view on market dynamics, rendering the overall output much more robust. The realism in Viscadia’s approach made it extremely easy to communicate to internal stakeholders and ultimately get traction on my projects. I cannot wait to work with them again.",
      img: "./homeAssets/sectionFourSlider/Irina-B.webp",
      designation: "Corporate Development and Strategy.",
    },
    {
      name: "Lorenz Muller",
      description:
        "Viscadia has been a long-term strategic partner to Milestone on the forecasting front. In addition to their responsiveness and innovative modeling techniques, they have deep therapeutic expertise which enables us to expand our own thinking and ultimately make more informed decisions.",
      img: "./homeAssets/sectionFourSlider/Lorenz-Web.webp",
      designation: "Chief Commercial Officer Milestone Pharmaceuticals.",
    },
    {
      name: "Josh Franklin",
      description:
        "Our forecast was accurate... that was a critical piece of allowing us to complete a successful and valuable acquisition.",
      img: "./homeAssets/sectionFourSlider/Josh-Franklin.webp",
      designation: "President Pharmacosmos Therapeutics, Inc.",
    },
    {
      name: "Sarah Yue",
      description:
        "Across multiple projects, Viscadia has listened to our needs and prioritized delivery of key insights that help us gain alignment with the broader team. Their specialization in oncology forecasting has made each forecast creation a breeze, and expanding and updating our models has been seamless. In rapidly changing therapeutic areas, Viscadia's forecasts have withstood the test of time!",
      img: "./homeAssets/sectionFourSlider/Sarah-Yue-.webp",
      designation: "Associate Director  Global Insights.",
    },
  ];

  return (
    <div className="mb-20 mt-15 sm:px-0 px-6 bg-[#EEEEEE]">
      <div className="2xl:max-w-[1400px] md:max-w-[85%] mx-auto pt-15">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          modules={[Pagination]}
          pagination={{ clickable: true }}
          className="pb-10 min-h-[430px]"
        >
          {data.map((person, index) => (
            <SwiperSlide
              key={index}
              className="h-full w-full dflex flex-col gap-6 justify-center items-center"
            >
              <i className="text-[18px]  font-[300] text-center mainColor ">
                {person.description}
              </i>
              <img
                className="h-[150px] w-[150px] rounded-full object-cover"
                src={person.img}
                alt={person.name}
              />
              <div>
                <h2 className="text-[22px] font-bold text-center">
                  {person.name}
                </h2>
                <p className="max-w-[300px] opacity-85 text-[14px] text-center">
                  {person.designation}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SectionFour;
