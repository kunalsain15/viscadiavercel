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
                            Satish K. Kauta
                        </span>
                        <span className="text-lg font-normal font-['Open_Sans'] text-[#163D66]">
                            Founder & CEO
                        </span>
                        <p className="text-base font-normal font-['Open_Sans'] text-black">
                            Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and AbbVie, Satish also has deep experience in market research, new product planning, and business development. As a career-long forecaster, Satish was inspired to build a company with a focused mission to empower the life sciences industry with clarity and confidence through forecasting.
                        </p>
                        <a href="https://www.linkedin.com/in/satishkauta" className="w-12 h-12">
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
                        <img fetchpriority="high" decoding="async" width="796" height="476" src="https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide.webp" class="attachment-full size-full wp-image-23010" alt="" srcset="https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide.webp 796w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-644x385.webp 644w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-642x384.webp 642w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-768x459.webp 768w, https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1_wide-398x238.webp 398w" sizes="(max-width: 796px) 100vw, 796px" />
                    </div>
                </div>
            </div>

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
                            Satish has provided ongoing forecasting support for multibillion-dollar portfolios and also has extensive experience delivering strategic and analytical support for product launches in a wide variety of therapeutic areas.
                        </p>
                        <p className="text-[#474748] font-sans text-base">
                            Satish’s commitment to delivering clear, focused forecasts is the driving force behind Viscadia. He believes that the only way to achieve continuous growth is to design detailed, flexible plans built on a solid foundation of data.
                        </p>
                    </div>

                    {/* Previous Leadership Roles Heading */}
                    <div className="mb-10">
                        <h2 className="text-[#133D66] font-sans text-base">
                            Prior to founding Viscadia, Satish held a variety of roles at:
                        </h2>
                    </div>

                    {/* Leadership Roles Grid */}
                    <div className="flex flex-col md:flex-row gap-10 md:gap-20">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-4">
                            <span className="text-[#133D66] font-sans text-base font-semibold">
                                AbbVie
                            </span>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Ther-Rx Corporation
                            </h2>
                        </div>
                        {/* Column 2 */}
                        <div className="flex flex-col gap-4">
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Pfizer
                            </h2>
                            <h2 className="text-[#133D66] font-sans text-base font-semibold">
                                Organon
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
                            Business Development & Licensing
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Forecasting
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
                            Cardiology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Oncology
                        </span>
                        <span className="text-base font-normal font-['Open_Sans'] text-black">
                            Women’s Health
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
                            MBA, Olin Business School
                            Washington University in St. Louis
                        </span>
                        <p className="text-base font-normal italic font-['Open_Sans'] text-black">
                            BA in Economics
                            Ramapo College of New Jersey
                        </p>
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
    id: 1,
    image: "/casestudies/SKK-LinkedIn-1-1.webp",
    name: "Satish K. Kauta",
    role: "Founder & CEO",
    description:
      "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and AbbVie, Satish also has deep experience in market research, new product planning, and business development. As a career-long forecaster, Satish was inspired to build a company with a focused mission to empower the life sciences industry with clarity and confidence through forecasting.",
    linkedIn: "https://www.linkedin.com/in/satishkauta",
    paraone: "Experience",
    paratwo:
      "Satish has provided ongoing forecasting support for multibillion-dollar portfolios and also has extensive experience delivering strategic and analytical support for product launches in a wide variety of therapeutic areas",
    parathree:
      "Satish's commitment to delivering clear, focused forecasts is the driving force behind Viscadia. He believes that the only way to achieve continuous growth is to design detailed, flexible plans built on a solid foundation of data.",
    parafour: "Prior to founding Viscadia, Satish held a variety of roles at:",
    parafive: "AbbVie",
    parasix: "Ther-Rx Corporation",
    paraseven: "Pfizer",
    paraeight: "Organon",
    imgone: "/casestudies/Expertise.png",
    imgtwo: "/casestudies/Therapuetic.png",
    imgthree: "/casestudies/Education.png",
    paranine: "BUSINESS EXPERTISE",
    parathirteen: "Business Development & Licensing",
    parafouteen: "Forecasting",
    parafifteen: "Market Research",
    paraeighteen: "Cardiology",
    paraten: "THERAPEUTIC EXPERTISE",
    parathirtyfourtyone: "Women’s Health",
    parathiryfive: "Oncology",
    paratwnetyfour: "EDUCATION",
    paratwentytwo: "MBA, Olin Business School",
    paratwentynineteen: "Washington University in St. Louis",
    paratwnetyseven: "BA in Economics",
    paratwentyeight: "Ramapo College of New Jersey",
  },
];

