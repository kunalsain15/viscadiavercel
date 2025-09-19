"use client";

import Link from "next/link";
import React, { useState } from "react";

const Footer = () => {
  return (
    <footer className="bg-[#63666A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-[90%]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-2xl md:text-[16px] font-light mb-4 font-arial">
              Driving decisions one forecast at a time™.
            </h2>
            <div className="flex space-x-4 mb-4">
              <a
                href="https://www.linkedin.com/company/viscadia-inc-/"
                className="inline-block w-8 h-8"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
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
              <a
                href="https://twitter.com/#!/Viscadia"
                className="inline-block w-8 h-8 md:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1668.56 1221.19"
                  width="32"
                  height="32"
                >
                  <path
                    d="M283.94,167.31l386.39,516.64L281.5,1104h87.51l340.42-367.76L984.48,1104h297.8L874.15,558.3l361.92-390.99h-87.51l-313.51,338.7l-253.31-338.7H283.94z M412.63,231.77h136.81l604.13,807.76h-136.81L412.63,231.77z"
                    transform="translate(52.39 -25.059)"
                    fill="white"
                  />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/Viscadia"
                className="inline-block w-8 h-8 md:hidden sm:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 147 294"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M100.273 294V161.7H140.439L147 102.9H100.273V74.2608C100.273 59.1198 100.66 44.1 121.817 44.1H143.247V2.06001C143.247 1.42791 124.84 0 106.217 0C67.3259 0 42.974 24.3608 42.974 69.0929V102.9H0V161.7H42.974V294H100.273Z"
                    fill="white"
                  />
                </svg>
              </a>
            </div>
            <div className="mb-4 text-center md:text-left">
              <a
                href="/contact-us"
                className="text-[14px] font-light mt-10 inline-block px-5 py-2 text-sm  text-white bg-[#BD302B] transition-all duration-300 border"
              >
                Contact Us
              </a>
            </div>
            <p className="text-base font-arial font-light">
              United States | Switzerland | India
            </p>
          </div>

          <div className="flex justify-center gap-30">
            <div className="flex flex-col items-center md:items-start">
              <h2 className="text-2xl md:text-[21px] font-light mb-4 font-arial">
                Useful Links
              </h2>
              <ul className="space-y-2 text-center md:text-left">
                <li>
                  <Link
                    href="/case-studies/"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/expertise/"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    Our Expertise
                  </Link>
                </li>
                <li>
                  <Link
                    href="/view-2"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/webinars/"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    Webinars
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <h2 className="text-2xl md:text-[21px] font-light mb-4 font-arial">
                Company
              </h2>
              <ul className="space-y-2 text-center md:text-left">
                <li>
                  <Link
                    href="/about-us/"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/leadership/"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link
                    href="/life-at-viscadia"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    Life at Viscadia
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers/"
                    className="text-white hover:text-gray-300 text-[16px] font-light"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p className="text-[12px] text-white font-arial font-light">
            © 2025 Viscadia Inc. All Rights Reserved.{" "}
            <a
              href="/privacy-policy"
              className="text-white hover:text-gray-300 text-[12px] font-light"
            >
              Privacy Policy
            </a>{" "}
            <a
              href="/terms-of-use"
              className="text-white hover:text-gray-300 text-[12px] font-light"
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
