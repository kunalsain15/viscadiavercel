"use client";
<<<<<<< HEAD

import React from "react";
import Navbar from "../CommonComponent/Navbar";
import Footer from "../CommonComponent/Footer";

const Page = () => {
    return (
        <div className="bg-white">
            <Navbar />
            {/* Back Link Section */}
            <div className="max-w-7xl mx-auto px-4 py-2 transition-all duration-300">
                <div className="flex flex-col">
                    <h2 className="text-3xl font-bold font-['Open_Sans'] text-[#163D66]">
                        <a href="/leadership/" className="hover:text-[#E6BD2D] transition-colors duration-300">
                            &lt; Back
                        </a>
                    </h2>
                </div>
            </div>

            {/* Profile Header Section */}
            <div className="max-w-7xl mx-auto px-4 py-5 transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-5">
                    {/* Text Content */}
                    <div className="flex flex-col gap-5 w-full md:w-1/2">
                        <span className="text-2xl font-semibold font-['Open_Sans'] text-[#163D66]">
                            Rajat Parmar
                        </span>
                        <span className="text-lg font-normal font-['Open_Sans'] text-[#163D66]">
                            Associate Principal
                        </span>
                        <p className="text-base font-normal font-['Open_Sans'] text-black">
                            Rajat Parmar is an Associate Principal at Viscadia, spearheading the establishment and growth of Viscadia Europe in Luzern, Switzerland. With over eight years of experience in life sciences consulting, he specializes in forecasting for pharmaceutical and biotech companies across the US, Europe, and Japan. His expertise spans pre-launch and post-launch strategies, focusing on forecasting, market research, and financial planning & analytics. In addition to driving growth, he is committed to fostering a strong team culture at Viscadia.
                        </p>
                        <a href="https://www.linkedin.com/in/douglas-willson-bb04a616/" className="w-12 h-12">
                            <img
                                src="https://viscadia.com/wp-content/uploads/elementor/thumbs/linkedin-4-r1hvisg5hhjiip8ivpxyejcr05p0p4ajibid8i8rnk.png"
                                alt="LinkedIn"
                                className="w-full h-full object-contain"
                                loading="lazy"
                            />
                        </a>
                    </div>
                    {/* Headshot Image */}
                    <div className="w-full md:w-1/2">
                        <img fetchpriority="high" decoding="async" width="398" height="238" src="https://viscadia.com/wp-content/uploads/2025/02/Rajat_DP.png" class="attachment-full size-full wp-image-27597" alt="" />
                    </div>
                </div>
            </div>
            2
            <div className="bg-[#ECECEC] py-10 px-6 md:px-20 lg:px-36">
                <div className="max-w-7xl mx-auto">
                    {/* Experience Heading */}
                    <div className="mb-6">
                        <h2 className="text-[#133D66] font-sans text-2xl md:text-3xl font-normal">
                            Experience
                        </h2>
                    </div>

                    {/* Experience Description */}
                    <div className="mb-10">
                        <p className="text-[#474748] font-sans text-base">
                            Rajat has led forecasting initiatives for billion-dollar portfolios, supporting pre-launch and post-launch strategies across the US, Europe, and Japan. He has extensive experience delivering forecasting solutions across diverse therapeutic areas and geographies, providing end-to-end support—from deriving insights through market research to building confident, data-driven forecasts.
                        </p>
                        <p className="text-[#474748] font-sans text-base">
                            As the leader of Viscadia Europe in Luzern, Switzerland, Rajat is driving the firm’s growth and expansion in the region. He oversees foundational setup, business and team development, and operational strategy to establish Viscadia’s strong presence in Europe.
                        </p>
                    </div>

                    {/* Leadership Roles Grid */}
                    <div className="flex flex-col md:flex-row gap-10 md:gap-20">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-4">
                            <span className="text-[#133D66] font-sans text-base font-semibold">
                                Prior to Viscadia, Rajat worked at:
                            </span>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                ZS Associates
                            </h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* Expertise and Education Section */}
            <div className="max-w-7xl mx-auto px-4 py-5 transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-5">
                    {/* Business Expertise */}
                    <div className="flex flex-col gap-3 w-full md:w-1/3">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Expertise.png"
                            alt="Business Expertise"
                            className="w-12 h-12 object-contain"
                            loading="lazy"
                        />
                        <span className="text-base font-semibold font-['Open_Sans'] text-[#163D66]">
                            BUSINESS EXPERTISE
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Global Oncology Forecasting
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Financial Planning & Modeling
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Market Research
                        </span>
                    </div>
                    {/* Therapeutic Expertise */}
                    <div className="flex flex-col gap-3 w-full md:w-1/3">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Therapuetic.png"
                            alt="Therapeutic Expertise"
                            className="w-12 h-12 object-contain"
                            loading="lazy"
                        />
                        <span className="text-base font-semibold font-['Open_Sans'] text-[#163D66]">
                            THERAPEUTIC EXPERTISE
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Oncology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Rare Disease
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Cardiovascular Disease
                        </span>
                    </div>
                    {/* Education */}
                    <div className="flex flex-col gap-3 w-full md:w-1/3">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2025/07/Education.png"
                            alt="Education"
                            className="w-12 h-12 object-contain"
                            loading="lazy"
                        />
                        <span className="text-base font-semibold font-['Open_Sans'] text-[#163D66]">
                            EDUCATION
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            BS in Mechanical Engineering
                            Thapar University
                        </span>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Page;
=======
import React from "react";
import Link from "next/link";

const leaders = [
  {
    id: 7,
    image: "/casestudies/Rajat_DP.png",
    name: "Rajat Parmar",
    role: "Associate Principal", // Fixed typo
    description:
      "Rajat Parmar is an Associate Principal at Viscadia, spearheading the establishment and growth of Viscadia Europe in Luzern, Switzerland. With over eight years of experience in life sciences consulting, he specializes in forecasting for pharmaceutical and biotech companies across the US, Europe, and Japan. His expertise spans pre-launch and post-launch strategies, focusing on forecasting, market research, and financial planning & analytics. In addition to driving growth, he is committed to fostering a strong team culture at Viscadia.",
    linkedIn: "https://www.linkedin.com/in/rajat-parmar-89b96b113/",
    paraone: "Experience",
    paratwo:
      "Rajat has led forecasting initiatives for billion-dollar portfolios, supporting pre-launch and post-launch strategies across the US, Europe, and Japan. He has extensive experience delivering forecasting solutions across diverse therapeutic areas and geographies, providing end-to-end support—from deriving insights through market research to building confident, data-driven forecasts.",
    parafour: "Prior to Viscadia, Vipul worked at:",
    imgone: "/casestudies/Expertise.png",
    paranine: "BUSINESS EXPERTISE",
    paraten: "THERAPEUTIC EXPERTISED",
    imgtwo: "/casestudies/Therapuetic.png",
    paraeleven: "THERAPEUTIC EXPERTISE",
    paratweleve: "Cardiology",
    imgthree: "/casestudies/Education.png",
    paratwnetyfour: "EDUCATION",
    paratwelve: "Great Leaks Institute of Management",
    parathirteen: "Global Oncology Forecasting",
    parafouteen: "Financial Planning & Modeling",
    parafifteen: "Market Research",
    parasixteen: "Forecasting",
    parathree:
      "As the leader of Viscadia Europe in Luzern, Switzerland, Rajat is driving the firm’s growth and expansion in the region. He oversees foundational setup, business and team development, and operational strategy to establish Viscadia’s strong presence in Europe.",
    paraseventteen: "Market Research",
    paraeighteen: "Oncology",
    paranineteen: "Women’s Health",
    paratwenty: "BA in Economics",
    paratwentyone: "Ramapo College of New Jersey",
    paratwentytwo: "BS in Environmental Engineering",
    paratwentythree: "Women’s Health",
    paratwentyfour: "BS in Mechanical Engineering",
    paratwentynineteen: "Thapar University",
    parathirtyone: "ZS Associates",
    parathiryfive: "Rare Disease",

    parathirtyfourtyone: "Cardiovascular Disease",
  },
];

function Leadership() {
  const leader = leaders[0]; // pick first leader

  return (
    <section className="bg-white mt-[60px]   md:mt-[80px] text-gray-900  md:py-12">
      <div className="max-w-[1028px] mx-auto">
        <div className=" xl:px-0 pb-15 pt-5 sm:pt-0 sm:pb-6 md:pb-16  px-3 md:px-2">
          <Link href="/leadership" className="inline-block">
            <p className="text-base text-[#13D66] font-light hover:text-black cursor-pointer transition-colors">
              &lt; Back
            </p>
          </Link>
        </div>

        <div className="grid grid-cols-12  xl:px-0 px-3 md:px-5 gap-8 md:gap-12 items-center">
          <div className="space-y-6 satishk pt-8 sm:pt-0 col-span-12 md:col-span-7  order-2 md:order-1">
            <div>
              <h1 className="text-4xl lg:text-6xl font-light text-black mb-3 leading-tight">
                {leader.name}
              </h1>
              <h2 className="text-xl lg:text-2xl font-light text-black mb-6">
                {leader.role}
              </h2>
            </div>
            <p className="text-[#63666A] font-light leading-6 text-base lg:text-base mb-8">
              {leader.description}
            </p>
            <div className="flex items-center">
              <a
                href={leader.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:opacity-80 transition-opacity"
              >
                <img
                  src="/casestudies/linkedin.png"
                  alt="LinkedIn Profile"
                  className="h-8 w-auto"
                />
              </a>
            </div>
          </div>

          {/* Right - Image */}
          <div className="flex justify-center lg:justify-end col-span-12 md:col-span-5 order-1 md:order-2">
            <div className="relative overflow-hidden shadow-lg">
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full max-w-full sm:px-0 px-2 sm:max-w-[430px] h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="bg-[#ECECEC] pt-10 pb-10 experienceleaderhsip  px-4 md:px-5 mt-10 md:mt-14">
        <div className="max-w-[1028px] mx-auto">
          {/* Heading */}
          <h2 className="text-[34px] font-light text-black">
            {leader.paraone}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-15">
            {/* Left Section */}
            <div className="space-y-4 mt-4 col-span-7">
              <p className="text-[#63666A] font-light text-[14px] leading-relaxed">
                {leader.paratwo}
              </p>
              <p className="text-[#63666A] font-light text-[14px] leading-relaxed">
                {leader.parathree}
              </p>
            </div>

            {/* Right Section */}
            <div className="mt-4 col-span-5">
              <p className="font-light text-base text-black">
                {leader.parafour}
              </p>
              <div className="space-y-4 justify-between flex mt-6">
                <p className="text-base font-light text-black">
                  {leader.parathirtyone}
                </p>

                <p className="text-base font-light text-black">
                  {leader.paraseven}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expertise */}
      <div className="grid grid-cols-1 sm:gap-0 gap-8 md:grid-cols-3 xl:px-0 px-5 mt-15 mb-9 max-w-[1028px] justify-center mx-auto">
        {/* Business Expertise */}
        <div className="text-center space-y-5">
          <img src={leader.imgone} className="mx-auto rotate-270" />
          <p className="text-xl font-light">{leader.paranine}</p>
          <p className="text-base font-light">{leader.parathirteen}</p>
          <p className="text-base font-light">{leader.parafive}</p>
          <p className="text-base font-light">{leader.parafifteen}</p>
          <p className="text-base font-light">{leader.parafouteen}</p>
          <p className="text-base font-light">{leader.parathirtysix}</p>
          <p className="text-base font-light">{leader.parathirtyseven}</p>
          <p className="text-base font-light">{leader.parathirtyeight}</p>
          <p className="text-base font-light">{leader.parathirtyfourty}</p>
        </div>

        {/* Therapeutic Expertise */}
        <div className="text-center space-y-5">
          <img src={leader.imgtwo} className="mx-auto" />
          <p className="text-xl font-light">{leader.paraten}</p>
          <p className="text-base font-light">{leader.paraeighteen}</p>
          <p className="text-base font-light">{leader.parathiryfive}</p>
          <p className="text-base font-light">{leader.parathirtyfourtyone}</p>
        </div>

        {/* Education */}
        <div className="text-center space-y-5">
          <img src={leader.imgthree} className="mx-auto" />
          <p className="text-xl font-light">{leader.paratwnetyfour}</p>
          <p className="text-base text-[#000000] font-light ">
            {leader.paratwentytwo} <br />
            <i className="text-[12px] text-[#63666A] font-light">
              {leader.paratwentynineteen}
            </i>
          </p>
          <p className="text-base text-[#000000] font-light mt-6">
            {leader.paratwnetyseven} <br />
            <i className="text-[12px] text-[#63666A] font-light">
              {leader.paratwentyeight}
            </i>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Leadership;
>>>>>>> 9b05e43e57ec0c4eb1b0c1ace5848bf1fa11f8e6
