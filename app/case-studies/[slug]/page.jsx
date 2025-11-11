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
            <div className="sm:h-[480px] h-[400px] w-full bg-black relative text-white bannerHeight1293">
              <img className="h-full w-full " src={caseStudyData?.banner_img} />
              {/* overlay text  */}
              <div className="h-full w-full absolute top-0 left-0 z-10">
                <div className="2xl:max-w-[1350px]  sm:px-0 px-2 banner1293casestudy md:max-w-[81%] flex justify-end  lg:h-[70%] flex-col mx-auto">
                  <h2 className="text-[24px] md:text-[30px] font-light leading-14 ">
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

            {/* Section 2 */}
            {/* ===== Section 2 (Intro) ===== */}
            <div className="2xl:max-w-[1350px] max-w-[90%] sm:max-w-[80%] mx-auto">
              <div className="flex flex-col md:flex-row bg-white shadow-lg my-8 rounded-md overflow-hidden lg:h-[250px]">
                {/* Left Image */}
                <div className="flex-shrink-0">
                  <img
                    className="lg:w-[250px] lg:h-[250px] object-cover"
                    src={caseStudyData?.img}
                    alt="Case Study"
                  />
                </div>

                {/* Right Text Section */}
                <div className="flex flex-col  p-6 px-3 md:px-10">
                  <h1 className="text-black text-[22px] sm:text-[24px] font-light leading-snug">
                    {caseStudyData?.title}
                  </h1>

                  <div className="mt-3 space-y-2">
                    {caseStudyData?.texts?.map((text, i) => (
                      <p
                        key={i}
                        className="text-[16px] font-light text-[#63666A] leading-[20px] max-w-[95%]"
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F8F8F8] md:px-0 px-3  sm:h-[150px] mt-10 flex items-center justify-center pb-5">
              <div className="md:max-w-[80%] philosphy 2xl:max-w-[70%] mx-auto">
                <p className="text-[20px] sm:text-[32px] pt-5 font-light text-center sm:leading-8 text-[#BD2F2C]">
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
            <div className="2xl:max-w-[1350px] max-w-[90%] sm:max-w-[80%] mx-auto pt-23 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Caution-2.png"
                  className="h-[55px]"
                  alt=""
                />
                <h3 className="text-center text-[38px] mt-5 font-light">
                  CHALLENGES
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:px-0 px-2 pt-15">
                {caseStudyData?.challenges?.map((c, i) => (
                  <div key={i} className="min-h-[220px]">
                    {c?.img && (
                      <img
                        className="h-[60px] object-cover"
                        src={c?.img}
                        alt=""
                      />
                    )}
                    <h3 className="text-[23px] mt-3 font-light text-[#BD2F2C]">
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
            <div className="2xl:max-w-[1350px] max-w-[90%] sm:max-w-[80%] mx-auto md:px-0 px-5 pt-21 pb-0">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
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
            <div className="2xl:max-w-[1350px] max-w-[90%] sm:max-w-[80%] mx-auto pt-20 pb-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="../caseStudiesAssets/detailsImages/Outcomes-2.png"
                  className="h-[85px]"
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
            <div className="h-[230px]  bg-white w-full flex justify-center items-center">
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
