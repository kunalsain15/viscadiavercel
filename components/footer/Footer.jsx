"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#63666A] h-full lg:h-[330px] text-white">
      <div className="max-w-7xl mx-auto 2xl:max-w-[1550px] px-4 sm:px-6 lg:px-13 py-7 lg:w-[90%]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-[18px]  pt-2 font-light mb-5 sm:mb-5 font-arial">
              Driving decisions one forecast at a time™.
            </h2>
            <div className="flex sm:space-x-4">
              <a
                href="https://www.linkedin.com/company/viscadia-inc-/"
                className="inline-block w-10 h-10 sm:w-9 sm:h-9"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="25"
                  viewBox="0 0 229 229"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M57.0397 71.652V229H0.00429378V71.652H57.0397ZM143.017 71.3612V80.6329C151.343 75.2591 160.944 72.135 175.504 72.135C222.924 72.135 229 108.95 229 141.021V228.996H171.678V145.406C171.678 131.348 166.648 128.683 157.348 128.683C148.506 128.683 143.017 131.492 143.017 145.406V228.996H85.6951V71.3612H143.017ZM28.5177 0C44.2526 0 57.0354 12.797 57.0354 28.5175C57.0354 44.238 44.2526 57.0351 28.5176 57.0351C12.7972 57.0351 0 44.238 0 28.5174C0 12.7972 12.7971 0 28.5177 0Z"
                    fill="white"
                  />
                </svg>
              </a>
            </div>

            <div className="mb-5 text-center md:text-left">
              <Link
                href="/contact-us"
                className="text-[16px] font-normal mt-6 sm:mt-6 inline-block px-8 sm:px-6 py-3 sm:py-2 text-sm  text-white bg-[#BD302B] hover:bg-[#a70d08] transition-all duration-300 border"
              >
                Contact Us
              </Link>
            </div>
            <p className="text-[18px] text-white font-arial font-light">
              United States | Switzerland | India
            </p>
          </div>

          <div className="flex sm:space-y-0 pt-2 space-y-6 justify-center gap-9 sm:gap-27">
            <div className="flex flex-col sm:items-center md:items-start">
              <h2 className="text-2xl md:text-[21px] text-left text-white font-normal mb-4 font-arial">
                Useful Links
              </h2>
              <ul className="space-y-4 text-left md:text-left">
                <li>
                  <Link
                    href="/case-studies/"
                    className="text-white text-[18px] font-light"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/expertise/"
                    className="text-white text-[18px] font-light"
                  >
                    Our Expertise
                  </Link>
                </li>
                <li>
                  <Link
                    href="/view"
                    className="text-white text-[18px] font-light"
                  >
                    Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/webinars/"
                    className="text-white text-[16px] font-light"
                  >
                    Webinars
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col items-center md:items-start ">
              <h2 className="text-2xl text-left md:text-[21px] text-white font-normal mb-4 font-arial">
                Company
              </h2>
              <ul className="space-y-4 text-left md:text-left">
                <li>
                  <Link
                    href="/about-us/"
                    className="text-white text-[18px] font-light"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/leadership/"
                    className="text-white text-[18px] font-light"
                  >
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link
                    href="/life-at-viscadia"
                    className="text-white text-[18px] font-light"
                  >
                    Life at Viscadia
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers/"
                    className="text-white text-[18px] font-light"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 text-center">
          <p className="text-[12px] text-white font-arial font-light leading-relaxed">
            © 2025 Viscadia Inc. All Rights Reserved.
            <br className="block sm:hidden" /> {/* Line break only on mobile */}
            <a
              href="/privacy-policy"
              className="text-white underline text-[13px] font-light ml-1"
            >
              Privacy Policy
            </a>{" "}
            <a
              href="/terms-of-use"
              className="text-white underline text-[12px] font-light ml-1"
            >
              Terms of Use
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
