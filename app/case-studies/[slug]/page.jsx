"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";
import DownloadWhitePaper from "@/components/resuseable/DownloadWhitepaper";
import PreddownloadPopupCaseStudy from "@/components/resuseable/PreddownloadPopupCaseStudy";
const CaseStudy = () => {
  const [caseStudyData, setCaseStudyData] = useState(null);
  const router = useRouter();
  const params = useParams();
  const id = params?.slug;
  const [isDownloadFormOpen, setisDownloadFomrOpen] = useState(false);
  const [isSubmited, setIsSubmited] = useState(false);
  const [request_type, setRequest_type] = useState("");
  const [document_id, setDocument_id] = useState("");
  const [pdfLink, setPdfLink] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!id) return;
    const getData = async () => {
      try {
        const res = await axios.get(
          `https://api.viscadia.com/api/v1/casestudy/${id}`
        );
        if (res.data?.success) {
          setCaseStudyData(res.data?.caseStudy);
        } else {
          toast.error(res.data?.message || "Something went wrong!");
        }
      } catch {
        toast.error("Failed to fetch data!");
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [id]);

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center h-screen py-20">
          <img
            src="/__Iphone-spinner-1.gif"
            alt="Loading..."
            className="w-16 h-16"
          />
        </div>
      ) : (
        caseStudyData && (
          <div>
            <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 flex justify-start items-center relative top-[45px] md:top-[65px] text-white">
              <img
                src="../homeAssets/corevalue_homebanner.png"
                className="h-full w-full hidden md:block"
                alt="Banner"
              />
              <img
                src="../homeAssets/mobile_homebanner.png"
                className="h-full w-full block md:hidden"
                alt="Mobile Banner"
              />

                               <div className="absolute inset-0 flex justify-center md:items-center items-start mt-12 md:mt-0">
                <div className="w-full max-w-6xl mx-auto md:px-0 px-5 flex justify-start items-center">
                  <div className="leading-[35px] md:leading-tight">
                    <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
                      Case Studies
                    </h2>
                    <span>
                      <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
                        {caseStudyData?.main_subtitle
                          ?.toLowerCase()
                          ?.replace(/\b\w/g, (char) => char.toUpperCase())}
                      </h3>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="md:mt-45 mt-25 px-5 md:px-0 md:max-w-6xl mx-auto">
              <div className="flex flex-col 2xl:items-center justify-center lg:flex-row bg-white shadow-[2px_2px_22.3px_0px_#0000002E] my-10 sm:my-18 overflow-hidden relative z-20 md:min-h-[250px]">
                {/* Left Image */}
                <div className="flex-shrink-0 sm:h-full">
                  <img
                    className=" object-cover"
                    src={caseStudyData?.img}
                    alt="Case Study"
                  />
                </div>

                {/* Right Text Section */}
                <div className="flex flex-col lg:max-w-full pl-4 pr-4 sm:px-5 px-3 lg:px-8 md:justify-center md:items-center">
                  <h1 className="text-black sm:pt-0 pt-4 text-[22px] sm:text-[24px] lg:text-[24px] sm:leading-[28px] leading-[25px] font-light">
                    {caseStudyData?.title}
                  </h1>

                  <div className="space-y-8 mt-7 sm:pb-0 pb-4">
                    {caseStudyData?.texts?.map((text, i) => (
                      <p
                        key={i}
                        className="text-[16px] font-light text-[#4E4E4E] md:leading-[25px] leading-[22px]"
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F8F8F8] md:px-0 px-3 -mt-[120px] sm:h-[235px] flex items-center justify-center pb-5">
              <div className="md:max-w-6xl mt-20 sm:mt-9 mx-auto">
                <p className="text-[20px] sm:text-[26px] pt-5 font-light text-center leading-[22px] sm:leading-8 text-[#BD2F2C]">
                  {(() => {
                    try {
                      const parsed = JSON.parse(
                        caseStudyData?.extra_stuff || "{}"
                      );
                      return (
                        parsed.line || "Placeholder text or fallback content"
                      );
                    } catch (error) {
                      return "Invalid data format.";
                    }
                  })()}
                </p>
              </div>
            </div>

            {/* Challenges */}
            <div className="sm:max-w-6xl mx-auto px-5 md:px-0 pt-10 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Caution-2.png"
                  className="h-[45px]"
                  alt=""
                />
                <h3 className="text-center text-[28px] mt-5 font-light">
                  CHALLENGES
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:px-0 px-0 pt-10">
                {caseStudyData?.challenges?.map((c, i) => (
                  <div key={i} className="min-h-[220px]">
                    {c?.img && (
                      <img
                        className="h-[60px] object-cover m-auto md:m-0"
                        src={c?.img}
                        alt=""
                      />
                    )}
                    <h3 className="text-[22px] mt-5 mb-5 font-light leading-7 text-[#BD2F2C]">
                      {c?.title}
                    </h3>
                    <ul className="list-disc ps-5">
                      {c?.texts?.map(
                        (text, j) =>
                          text && (
                            <li
                              key={j}
                              className="my-2 text-[#4E4E4E] font-light"
                            >
                              {text}
                            </li>
                          )
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Approach */}
            <div className="sm:max-w-6xl mx-auto md:px-0 px-5 pt-5 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Approach-1.png"
                  className="h-[55px]"
                  alt=""
                />
                <h3 className="text-center text-[28px] mt-5 font-light">
                  APPROACH
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-5 sm:pt-16">
                {caseStudyData?.approach?.map((a, i) => (
                  <div key={i} className="min-h-[220px]">
                    {a?.img && (
                      <img
                        className="h-[60px] object-cover"
                        src={a?.img}
                        alt=""
                      />
                    )}
                    <h3 className="text-[23px] mt-3 font-light text-[#BD2F2C]">
                      {a?.title}
                    </h3>
                    <ul className="list-disc ps-5">
                      {a?.texts?.map(
                        (text, j) =>
                          text && (
                            <li
                              key={j}
                              className="my-3 text-stone-500 font-light"
                            >
                              {text}
                            </li>
                          )
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="sm:max-w-6xl mx-auto pt-0 sm:pt-16 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Outcomes-2.png"
                  className="h-[75px]"
                  alt=""
                />
                <h3 className="text-center text-[28px] mt-5 font-light">
                  OUTCOMES
                </h3>
              </div>
              <div className="grid grid-cols-1 md:px-0 px-5 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-15">
                {caseStudyData?.outcomes?.map((o, i) => (
                  <div key={i} className="min-h-[20px]">
                    {o?.img && (
                      <img
                        className="h-[60px] object-cover"
                        src={o?.img}
                        alt=""
                      />
                    )}
                    <h3 className="text-[23px] mt-3 font-light text-[#BD2F2C]">
                      {o?.title}
                    </h3>
                    <ul className="list-disc ps-5">
                      {o?.texts?.map(
                        (text, j) =>
                          text && (
                            <li
                              key={j}
                              className="my-3 text-stone-500 font-light"
                            >
                              {text}
                            </li>
                          )
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="sm:h-[230px] sm:mt-0 mt-8 sm:mb-0 mb-8  bg-white w-full flex justify-center items-center">
              <button
                onClick={() => {
                  setPdfLink(caseStudyData?.pdf);
                  setRequest_type("casestudy");
                  setDocument_id(caseStudyData?.id);
                  setisDownloadFomrOpen(true);
                }}
                className="mainBg text-[17px] font-light px-4 py-2 flex justify-center items-center"
              >
                DOWNLOAD CASE STUDY
              </button>
            </div>
            {isDownloadFormOpen && (
              <DownloadWhitePaper
                request_type={request_type}
                document_id={document_id}
                title="Case Study"
                subTitle={caseStudyData?.title}
                setisDownloadFomrOpen={setisDownloadFomrOpen}
                setIsSubmited={setIsSubmited}
              />
            )}
            {isSubmited && (
              <PreddownloadPopupCaseStudy
                setIsSubmited={setIsSubmited}
                link={pdfLink}
              />
            )}
          </div>
        )
      )}
    </>
  );
};

export default CaseStudy;
