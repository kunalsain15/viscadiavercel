"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
const page = () => {
  const [showevents, setShowEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const showdata = async () => {
      try {
        const showAllevents = await axios.get(
          "https://api.viscadia.com/api/v1/events?limit=1000"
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
    <>
      <div className="sm:h-[480px] h-[400px] w-full  relative text-white">
        <img
          className="h-full w-full "
          src="/events/vis_hero_interior_EVENTS-WEBINARS2.gif"
        />

        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1340px] sm:px-0 px-4 md:max-w-[81%] flex justify-end h-[65%] flex-col mx-auto">
            <h2 className="text-white text-[32px] sm:text-[40px] font-light tracking-wide">
              Events
            </h2>
          </div>
        </div>
      </div>

      <div className="sm:mt-24 mt-6 mb-6 sm:mb-24">
        {loading ? (
          <div className="flex justify-center items-center col-span-full py-20">
            <img
              src="/__Iphone-spinner-1.gif"
              alt="Loading..."
              className="w-16 h-16"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 eventshomepage gap-y-8 sm:gap-y-20 sm:grid-cols-2 lg:grid-cols-4  gap-6 2xl:max-w-[1340px] max-w-[81%] mx-auto">
            {showevents.map((event) => (
              <div
                key={`dynamic-${event.slug}`}
                className="flex flex-col space-y-3"
              >
                <Link href={`/events/${event.slug}`}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
                  />
                </Link>
                <h2 className="text-xl sm:text-[28px] font-light leading-none pt-1 line-clamp-2">
                  {event.title}
                </h2>

                <p className="text-black font-light text-base leading-relaxed flex-grow">
                  {(() => {
                    const text = event.sub_heading || event.description || "";
                    const words = text.split(" ");
                    return words.length > 59
                      ? words.slice(0, 59).join(" ") + "..."
                      : text;
                  })()}
                </p>

                <Link href={`/events/${event.slug}`}>
                  <button
                    className="frm_button_submit mt-2 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
                    type="button"
                  >
                    VIEW EVENT
                  </button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default page;
