import React from 'react'
import Navbar from '../CommonComponent/Navbar';
import Footer from '../CommonComponent/Footer';
const page = () => {
  return (
    <div>
      <Navbar />
      <div className="font-arial">
        <section className="relative min-h-[200px] bg-gray-100 flex items-center justify-center">
          <div className="absolute inset-0 bg-opacity-50 z-0">
            <img src="https://viscadia.com/wp-content/uploads/2024/02/vis_hero_interior_EXPERTISE.gif" alt="Viscadia Hero Interior" class="w-full h-auto" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Expertise</h2>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Deep pharmaceutical industry experience</h2>
            </div>
            <div></div> {/* Empty column for layout */}
          </div>
        </section>
      </div>

      <div className="bg-[#F1F1F1] flex flex-col gap-[7px] px-4 sm:px-5 md:px-24 lg:px-24 xl:px-24 py-12 sm:py-12 md:py-24 lg:py-24 xl:py-24 items-center mt-30 mb-20">
        <h2 className="text-center text-[#BD302B] text-[16px] sm:text-[24px] w-[90%] md:text-[38px] font-light leading-[1em] md:leading-[31px] font-sans pt-5" style={{ lineHeight: "40px" }}>
          Decades of pharmaceutical and biotechnology experience have taught us that forecasting models expose risks and opportunities.
        </h2>
        <h2 className="text-center text-[#BD302B] text-[16px] sm:text-[24px] w-[90%] md:text-[30px] font-light leading-[1em] md:leading-[31px] font-sans pt-5">
          Our forecasting platforms are carefully calibrated to support real-time scenario planning and "what-if" analyses by allowing cross-functional stakeholders to confidently characterize, compare and contrast scenarios based on variable inputs.
        </h2>
      </div>
      <div className="bg-white px-4 md:px-36 mb-25">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-6">
          <h2 className="text-center text-black text-2xl md:text-[38px] font-light">
            Forecasting specialists for the life sciences industry
          </h2>
          <p className="text-center text-black text-sm md:text-[16px] font-light">
            Providing critical overarching expertise across your cross-functional areas of need:
          </p>
          <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-2 px-2 pt-5">
            {/* Market Research Section */}
            <div className="flex flex-col flex-1 p-2">
              <div className="flex flex-col gap-4 items-center">
                <img
                  src="https://viscadia.com/wp-content/uploads/2023/08/Market-Research-Icon-01-2-1-1-1.webp"
                  alt="Market Research"
                  className="w-20 h-20"
                />
                <h3 className="text-black text-lg md:text-[24px] font-light text-center">
                  Market Research
                </h3>
                <p className="text-black text-sm md:text-[16px] font-light text-center" style={{ lineHeight: "30px" }}>
                  Explore how customized and cross- <br></br>functional market research drives confidence with stakeholders
                </p>
              </div>
              <div className="flex justify-center p-2">
                <a
                  href="/market-research/"
                  className="text-[14px] mt-12 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
                >
                  LEARN MORE
                </a>
              </div>
            </div>
            {/* Models and Platforms Section */}
            <div className="flex flex-col flex-1 p-2">
              <div className="flex flex-col gap-4 items-center">
                <img
                  src="https://viscadia.com/wp-content/uploads/2023/08/Platform-and-Modeling-Icon-03-1-1.webp"
                  alt="Models and Platforms"
                  className="w-20 h-20"
                />
                <h3 className="text-black text-lg md:text-[24px] font-light text-center">
                  Models and Platforms
                </h3>
                <p className="text-black text-sm md:text-[16px] font-light text-center" style={{ lineHeight: "30px" }}>
                  Leverage precision forecast models and platforms to make critical decisions quickly and effectively, to meet and exceed your growth objectives
                </p>
              </div>
              <div className="flex justify-center p-2">
                <a
                  href="/models-and-platforms/"
                  className="text-[14px] mt-5 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
                >
                  LEARN MORE
                </a>
              </div>
            </div>
            {/* Cycle Support Section */}
            <div className="flex flex-col flex-1 p-2">
              <div className="flex flex-col gap-4 items-center">
                <img
                  src="https://viscadia.com/wp-content/uploads/2023/08/Cycle-Suppost-Icon-01-1-1.webp"
                  alt="Cycle Support"
                  className="w-20 h-20"
                />
                <h3 className="text-black text-lg md:text-[24px] font-light text-center">
                  Cycle Support
                </h3>
                <p className="text-black text-sm md:text-[16px] font-light text-center" style={{ lineHeight: "30px" }}>
                  Optimize your decision-making with comprehensive cycle support - ensuring effective actions and clarity throughout the forecasting journey
                </p>
              </div>
              <div className="flex justify-center p-2">
                <a
                  href="/cycle-support/"
                  className="text-[14px] mt-5 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#BD302B] transition-all duration-300"
                >
                  LEARN MORE
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default page
