"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SectionOne = () => {
  const data = [
    "./viscadiaVolunteersAssets/imageone.webp",
    "./viscadiaVolunteersAssets/Pulkit-Group.webp",
    "./viscadiaVolunteersAssets/IMG-20200705-WA0040.webp",
    "./viscadiaVolunteersAssets/WhatsApp-Image.webp",
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white">
        <img
          className="h-full w-full opacity-40"
          src="./aboutAssets/vis_hero_interior_ABOUT.gif"
          alt="Viscadia Volunteers Hero"
        />
        {/* Overlay text */}

        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:mt-0 mt-3 sm:px-0 px-2 banner1294 md:max-w-[85%] flex justify-end  lg:h-[70%] flex-col mx-auto">
            <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
              Social Impact
            </h2>
            <h3 className=" text-[32px] md:text-[50px] leading-14 font-[300] ">
              Viscadia Volunteers
            </h3>
          </div>
        </div>
      </div>

      {/* Statement Section */}
      <div className="md:h-[280px] h-full py-7 sm:py-23 bg-[#f1f1f1] text-center mx-auto">
        <h3 className="text-[18px] sm:text-[30px] sm:px-0 px-2  sm:leading-[30px] mainColor font-light text-center">
          Forecasting is complex, but sometimes the answer is clear right from
          the start:
        </h3>
        <h3 className="text-xl sm:text-[38px] mt-3 mainColor font-light text-center">
          Our communities need our support.
        </h3>
      </div>

      {/* Swiper & Text Section */}
      <div className="mx-auto md:max-w-[80%] 2xl:max-w-[1400px] py-9 sm:py-20">
        <div className="md:min-h-[450px] sm:flex justify-between">
          {/* Swiper */}
          <div className="sm:w-[50%] w-full sm:px-0 px-4">
            {/* <Swiper
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              modules={[Pagination]}
              pagination={{ clickable: true }}
              className="pb-10 min-h-[430px]"
            >
              {data.map((el) => (
                <SwiperSlide key={el}>
                  <img
                    className="h-[360px] w-full object-cover "
                    src={el}
                    alt="Viscadia Volunteers"
                  />
                </SwiperSlide>
              ))}
            </Swiper> */}
            <img
              src="./viscadiaVolunteersAssets/imageone.webp"
              className="pb-10 min-h-[430px]"
            />
          </div>

          {/* Text */}
          <div className="md:h-full md:w-[45%] space-y-4 sm:space-y-2 flex flex-col justify-center pt-10">
            <h3 className="text-2xl sm:text-left text-center sm:text-[40px] font-light">
              Giving Back
            </h3>
            <p className="text-center sm:leading-8 sm:text-left sm:text-[24px] font-light  max-w-[470px] w-full">
              Our colleagues donate their time and energy to a number of
              worthwhile causes.
            </p>

            <p className="text-[17px] sm:px-0 text-[#63666A] px-4 sm:text-left text-center font-light mt-0 sm:mt-5 ">
              Viscadia team members are committed to helping our communities.
            </p>
          </div>
        </div>
      </div>

      {/* Custom Swiper styles */}
      <style jsx>{`
        .swiper-pagination {
          position: absolute !important;
          bottom: 40px !important;
          left: 50% !important;
          transform: translateX(-50%) !important;
          display: flex;
          justify-content: center;
          gap: 4px;
        }
        .swiper-pagination-bullet {
          background: #333 !important;
          opacity: 0.5;
          height: 10px !important;
          width: 10px !important;
        }
      `}</style>
    </div>
  );
};

export default SectionOne;
