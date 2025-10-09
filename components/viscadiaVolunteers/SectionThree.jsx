"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SectionThree = () => {
  const awards = [
    {
      img: "./viscadiaVolunteersAssets/sliderimgstwo/Frame-59-1.webp",
      title: "NANHE KHWAB",
      text: "Nanhe Khwab is a volunteer driven not-for-profit organization promoting development in field of Child Education for the underprivileged. They currently work from Delhi/NCR/Gurgaon, Pune and Mumbai.",
    },
    {
      img: "./viscadiaVolunteersAssets/sliderimgstwo/Frame-56-1-1.webp",
      title: "LITERACY INDIA",
      text: "Literacy India is a non-profit with the objective of educating under privileged women and children, and empowering them to become self-reliant and employable.",
    },
    {
      img: "./viscadiaVolunteersAssets/sliderimgstwo/Frame-57-1-1.webp",
      title: "AID",
      text: "Association For India's Development is a volunteer movement promoting sustainable, equitable and just development in India.",
    },
    {
      img: "./viscadiaVolunteersAssets/sliderimgstwo/Frame-58-1-1.webp",
      title: "CHRISTOPHER'S HAVEN",
      text: "A non-profit located in Boston, MA that provides temporary, low-cost housing for pediatric cancer patients and their families while receiving treatments away from home.",
    },
  ];
  const volunteersData = [
    {
      text: "“charity: water is extremely grateful for the amazing support of Viscadia – especially for believing that clean water really does change everything. To date, their incredible generosity has supported ten Rainwater Harvesting Tanks to help bring access to clean and safe drinking water to almost fifty people in ten communities India. We are grateful for the entire Viscadia team and excited to see the end of the global water crisis with the incredible support of Viscadia.”",
      name: "charity: water",
    },
    {
      text: `We are grateful to Viscadia for all the support it has been giving to Nanhe Khwab. The initiatives (automating our processes) Viscadia has taken have made us pretty efficient. The NGO visits by Viscadia representatives had been really fruitful in the past and we hope to have more of such in the future.`,
      name: "Nanhe Khwab",
    },
  ];

  return (
    <div>
      <div className="min-h-[580px] 2xl:max-w-[1400px] md:max-w-[85%] mx-auto ">
        <h2 className="text-4xl font-light text-center">Employee Supported</h2>
        <p className="text-[23px] text-center my-4 font-light">
          Our employees go above and beyond to support organizations they care
          about in their local communities.
        </p>

        <Swiper
          spaceBetween={100}
          slidesPerView={3}
          loop={true}
          modules={[Pagination]}
          pagination={{ clickable: true }}
          className="pb-10 min-h-[430px] mt-10"
        >
          {awards.map((award, index) => (
            <SwiperSlide
              key={index}
              className="flex flex-col justify-start items-center"
            >
              <img className="h-[150px]" src={award.img} alt={award.img} />
              <h3 className="text-[26px] leading-6 text-gray-700 font-light mt-3">
                {award.title}
              </h3>
              <p className="text-[16px] leading-6 text-gray-700 font-light mt-3">
                {award.text}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="bg-[#E6E7E8]">
        <Swiper
          spaceBetween={100}
          slidesPerView={1}
          loop={true}
          modules={[Pagination]}
          pagination={{ clickable: true }}
          className="pb-10 min-h-[320px] 2xl:max-w-[1400px] md:max-w-[85%] mx-auto mt-10"
        >
          {volunteersData?.map((el, index) => (
            <SwiperSlide
              key={index}
              className="flex flex-col justify-center text-center pt-10"
            >
              <div className="flex justify-center">
                <p className="text-[22px] max-w-[980px] w-full leading-6 mainColor font-light mt-3 text-center">
                  {el.text}
                </p>
              </div>

              <h3 className="text-[18px] font-medium  text-black mt-8">
                {el.name}
              </h3>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SectionThree;