function Leadership() {
  const leader = leaders[0];

  return (
    <section className="bg-white mt-[60px]   md:mt-[80px] text-gray-900  md:py-12">
      <div className="max-w-[1028px] mx-auto">
        <div className=" xl:px-0 pb-15 pt-5 sm:pt-0 sm:pb-6 md:pb-16  px-3 md:px-2">
          <Link href="/leadership" className="inline-block ">
            <p className="text-[18px] md:text-base font-light text-[#676767] hover:text-black cursor-pointer transition-colors">
              &lt; Back
            </p>
          </Link>
        </div>

        <div className="grid grid-cols-12  xl:px-0 px-3 md:px-5 gap-8 md:gap-12 items-center">
          <div className="space-y-6 satishk pt-8 sm:pt-0 col-span-12 md:col-span-7  order-2 md:order-1">
            <div>
              <h1 className="text-3xl lg:text-6xl font-light text-black mb-2 md:mb-3 leading-snug md:leading-tight">
                {leader.name}
              </h1>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-black mb-4 md:mb-6">
                {leader.role}
              </h2>
            </div>
            <p className="text-[#63666A] font-light leading-relaxed text-sm sm:text-base mb-6 md:mb-8">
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
                  className="h-6 w-auto md:h-8"
                />
              </a>
            </div>
          </div>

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
          <h2 className="text-2xl sm:text-[34px] font-light text-black">
            {leader.paraone}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-10 md:gap-22">
            {/* Left */}
            <div className="space-y-3 md:space-y-4 mt-4">
              <p className="text-[#63666A] font-light text-sm sm:text-[14px] leading-relaxed">
                {leader.paratwo}
              </p>
              <p className="text-[#63666A] font-light text-sm sm:text-[14px] leading-relaxed">
                {leader.parathree}
              </p>
            </div>

            {/* Right */}
            <div className="mt-4">
              <p className="font-light text-sm sm:text-base text-black">
                {leader.parafour}
              </p>
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-20 mt-6 items-start sm:items-center">
                <div className="space-y-2">
                  <p className="text-sm sm:text-base font-light text-black">
                    {leader.parafive}
                  </p>
                  <p className="text-sm sm:text-base font-light text-black">
                    {leader.parasix}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm sm:text-base font-light text-black">
                    {leader.paraseven}
                  </p>
                  <p className="text-sm sm:text-base font-light text-black">
                    {leader.paraeight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expertise */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-0 xl:px-0 px-4 md:px-5 mt-12 md:mt-15 mb-9 sm:max-w-[1028px] justify-center mx-auto">
        <div className="text-center space-y-3 md:space-y-5">
          <img
            src={leader.imgone}
            className="mx-auto rotate-270 w-12 md:w-auto"
          />
          <p className="text-lg sm:text-xl font-light">{leader.paranine}</p>
          <p className="text-sm sm:text-base font-light">
            {leader.parathirteen}
          </p>
          <p className="text-sm sm:text-base font-light">
            {leader.parafouteen}
          </p>
          <p className="text-sm sm:text-base font-light">
            {leader.parafifteen}
          </p>
        </div>

        {/* Therapeutic Expertise */}
        <div className="text-center space-y-3 md:space-y-5">
          <img src={leader.imgtwo} className="mx-auto w-12 md:w-auto" />
          <p className="text-lg sm:text-xl font-light">{leader.paraten}</p>
          <p className="text-sm sm:text-base font-light">
            {leader.paraeighteen}
          </p>
          <p className="text-sm sm:text-base font-light">
            {leader.parathiryfive}
          </p>
          <p className="text-sm sm:text-base font-light">
            {leader.parathirtyfourtyone}
          </p>
        </div>

        {/* Education */}
        <div className="text-center space-y-3 md:space-y-5">
          <img src={leader.imgthree} className="mx-auto w-12 md:w-auto" />
          <p className="text-lg sm:text-xl font-light">
            {leader.paratwnetyfour}
          </p>
          <p className="text-sm sm:text-base text-[#000000] font-light ">
            {leader.paratwentytwo} <br />
            <i className="text-[11px] sm:text-[12px] font-light">
              {leader.paratwentynineteen}
            </i>
          </p>
          <p className="text-sm sm:text-base text-[#000000] font-light mt-6 md:mt-10">
            {leader.paratwnetyseven} <br />
            <i className="text-[11px] sm:text-[12px] font-light">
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
