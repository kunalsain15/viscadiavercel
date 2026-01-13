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
            {/* <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
              <img className="h-full w-full " src={caseStudyData?.banner_img} />
              <div className="h-full w-full absolute top-0 left-0 z-10">
                <div className="2xl:max-w-[1350px]  sm:px-0 px-2 banner1293casestudy md:max-w-[81%] flex justify-end  lg:h-[70%] flex-col mx-auto">
                  <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
                    Case Studies
                  </h2>
                  <h3 className="text-[32px] md:text-[40px] lg:text-[50px] lg:max-w-[95%]  leading-10 sm:leading-14 font-[300]">
                    {caseStudyData?.main_subtitle
                      ?.toLowerCase()
                      ?.replace(/\b\w/g, (char) => char.toUpperCase())}
                  </h3>
                </div>
              </div>
            </div> */}

            <div
              className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 relative top-[45px] md:top-[65px] text-white
             bg-[url('/corevalue_homebanner.png')] bg-cover bg-center bg-no-repeat">
              <div className="h-full w-full absolute top-0 left-0 z-10">
                <div className="banner1296internalcasestudy sm:px-0 px-2 md:max-w-[81%] flex justify-end lg:h-[70%] flex-col mx-auto">
                  <h2 className="text-[24px] md:text-[30px] font-light leading-14">
                    Case Studies
                  </h2>

                  <h3 className="text-[32px] md:text-[40px] lg:text-[50px] lg:max-w-[95%] leading-10 sm:leading-14 font-[300]">
                    {caseStudyData?.main_subtitle
                      ?.toLowerCase()
                      ?.replace(/\b\w/g, (char) => char.toUpperCase())}
                  </h3>
                </div>
              </div>
            </div>



            {/* <div className="h-[400px] md:h-[300px] w-full mb-12 md:mb-16 relative top-[45px] md:top-[65] text-white">
              <img src="./homeAssets/corevalue_homebanner.png" className="h-[100%] w-[100%] hidden md:block" />
              <img src="./homeAssets/mobile_homebanner.png" className="h-[100%] w-[100%] block md:hidden" />
              <div className="h-full w-full absolute top-[-50] md:top-[0] px-6 md:right-110 z-10 flex justify-center md:items-center items-start flex-col">
                <div className="leading-snug md:leading-tight">
                  <h2 className="text-[24px] md:text-[32px] text-white/90 font-extralight leading-14">
                    Social Impact
                  </h2>
                  <h3 className="text-[32px] md:text-[40px] lg:text-[40px] text-white sm:leading-14 font-light">
                    charity: water
                  </h3>
                </div>
              </div>
            </div> */}

            {/* Section 2 */}
            <div className="2xl:max-w-[1404px] max-w-[90%] sm:max-w-[90%] mx-auto flex justify-center">
              <div className="flex flex-col 2xl:items-center justify-center lg:flex-row bg-white shadow-lg my-10 sm:my-18 rounded-md overflow-hidden sm:min-h-[298px]">
                {/* Left Image */}
                <div className="flex-shrink-0 sm:h-full">
                  <img
                    className=" object-cover"
                    src={caseStudyData?.img}
                    alt="Case Study"
                  />
                </div>

                {/* Right Text Section */}
                <div className="flex flex-col lg:max-w-[680px] 2xl:max-w-[1870px] pl-6 pr-6  sm:px-5 px-3 lg:px-10">
                  <h1 className="text-black sm:pt-0 pt-4 text-[22px] sm:text-[24px] lg:max-w-[530px] lg:text-[38px] sm:leading-[40px] 2xl:max-w-[870px] font-light ">
                    {caseStudyData?.title}
                  </h1>

                  <div className="space-y-8 mt-7 sm:pb-0 pb-4">
                    {caseStudyData?.texts?.map((text, i) => (
                      <p
                        key={i}
                        className="text-[16px] font-light text-[#63666A] md:leading-[18px] max-w-[90%] 2xl:max-w-[95%]"
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F8F8F8] md:px-0 px-3 -mt-[120px] sm:h-[177px] flex items-center justify-center pb-5">
              <div className="md:max-w-[75%] mt-20 sm:mt-9  2xl:max-w-[60%] mx-auto">
                <p className="text-[20px] sm:text-[26px] pt-5 font-light text-center sm:leading-8 text-[#BD2F2C]">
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
            <div className="2xl:max-w-[1350px] max-w-[90%] sm:max-w-[80%] mx-auto pt-10 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Caution-2.png"
                  className="h-[45px]"
                  alt=""
                />
                <h3 className="text-center text-[38px] mt-5 font-light">
                  CHALLENGES
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:px-0 px-2 pt-10">
                {caseStudyData?.challenges?.map((c, i) => (
                  <div key={i} className="min-h-[220px]">
                    {c?.img && (
                      <img
                        className="h-[60px] object-cover"
                        src={c?.img}
                        alt=""
                      />
                    )}
                    <h3 className="text-[23px] mt-5 mb-5 font-light leading-7 text-[#BD2F2C]">
                      {c?.title}
                    </h3>
                    <ul className="list-disc ps-5">
                      {c?.texts?.map(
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

            {/* Approach */}
            <div className="2xl:max-w-[1350px] max-w-[90%] sm:max-w-[80%] mx-auto md:px-0 px-5 pt-20 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Approach-1.png"
                  className="h-[55px]"
                  alt=""
                />
                <h3 className="text-center text-[38px] mt-5 font-light">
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
            <div className="2xl:max-w-[1350px] max-w-[90%] sm:max-w-[80%] mx-auto pt-6 sm:pt-16 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Outcomes-2.png"
                  className="h-[75px]"
                  alt=""
                />
                <h3 className="text-center text-[38px] mt-5 font-light">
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
