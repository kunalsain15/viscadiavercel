"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
const SectionThree = () => {
  const [showevents, setShowEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const showdata = async () => {
      try {
        const showAllevents = await axios.get(
          "http://192.168.0.193:4005/api/v1/events"
        );
        setShowEvents(showAllevents?.data?.data || []);
        console.log(showAllevents?.data?.data || []);
      } catch (err) {
        console.log(err);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      }
    };
    showdata();
  }, []);
  return (
    <div>
      <div className="2xl:max-w-[1400px] mt-[520px] md:px-0 px-6 sm:mt-[350px] lg:mt-[156px] md:max-w-[85%] mx-auto min-h-[380px] flex md:flex-row flex-col mb-16">
        <div className="md:w-[70%] h-full">
          <h3 className="text-[37px]  md:text-[40px] leading-[1.1] sm:leading-[45px] font-light">
            The Devil is in the Details - A Checklist for Developing Successful
            EU Pharma and MedTech Forecasts
          </h3>
          <p className="text-[16px] text-[#63666A] leading-[30px] mt-5 font-light">
            Discover how Viscadia’s presence and experience in the EU empowers
            European Pharma and MedTech companies to elevate their forecasting
            strategies. We discuss the complex dynamics of EU markets and the
            unique forecasting approaches required to succeed. Our experts share
            industry insights and proven methodologies, highlighting how
            Viscadia’s global forecasting expertise enables more accurate,
            actionable forecasts tailored to European needs. With a dedicated
            presence in Lucerne, Switzerland, Viscadia is poised to provide
            local support and deeper insights, helping clients achieve
            forecasting excellence across the European life sciences sector.
          </p>
          <Link href="/">
            <button className="mainBg border-0 w-[220px] font-light mt-10 h-[40px] flex justify-center items-center">
              WATCH WEBINAR NOW
            </button>
          </Link>
        </div>
        <div className="md:w-[25%] h-full flex mt-8 lg:mt-0 sm:mt-10 justify-start lg:justify-end">
          <img
            className="lg:w-[90%] sm:w-[50%]"
            src="./homeAssets/Viscadia-Opens-European-Offices.png"
            alt=""
          />
        </div>
      </div>
      <div className=" mb-8">
        {loading ? (
          <div className="flex justify-center items-center col-span-full">
            <img
              src="/__Iphone-spinner-1.gif"
              alt="Loading..."
              className="w-16 h-16"
            />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-4 gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
              {showevents.map((showevents) => (
                <div key={showevents.id} className="flex flex-col space-y-3">
                  <img
                    src={showevents.image}
                    alt={showevents.title}
                    className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
                  />
                  <h2 className="text-xl sm:text-[34px] font-light leading-none pt-1">
                    {showevents.title}
                  </h2>
                  <p className="text-black font-light text-base leading-relaxed flex-grow">
                    {showevents.sub_heading}
                  </p>
                  <Link href={`/events/${showevents.id}`}>
                    <button
                      className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
                      type="button"
                    >
                      VIEW EVENT
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SectionThree;
