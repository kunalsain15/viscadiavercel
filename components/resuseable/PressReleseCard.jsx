"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { pressReeaseData } from "@/data/newsPressReleases";

const PressReleseCard = () => {
  const [data, setData] = useState([...pressReeaseData]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const makeSlug = (str) =>
    str
      ?.toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const res = await axios.get("http://192.168.0.191:4005/api/v1/article");
        console.log("API response:", res.data.data);
        const apiData = Array.isArray(res.data.data) ? res.data.data : [];
        setData([...apiData, ...pressReeaseData]);
      } catch (err) {
        console.error("API Error:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchApi();
  }, []);

  return (
    <>
      {data.length > pressReeaseData.length && loading ? (
        <div className="flex justify-center items-center h-screen py-20">
          <img
            src="/__Iphone-spinner-1.gif"
            alt="Loading..."
            className="w-16 h-16"
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:px-0 px-3 sm:grid-cols-2 lg:grid-cols-3 py-7 sm:py-14 gap-8 w-full md:max-w-[85%] mx-auto 2xl:max-w-[1400px]">
          {data?.map((item, indx) => (
            <Link
              href={`/${makeSlug(item?.title)}`}
              key={indx}
              className="xl:min-h-[500px]"
            >
              <div className="h-[260px] relative">
                <div className="h-full w-full absolute top-0 hover:top-[-10px] transition-all duration-500 left-0">
                  <img
                    className="h-full w-full rounded-md object-cover"
                    src={
                      item?.thumbnail ||
                      item?.sectionOneImage ||
                      "./pressReleseImages/thumbnail/Thumbnail-Card-530x384.png"
                    }
                    alt={item?.title || "Press release image"}
                  />
                </div>
              </div>

              <div className="pt-0">
                <p className="text-[14px] text-stone-700 mt-3">NEWS</p>
                <h3
                  className="text-[23px] leading-[30px] font-light"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item?.title}
                </h3>
                <div
                  dangerouslySetInnerHTML={{
                    __html: item?.content?.[0] || item?.sectionOneStatus || "",
                  }}
                  className="text-[14px] text-[#63666A] font-light mt-5"
                ></div>
                <p className="text-[14px] text-[#63666A] font-light  mt-5">
                  {item?.section_two_details}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default PressReleseCard;
