"use client";
import Link from "next/link";

import React, { useState } from 'react'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = (id) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md w-full flex justify-center items-center">
      <div className="max-w-8xl mx-auto flex items-center justify-between py-3 container">
        {/* Logo */}
        <div className="flex-shrink-0">
          <a href="/">
            <img fetchpriority="high" width="681" height="385" src="https://viscadia.com/wp-content/uploads/2023/08/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" style={{ width: "225px" }} className="attachment-medium size-medium wp-image-22130" alt="" />
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-4 items-center">
          {/* About Viscadia */}
          <div className="relative inline-block text-[16px] font-normal">
            {/* Top-level trigger */}
            <a
              href="https://viscadia.com/about-us/"
              className="inline-block text-[#BD302B] text-[16px] hover:text-[#000000] font-medium peer"
            >
              About Viscadia
            </a>
            {/* First dropdown (opens on hover of top trigger or the panel itself) */}
            <div
              className="
              absolute left-0 top-full mt-0 w-48 bg-white shadow-lg  py-2 z-50
              opacity-0 invisible translate-y-1 pointer-events-none
              transition ease-out duration-150
              peer-hover:opacity-100 peer-hover:visible peer-hover:translate-y-0 peer-hover:pointer-events-auto
              hover:opacity-100 hover:visible hover:translate-y-0 hover:pointer-events-auto
            "
              role="menu"
            >
              <a
                href="https://viscadia.com/core-values/"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
              >
                Our Core Values
              </a>
              <div className="relative">
                <a
                  href="https://viscadia.com/social-impact/"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap peer text-[14px] font-normal"
                >
                  Social Impact
                </a>
                {/* Second dropdown (opens on hover of the item above or this panel) */}
                <div
                  className="
                  absolute left-full top-0 mt-0 w-48 bg-white shadow-lg  py-2 z-50
                  opacity-0 invisible translate-x-1 pointer-events-none
                  transition ease-out duration-150
                  peer-hover:opacity-100 peer-hover:visible peer-hover:translate-x-0 peer-hover:pointer-events-auto
                  hover:opacity-100 hover:visible hover:translate-x-0 hover:pointer-events-auto
                "
                  role="menu"
                >
                  <a
                    href="https://viscadia.com/charity-water/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    charity: water
                  </a>
                  <a
                    href="https://viscadia.com/viscadia-volunteers/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Viscadia Volunteers
                  </a>
                </div>
              </div>
              <a
                href="https://viscadia.com/news-press-releases/"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
              >
                Latest News and Press Releases
              </a>
            </div>
          </div>
          {/* Forecasting Expertise */}
          {/* Container */}
          <div className="relative inline-block">

            {/* Top-level trigger */}
            <Link href="/ForcastingSolution" className="text-[#BD302B] text-[16px] hover:text-[#000000] font-medium peer">
              Forecasting Expertise
            </Link>

            {/* 1) First dropdown (opens on hover of top trigger or the panel itself) */}
            <div
              className="
      absolute left-0 top-full  w-64 bg-white shadow-lg  py-2 z-50
      opacity-0 invisible translate-y-1 pointer-events-none
      transition ease-out duration-150
      peer-hover:opacity-100 peer-hover:visible peer-hover:translate-y-0 peer-hover:pointer-events-auto
      hover:opacity-100 hover:visible hover:translate-y-0 hover:pointer-events-auto
    "
              role="menu"
            >
              {/* Item with nested submenu */}
              <div className="relative">
                <a
                  href="https://viscadia.com/forecasting-solutions/"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap peer text-[14px] font-normal"
                >
                  Custom Forecasting Solutions
                </a>

                {/* 2) Second dropdown (opens on hover of the item above or this panel) */}
                <div
                  className="
          absolute left-full top-0 mt-0 w-56 bg-white shadow-lg  py-2 z-50
          opacity-0 invisible translate-x-1 pointer-events-none
          transition ease-out duration-150
          peer-hover:opacity-100 peer-hover:visible peer-hover:translate-x-0 peer-hover:pointer-events-auto
          hover:opacity-100 hover:visible hover:translate-x-0 hover:pointer-events-auto
        "
                  role="menu"
                >
                  {/* Example nested item with a further submenu (optional) */}
                  <div className="relative">
                    <a
                      href="/market-research/"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap peer text-[14px] font-normal"
                    >
                      Market Research
                    </a>

                    {/* 3) Third dropdown (optional) */}
                    <div
                      className="
              absolute left-full top-0 mt-0 w-56 bg-white shadow-lg  py-2 z-50
              opacity-0 invisible translate-x-1 pointer-events-none
              transition ease-out duration-150
              peer-hover:opacity-100 peer-hover:visible peer-hover:translate-x-0 peer-hover:pointer-events-auto
              hover:opacity-100 hover:visible hover:translate-x-0 hover:pointer-events-auto
            "
                      role="menu"
                    >
                      <a
                        href="https://viscadia.com/demand-studies/"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                      >
                        Demand Studies
                      </a>
                    </div>
                  </div>

                  <a
                    href="/models-and-platforms/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Models and Platforms
                  </a>
                  <a
                    href="/cycle-support/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Cycle Support
                  </a>
                </div>
              </div>

              <a
                href="https://viscadia.com/therapeutic-areas/"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
              >
                Forecasting in Therapeutic Areas
              </a>
              <a
                href="https://viscadia.com/who-we-serve/"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
              >
                Who We Serve – Clients and Partners
              </a>
            </div>
          </div>
          {/* Case Studies & White Papers */}
          <div className="relative dropdown group">
            <a href="https://viscadia.com/case-studies/" className="text-[#BD302B] hover:text-[#000000] font-medium">
              Case Studies & White Papers
            </a>
            <div className="dropdown-menu absolute left-0  w-48 bg-white shadow-lg  py-2 z-10">
              <a href="https://viscadia.com/case-studies/#case_studies" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-[14px] font-normal">
                Case Studies
              </a>
              <a href="https://viscadia.com/case-studies/#white_papers" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-[14px] font-normal">
                White Papers
              </a>
            </div>
          </div>
          {/* Leadership */}
          <a href="https://viscadia.com/leadership/" className="text-[#BD302B] hover:text-[#000000] font-medium">
            Leadership
          </a>
          {/* Events & Webinars */}
          <div className="relative inline-block">
            {/* Top-level trigger */}
            <a
              href="#"
              className="inline-block text-[#BD302B] hover:text-[#000000] font-medium peer"
            >
              Events & Webinars
            </a>
            {/* First dropdown (opens on hover of top trigger or the panel itself) */}
            <div
              className="
              absolute left-0 top-full  w-30 bg-white shadow-lg  py-2 z-50
              opacity-0 invisible translate-y-1 pointer-events-none
              transition ease-out duration-150
              peer-hover:opacity-100 peer-hover:visible peer-hover:translate-y-0 peer-hover:pointer-events-auto
              hover:opacity-100 hover:visible hover:translate-y-0 hover:pointer-events-auto
            "
              role="menu"
            >
              <div className="relative">
                <a
                  href="/events/"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap peer text-[14px] font-normal"
                >
                  Events
                </a>
                {/* Second dropdown (opens on hover of the item above or this panel) */}
                <div
                  className="
                  absolute left-full top-0 mt-0 w-40 bg-white shadow-lg  py-2 z-50
                  opacity-0 invisible translate-x-1 pointer-events-none
                  transition ease-out duration-150
                  peer-hover:opacity-100 peer-hover:visible peer-hover:translate-x-0 peer-hover:pointer-events-auto
                  hover:opacity-100 hover:visible hover:translate-x-0 hover:pointer-events-auto
                "
                  role="menu"
                >
                  <a
                    href="https://viscadia.com/intellus-institute-2025/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    INTELLUS INSTITUTE 2025
                  </a>
                  <a
                    href="https://viscadia.com/fpw-2025/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    FPW 2025
                  </a>
                  <a
                    href="https://viscadia.com/bio-international-convention-2025/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    BIO 2025
                  </a>
                  <a
                    href="https://viscadia.com/pmsa-usa-2025/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    PMSA USA 2025
                  </a>
                  <a
                    href="https://viscadia.com/pmrc-eu-2025/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    PMRC EU 2025
                  </a>
                  <a
                    href="https://viscadia.com/intellus-summit-2025/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    INTELLUS SUMMIT 2025
                  </a>
                  <a
                    href="https://viscadia.com/pmrc-2025-usa/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    PMRC USA 2025
                  </a>
                  <a
                    href="https://viscadia.com/new-product-planning-summit/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    NPP 2024
                  </a>
                </div>
              </div>
              <div className="relative">
                <a
                  href="https://viscadia.com/webinars/"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap peer text-[14px] font-normal"
                >
                  Webinars
                </a>
                {/* Second dropdown (opens on hover of the item above or this panel) */}
                <div
                  className="
                  absolute left-full top-0 mt-0 w-64 bg-white shadow-lg  py-2 z-50
                  opacity-0 invisible translate-x-1 pointer-events-none
                  transition ease-out duration-150
                  peer-hover:opacity-100 peer-hover:visible peer-hover:translate-x-0 peer-hover:pointer-events-auto
                  hover:opacity-100 hover:visible hover:translate-x-0 hover:pointer-events-auto
                "
                  role="menu"
                >
                  <a
                    href="https://viscadia.com/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Unpacking Vaccine Forecasting
                  </a>
                  <a
                    href="https://viscadia.com/developing_successful_eu_pharma_and_medtech_forecasts/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    {/* Developing Successful EU Pharma and MedTech Forecasts */}
                  </a>
                  <a
                    href="/strategies-for-developing-successful-global-med-tech-forecasts"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Global Med Tech Forecasts
                  </a>
                  <a
                    href="https://viscadia.com/forecasting-cervical-cancer-treatment-trends-and-events/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Forecasting Cervical Cancer
                  </a>
                  <a
                    href="/incorporating-risk-in-early-stage-forecasts/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    {/* Incorporating Risk in Early-Stage Forecasts */}
                  </a>
                  <a
                    href="https://viscadia.com/begin-with-the-end-in-mind/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Begin with the End in Mind
                  </a>
                  <a
                    href="/estimating-bolus-patients/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Estimating Bolus Patients
                  </a>
                  <a
                    href="/breastcancerwebinar/"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 whitespace-nowrap text-[14px] font-normal"
                  >
                    Breast Cancer Forecasting
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Join Viscadia */}
          <div className="relative dropdown group">
            <a href="https://viscadia.com/join-viscadia/" className="text-[#BD302B] hover:text-[#000000] font-medium">
              Join Viscadia
            </a>
            <div className="dropdown-menu absolute left-0  w-48 bg-white shadow-lg  py-2 z-10">
              <a href="https://viscadia.com/life-at-viscadia/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-[14px] font-normal">
                Life at Viscadia
              </a>
              <a href="https://viscadia.com/careers/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-[14px] font-normal">
                Careers
              </a>
            </div>
          </div>
        </nav>
        <div>
          {/* Contact Us Button */}
          <a href="/contact-us/" className="py-2.5 px-5 bg-white text-[#BD302B] fill-[#BD302B] text-base font-light hover:bg-[#BD302B] hover:text-white border border-[#BD302B]">
            Contact Us
          </a>
        </div>

        {/* Hamburger Menu */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu} className="text-gray-700 focus:outline-none">
            <svg className="h-6 w-6" fill="none" stroke="#494C4F" viewBox="0 0 567 400">
              <path d="M33.666 200H533.666" strokeWidth="66.6667" strokeLinecap="round"></path>
              <path d="M33.666 366.666H533.666" strokeWidth="66.6667" strokeLinecap="round"></path>
              <path d="M33.666 33.334H533.666" strokeWidth="66.6667" strokeLinecap="round"></path>
            </svg>
            <span className="elementor-screen-only">Menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-white shadow-lg`}>
        <nav className="px-4 py-4">
          {/* About Viscadia */}
          <div className="relative inline-block">
            {/* Parent Item */}
            <div className="group">
              <a
                href="https://viscadia.com/about-us/"
                className="flex justify-between items-center py-2 px-4 text-gray-700 font-medium hover:bg-gray-100 rounded"
              >
                About Viscadia
                <svg
                  className="h-4 w-4 ml-2 inline"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </a>

              {/* First Level Dropdown */}
              <div className="absolute left-0 top-full mt-1 hidden w-64 bg-white border border-gray-200 rounded-md shadow-lg group-hover:block z-20">
                <a
                  href="https://viscadia.com/core-values/"
                  className="block py-2 px-4 text-gray-700 hover:bg-gray-100 "
                >
                  Our Core Values
                </a>

                {/* Nested Dropdown Wrapper */}
                <div className="relative group">
                  <a
                    href="https://viscadia.com/social-impact/"
                    className="flex justify-between items-center py-2 px-4 text-gray-700 hover:bg-gray-100"
                  >
                    Social Impact
                    <svg
                      className="h-4 w-4 ml-2 inline"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </a>

                  {/* Second Level Dropdown */}
                  <div className="absolute left-full top-0 hidden w-64 bg-white border border-gray-200 rounded-md shadow-lg group-hover:block z-30">
                    <a
                      href="https://viscadia.com/charity-water/"
                      className="block py-2 px-4 text-gray-700 hover:bg-gray-100"
                    >
                      charity: water
                    </a>
                    <a
                      href="https://viscadia.com/viscadia-volunteers/"
                      className="block py-2 px-4 text-gray-700 hover:bg-gray-100"
                    >
                      Viscadia Volunteers
                    </a>
                  </div>
                </div>

                <a
                  href="https://viscadia.com/news-press-releases/"
                  className="block py-2 px-4 text-gray-700 hover:bg-gray-100"
                >
                  Latest News and Press Releases
                </a>
              </div>
            </div>
          </div>


          {/* Forecasting Expertise */}
          <div className="dropdown">
            <div className="flex justify-between items-center">
              <a href="https://viscadia.com/expertise/" className="block py-2 text-gray-900 font-medium">
                Forecasting Expertise
              </a>
              <button onClick={() => toggleDropdown('forecasting')} className="dropdown-toggle text-gray-700 focus:outline-none">
                <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
            </div>
            <div className={`${openDropdowns['forecasting'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
              <div className="dropdown">
                <div className="flex justify-between items-center">
                  <a href="https://viscadia.com/forecasting-solutions/" className="block py-2 text-gray-700">
                    Custom Forecasting Solutions
                  </a>
                  <button onClick={() => toggleDropdown('forecasting-solutions')} className="dropdown-toggle text-gray-700 focus:outline-none">
                    <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </div>
                <div className={`${openDropdowns['forecasting-solutions'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
                  <div className="dropdown">
                    <div className="flex justify-between items-center">
                      <a href="/market-research/" className="block py-2 text-gray-700">
                        Market Research
                      </a>
                      <button onClick={() => toggleDropdown('market-research')} className="dropdown-toggle text-gray-700 focus:outline-none">
                        <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </button>
                    </div>
                    <div className={`${openDropdowns['market-research'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
                      <a href="https://viscadia.com/demand-studies/" className="block py-2 text-gray-700">
                        Demand Studies
                      </a>
                    </div>
                  </div>
                  <a href="/models-and-platforms/" className="block py-2 text-gray-700">
                    Models and Platforms
                  </a>
                  <a href="/cycle-support/" className="block py-2 text-gray-700">
                    Cycle Support
                  </a>
                </div>
              </div>
              <a href="https://viscadia.com/therapeutic-areas/" className="block py-2 text-gray-700">
                Forecasting in Therapeutic Areas
              </a>
              <a href="https://viscadia.com/who-we-serve/" className="block py-2 text-gray-700">
                Who We Serve – Clients and Partners
              </a>
            </div>
          </div>

          {/* Case Studies & White Papers */}
          <div className="dropdown">
            <div className="flex justify-between items-center">
              <a href="https://viscadia.com/case-studies/" className="block py-2 text-gray-700 font-medium">
                Case Studies & White Papers
              </a>
              <button onClick={() => toggleDropdown('case-studies')} className="dropdown-toggle text-gray-700 focus:outline-none">
                <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
            </div>
            <div className={`${openDropdowns['case-studies'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
              <a href="https://viscadia.com/case-studies/#case_studies" className="block py-2 text-gray-700">
                Case Studies
              </a>
              <a href="https://viscadia.com/case-studies/#white_papers" className="block py-2 text-gray-700">
                White Papers
              </a>
            </div>
          </div>

          {/* Leadership */}
          <a href="https://viscadia.com/leadership/" className="block py-2 text-gray-700 font-medium">
            Leadership
          </a>

          {/* Events & Webinars */}
          <div className="dropdown">
            <div className="flex justify-between items-center">
              <a href="#" className="block py-2 text-gray-700 font-medium">
                Events & Webinars
              </a>
              <button onClick={() => toggleDropdown('events-webinars')} className="dropdown-toggle text-gray-700 focus:outline-none">
                <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
            </div>
            <div className={`${openDropdowns['events-webinars'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
              <div className="dropdown">
                <div className="flex justify-between items-center">
                  <a href="/events/" className="block py-2 text-gray-700">
                    Events
                  </a>
                  <button onClick={() => toggleDropdown('events')} className="dropdown-toggle text-gray-700 focus:outline-none">
                    <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </div>
                <div className={`${openDropdowns['events'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
                  <a href="https://viscadia.com/intellus-institute-2025/" className="block py-2 text-gray-700">
                    INTELLUS INSTITUTE 2025
                  </a>
                  <a href="https://viscadia.com/fpw-2025/" className="block py-2 text-gray-700">
                    FPW 2025
                  </a>
                  <a href="https://viscadia.com/bio-international-convention-2025/" className="block py-2 text-gray-700">
                    BIO 2025
                  </a>
                  <a href="https://viscadia.com/pmsa-usa-2025/" className="block py-2 text-gray-700">
                    PMSA USA 2025
                  </a>
                  <a href="https://viscadia.com/pmrc-eu-2025/" className="block py-2 text-gray-700">
                    PMRC EU 2025
                  </a>
                  <a href="https://viscadia.com/intellus-summit-2025/" className="block py-2 text-gray-700">
                    INTELLUS SUMMIT 2025
                  </a>
                  <a href="https://viscadia.com/pmrc-2025-usa/" className="block py-2 text-gray-700">
                    PMRC USA 2025
                  </a>
                  <a href="https://viscadia.com/new-product-planning-summit/" className="block py-2 text-gray-700">
                    NPP 2024
                  </a>
                </div>
              </div>
              <div className="dropdown">
                <div className="flex justify-between items-center">
                  <a href="https://viscadia.com/webinars/" className="block py-2 text-gray-700">
                    Webinars
                  </a>
                  <button onClick={() => toggleDropdown('webinars')} className="dropdown-toggle text-gray-700 focus:outline-none">
                    <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </div>
                <div className={`${openDropdowns['webinars'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
                  <a href="https://viscadia.com/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals/" className="block py-2 text-gray-700">
                    Unpacking Vaccine Forecasting
                  </a>
                  <a href="https://viscadia.com/developing_successful_eu_pharma_and_medtech_forecasts/" className="block py-2 text-gray-700">
                    Developing Successful EU Pharma and MedTech Forecasts
                  </a>
                  <a href="/strategies-for-developing-successful-global-med-tech-forecasts" className="block py-2 text-gray-700">
                    Global Med Tech Forecasts
                  </a>
                  <a href="https://viscadia.com/forecasting-cervical-cancer-treatment-trends-and-events/" className="block py-2 text-gray-700">
                    Forecasting Cervical Cancer
                  </a>
                  <a href="/incorporating-risk-in-early-stage-forecasts/" className="block py-2 text-gray-700">
                    Incorporating Risk in Early-Stage Forecasts
                  </a>
                  <a href="https://viscadia.com/begin-with-the-end-in-mind/" className="block py-2 text-gray-700">
                    Begin with the End in Mind
                  </a>
                  <a href="/estimating-bolus-patients/" className="block py-2 text-gray-700">
                    Estimating Bolus Patients
                  </a>
                  <a href="/breastcancerwebinar/" className="block py-2 text-gray-700">
                    Breast Cancer Forecasting
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Join Viscadia */}
          <div className="dropdown">
            <div className="flex justify-between items-center">
              <a href="https://viscadia.com/join-viscadia/" className="block py-2 text-gray-700 font-medium">
                Join Viscadia
              </a>
              <button onClick={() => toggleDropdown('join-viscadia')} className="dropdown-toggle text-gray-700 focus:outline-none">
                <svg className="h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
            </div>
            <div className={`${openDropdowns['join-viscadia'] ? 'block' : 'hidden'} dropdown-menu pl-4`}>
              <a href="https://viscadia.com/life-at-viscadia/" className="block py-2 text-gray-700">
                Life at Viscadia
              </a>
              <a href="https://viscadia.com/careers/" className="block py-2 text-gray-700">
                Careers
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar















// "use client"
// import React, { useState } from 'react';
// import { ChevronDown } from 'lucide-react';

// const Navbar = () => {
//     const [activeDropdown, setActiveDropdown] = useState(null);
//     const [activeTab, setActiveTab] = useState('Leadership');
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//     const handleMouseEnter = (dropdown) => {
//         setActiveDropdown(dropdown);
//     };

//     const handleMouseLeave = () => {
//         setActiveDropdown(null);
//     };

//     const handleTabClick = (tabName) => {
//         setActiveTab(tabName);
//     };

//     const toggleMobileMenu = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//     };

//     return (
//         <div className="relative px-10 py-2">
//             {/* Main Navigation Bar */}
//             <nav className="bg-white relative z-50">
//                 <div className="mx-auto">
//                     <div className="flex justify-between items-center h-[72px] ">
//                         {/* Logo */}
//                         <div className="flex items-center">
//                             {/* Logo Icon - recreating the V shape */}
//                             <div>
//                                 <img src="/commonnavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[54px]" alt="Flowbite Logo" />
//                             </div>

//                         </div>

//                         {/* Mobile menu button */}
//                         <button
//                             onClick={toggleMobileMenu}
//                             className="md:hidden p-2"
//                         >
//                             <div className="w-6 h-5 relative flex flex-col justify-between">
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                                 <span className="block h-0.5 bg-gray-600"></span>
//                             </div>
//                         </button>

//                         {/* Desktop Navigation Menu */}
//                         <div className="hidden md:flex items-center">{/* Navigation content remains the same */}
//                             {/* About Viscadia */}
//                             <a
//                                 href="#"
//                                 onClick={() => handleTabClick('About Viscadia')}
//                                 className={`px-2 py-8 text-base font-normal transition-colors duration-200 h-[72px] flex items-center ${activeTab === 'About Viscadia'
//                                     ? 'text-gray-900 font-normal border-b-4 border-black'
//                                     : 'text-[#BD302B] hover:text-red-600'
//                                     }`}
//                             >
//                                 About Viscadia
//                             </a>

//                             {/* Forecasting Expertise - Dropdown */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('forecasting')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Forecasting Expertise')}
//                                     className={`relative tracking-wide px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Forecasting Expertise'
//                                         ? 'text-gray-900 font-normal after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                         : 'text-[#BD302B] hover:text-red-600'
//                                         }`}
//                                 >
//                                     Forecasting Expertise
//                                 </button>
//                                 {activeDropdown === 'forecasting' && (
//                                     <div className="absolute tracking-wide top-[70px] left-0 w-[280px] bg-white shadow-xl  z-50">
//                                         <div className="">
//                                             <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B] font-normal">
//                                                 Custom Forecasting Solutions
//                                             </a>
//                                             <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B] font-normal">
//                                                 Forecasting in Therapeutic Areas
//                                             </a>
//                                             <a href="#" className="block px-6 py-1 text-sm text-[#63666A] hover:text-[#BD302B] font-normal">
//                                                 Who We Serve – Clients and Partners
//                                             </a>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Case Studies & White Papers */}
//                             <a
//                                 href="#"
//                                 onClick={() => handleTabClick('Case Studies & White Papers')}
//                                 className={`relative px-2 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Case Studies & White Papers'
//                                     ? 'text-black after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[4px] after:bg-black'
//                                     : 'text-[#BD302B] font-light hover:text-[#BD302B]'
//                                     }`}
//                             >
//                                 Case Studies & White Papers
//                             </a>

//                             {/* Leadership - Dropdown - ACTIVE */}
//                             <div
//                                 className="relative"
//                                 onMouseEnter={() => handleMouseEnter('leadership')}
//                                 onMouseLeave={handleMouseLeave}
//                             >
//                                 <button
//                                     onClick={() => handleTabClick('Leadership')}
//                                     className={`relative px-2 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Leadership'
//                                         ? 'text-black after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[4px] after:bg-black'
//                                         : 'text-[#BD302B] font-light hover:text-[#BD302B]'
//                                         }`}
//                                 >
//                                     Leadership
//                                 </button>

//                                 {activeDropdown === 'leadership' && (
//                                     <div className="absolute tracking-wide top-full left-0 w-[220px] bg-white shadow-xl  z-50">
//                                         <div className="py-4">
//                                             <a href="#" className="block px-6 py-3 text-base text-gray-600 hover:bg-red-50 hover:text-[#BD302B]">
//                                                 Market Research
//                                             </a>
//                                             <a href="#" className="block px-6 py-3 text-base text-gray-600 hover:bg-red-50 hover:text-[#BD302B]">
//                                                 Models and Platforms
//                                             </a>
//                                             <a href="#" className="block px-6 py-3 text-base text-gray-600 hover:bg-red-50 hover:text-[#BD302B]">
//                                                 Cycle Support
//                                             </a>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>


//                             {/* Events & Webinars */}
//                             <a
//                                 href="#"
//                                 onClick={() => handleTabClick('Events & Webinars')}
//                                 className={`relative px-4 py-8 text-base font-normal flex items-center h-[72px] ${activeTab === 'Events & Webinars'
//                                     ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                     : 'text-[#BD302B] hover:text-[#BD302B]'
//                                     }`}

//                             >
//                                 Events & Webinars
//                             </a>

//                             {/* Join Viscadia */}
//                             <a
//                                 href="#"
//                                 onClick={() => handleTabClick('Join Viscadia')}
//                                 className={`px-4 py-8 text-base font-normal transition-colors duration-200 h-[72px] flex items-center ${activeTab === 'Join Viscadia'
//                                     ? 'text-black font-light border-b-4 border-black'
//                                     : 'text-[#BD302B] hover:text-red-600'
//                                     }`}
//                             >
//                                 Join Viscadia
//                             </a>
//                         </div>

//                         {/* Desktop Contact Us Button */}
//                         <div className="hidden md:flex items-center ">
//                             <button className="bg-white text-[#BD302B] fill-[#BD302B] text-base font-light border border-[#BD302B] px-5 py-2 ">
//                                 Contact Us
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </nav>

//             {/* Mobile Menu */}
//             <div className={`md:hidden bg-white border-b border-gray-100 relative z-50 transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
//                 }`}>
//                 <div className="px-4 py-4 space-y-2">
//                     <div className="flex justify-between items-center mb-4">
//                         <div className="flex items-center">
//                             <img src="/CommonNavbar/Viscadia_logo_with-tagline_red-gray_PANTONE.svg" className="w-full h-[53px]" alt="Flowbite Logo" />
//                         </div>
//                         <button
//                             onClick={toggleMobileMenu}
//                             className="p-2"
//                         >
//                             <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                             </svg>
//                         </button>
//                     </div>

//                     <div className="space-y-1 pt-4">
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('About Viscadia')}
//                             className={`relative px-4 py-8 text-base font-medium flex items-center h-[72px] ${activeTab === 'About Viscadia'
//                                 ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                 : 'text-[#BD302B] hover:text-red-600'
//                                 }`}
//                         >
//                             About Viscadia
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Forecasting Expertise')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Forecasting Expertise' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'
//                                 }`}
//                         >
//                             Forecasting Expertise
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Case Studies & White Papers')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Case Studies & White Papers' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'
//                                 }`}
//                         >
//                             Case Studies & White Papers
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Leadership')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Leadership' ? 'text-[#BD302B] font-normal' : 'text-black font-normal'
//                                 }`}
//                         >
//                             Leadership
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Events & Webinars')}
//                             className={`relative px-4 py-8 text-base font-medium flex items-center h-[72px] ${activeTab === 'Events & Webinars'
//                                 ? 'text-black font-light after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-[6px] after:h-[3px] after:bg-black'
//                                 : 'text-[#BD302B] hover:text-red-600'
//                                 }`}
//                         >
//                             Events & Webinars
//                         </a>
//                         <a
//                             href="#"
//                             onClick={() => handleTabClick('Join Viscadia')}
//                             className={`block px-4 py-3 text-base ${activeTab === 'Join Viscadia' ? 'text-[#BD302B] font-semibold' : 'text-gray-700'
//                                 }`}
//                         >
//                             Join Viscadia
//                         </a>
//                     </div>
//                 </div>
//             </div>


//         </div>
//     );
// };

// export default Navbar;