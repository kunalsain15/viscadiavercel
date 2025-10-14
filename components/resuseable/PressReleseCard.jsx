"use client";
import { pressReeaseData } from "@/data/newsPressReleases";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const PressReleseCard = () => {
  const [data, setData] = useState([...pressReeaseData]);
  const makeSlug = (str) =>
    str
      ?.toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
  return (
    <div className="grid grid-cols-1 sm:px-0 px-3 md:grid-cols-2 lg:grid-cols-3 py-7 sm:py-14 gap-8 w-full md:max-w-[85%] mx-auto 2xl:max-w-[1400px]">
      {data?.map((item, indx) => {
        return (
          <Link
            href={makeSlug(item?.title)}
            key={indx}
            className="xl:min-h-[500px]  "
          >
            <div className="h-[260px]  relative">
              <div className="h-full  w-full absolute top-0 hover:top-[-10px] transition-all duration-500 left-0">
                <img
                  className="h-full w-full   rounded-md "
                  src={item?.thumbnail}
                  alt=""
                />
              </div>
            </div>

            <div className="h-[calc(100%-200px)] w-full pt-0">
              <p className="text-[14px] text-stone-700 mt-3">NEWS</p>
              <h3 className="text-[23px] leading-[30px] font-light">
                {item?.title}
              </h3>
              <div
                dangerouslySetInnerHTML={{ __html: item.content[0] }}
                className="text-[14px] text-[#63666A] font-light  mt-5"
              ></div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default PressReleseCard;
