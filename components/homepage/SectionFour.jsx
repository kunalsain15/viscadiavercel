"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SectionFour = () => {
  return (
    <div className="mb-8 sm:mb-7 pb-6 mt-10 sm:px-0 px-6 bg-[#EEEEEE]">
      <div className="2xl:max-w-[1400px] md:max-w-[91%] mx-auto pt-8">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          modules={[Pagination]}
          // pagination={{ clickable: true }}
          pagination={{ clickable: true, el: ".section-four-pagination" }}
          className="pb-10 min-h-[560px] lg:min-h-[500px]  "
        >
          <SwiperSlide className="h-full w-full dflex flex-col gap-4 justify-center items-center">
            <i className="text-[20px] sm:text-[23px] font-[300] text-[#BE302C] leading-7 text-center mainColor ">
              Viscadia brought additional dimensions to the existing forecast,
              which aided buy-in from our stakeholders. I needed someone to work
              alongside me, and they were the ideal partner
            </i>
            <img
              className="h-[150px] mt-[18px] w-[150px] rounded-full object-cover"
              src="./homeAssets/sectionFourSlider/Rob-Hernandez.webp"
              alt="Rob Hernandez"
            />
            <div>
              <h2 className="text-[24px] mt-[10px] font-bold text-center">
                Rob Hernandez
              </h2>
              <p className=" text-[#4E4E4E] font-normal  mt-[10px] text-[18px] text-center">
                {" "}
                Director, Forecasting & Financial <br /> Planning Daiichi Sankyo
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="h-full w-full dflex flex-col gap-6 justify-center items-center">
            <i className="text-[20px] sm:text-[23px] font-[300] text-[#BE302C] leading-7 text-center mainColor ">
              I have worked with Viscadia across many companies and clients. I
              keep returning to them because they stay on point, grasp and
              incorporate changes quickly, and their team can provide a
              different view on market dynamics, rendering the overall output
              much more robust. The realism in Viscadia’s approach made it
              extremely easy to communicate to internal stakeholders and
              ultimately get traction on my projects. I cannot wait to work with
              them again.
            </i>
            <img
              className="h-[150px] w-[150px] mt-[18px] rounded-full object-cover"
              src="./homeAssets/sectionFourSlider/Irina-B.webp"
              alt="Irina Baramova"
            />
            <div>
              <h2 className="text-[24px] mt-[10px] font-bold text-center">
                Irina Baramova
              </h2>
              <p className=" text-[#4E4E4E] font-normal  mt-[12px] text-[18px] text-center">
                Corporate Development <br /> and Strategy.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="h-full w-full dflex flex-col gap-6 justify-center items-center">
            <i className="text-[20px] sm:text-[23px] font-[300] text-[#BE302C] leading-7 text-center mainColor ">
              Viscadia has been a long-term strategic partner to Milestone on
              the forecasting front. In addition to their responsiveness and
              innovative modeling techniques, they have deep therapeutic
              expertise which enables us to expand our own thinking and
              ultimately make more informed decisions.
            </i>
            <img
              className="h-[150px] w-[150px] mt-[18px] rounded-full object-cover"
              src="./homeAssets/sectionFourSlider/Lorenz-Web.webp"
              alt="Lorenz Muller"
            />
            <div>
              <h2 className="text-[24px] mt-[10px] font-bold text-center">
                Lorenz Muller
              </h2>
              <p className=" text-[#4E4E4E] font-normal  mt-[10px] text-[18px] text-center">
                Chief Commercial Officer <br /> Milestone Pharmaceuticals.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="h-full w-full dflex flex-col gap-6 justify-center items-center">
            <i className="text-[20px] sm:text-[23px] font-[300] text-[#BE302C] leading-7 text-center mainColor ">
              Our forecast was accurate... that was a critical piece of allowing
              us to complete a successful and valuable acquisition.
            </i>
            <img
              className="h-[150px] w-[150px] mt-[18px] rounded-full object-cover"
              src="./homeAssets/sectionFourSlider/Josh-Franklin.webp"
              alt="Josh Franklin"
            />
            <div>
              <h2 className="text-[24px] mt-[10px] font-bold text-center">
                Josh Franklin
              </h2>
              <p className=" text-[#4E4E4E] font-normal mt-[10px] text-[18px] text-center">
                {" "}
                President <br /> Pharmacosmos Therapeutics, Inc.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="h-full w-full dflex flex-col gap-6 justify-center items-center">
            <i className="text-[20px] sm:text-[23px] font-[300] text-[#BE302C] leading-7 text-center mainColor ">
              Across multiple projects, Viscadia has listened to our needs and
              prioritized delivery of key insights that help us gain alignment
              with the broader team. Their specialization in oncology
              forecasting has made each forecast creation a breeze, and
              expanding and updating our models has been seamless. In rapidly
              changing therapeutic areas, Viscadia's forecasts have withstood
              the test of time!
            </i>
            <img
              className="h-[150px] w-[150px] mt-[18px] rounded-full object-cover"
              src="./homeAssets/sectionFourSlider/Sarah-Yue-.webp"
              alt="Sarah Yue"
            />
            <div>
              <h2 className="text-[24px] mt-[10px] font-bold text-center">
                Sarah Yue
              </h2>
              <p className=" text-[#4E4E4E] font-normal  mt-[10px] text-[18px] text-center">
                {" "}
                Associate Director
              </p>
              <p className="text-[#4E4E4E] font-normal  text-[18px] text-center">
                Global Insights.
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="section-four-pagination"></div>

      <style jsx>{`
        .section-four-pagination {
          position: relative !important;
          margin-top: 20px !important;
          display: flex !important;
          justify-content: center !important;
          gap: 6px !important;
        }

        .section-four-pagination .swiper-pagination-bullet {
          background: #333 !important;
          opacity: 0.7 !important;
          height: 10px !important;
          width: 10px !important;
        }

        /* Mobile fix – dots aur arrows overlap na karein */
        @media (max-width: 640px) {
          .section-four-pagination {
            margin-top: 30px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SectionFour;
