// "use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules"; // ✅ Import Autoplay
import "swiper/css";
import "swiper/css/pagination";

const CommonSwiperSection = ({ slides, title, description, reverse = false }) => {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1130px] mx-auto py-16 px-6 items-center`}
    >
      {/* Image Swiper */}
      <div className={`relative w-full ${reverse ? "md:order-2" : "md:order-1"}`}>
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          modules={[Pagination, Autoplay]} // ✅ Add Autoplay
          autoplay={{
            delay: 3000, // 3 seconds
            disableOnInteraction: false, // Keeps autoplay after user interaction
          }}
          pagination={{
            clickable: true,
            dynamicBullets: false,
            renderBullet: function (index, className) {
              return '<span class="' + className + '"></span>';
            },
          }}
          className="common-swiper-container"
        >
          {slides.map((s, index) => (
            <SwiperSlide key={index}>
              <img
                src={s.img}
                alt={`Slide ${index}`}
                className="w-[510px] h-[370px] object-cover rounded-lg"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Text Section */}
      <div
        className={`flex flex-col max-w-[490px] mx-auto justify-center ${reverse ? "md:order-1" : "md:order-2"
          }`}
      >
        <h2 className="text-[28px] md:text-[38px] font-light text-black mb-4">
          {title}
        </h2>
        <p className="text-[18px] md:text-[24px] text-black font-light leading-7.5">
          {description}
        </p>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        .common-swiper-container {
          padding-bottom: 50px;
        }

        .common-swiper-container :global(.swiper-pagination) {
          position: absolute !important;
          bottom: 15px !important;
          left: 50% !important;
          transform: translateX(-50%) !important;
          display: flex !important;
          justify-content: center !important;
          gap: 8px !important;
          width: auto !important;
        }

        .common-swiper-container :global(.swiper-pagination-bullet) {
          background: #d1d5db !important;
          opacity: 1 !important;
          height: 10px !important;
          width: 10px !important;
          border-radius: 50% !important;
          transition: all 0.3s ease !important;
          margin: 0 !important;
          cursor: pointer !important;
        }

        .common-swiper-container :global(.swiper-pagination-bullet-active) {
          background: #bd302b !important;
          opacity: 1 !important;
          width: 14px !important;
          height: 14px !important;
        }
      `}</style>
    </div>
  );
};

export default CommonSwiperSection;
