// "use client";
// import { caseStudyCardsData, whitePapersData } from "@/data/caseStudy";
// import Link from "next/link";
// import DownloadWhitePaper from "../resuseable/DownloadWhitepaper";
// import { useState } from "react";
// import PredownloadPopup from "../resuseable/PredownloadPopup";

// const CaseStudyCards = () => {
//   const makeSlug = (str) =>
//     str
//       ?.toLowerCase()
//       .replace(/[^\w\s-]/g, "")
//       .trim()
//       .replace(/\s+/g, "-");

//   const [pdfLink, setPdfLink] = useState(null);
//   const [isDownloadFomrOpen, setisDownloadFomrOpen] = useState(false);
//   const [isSubbmited, setIsSubmited] = useState(false);
//   const [subTitle, setSubtitle] = useState("");
//   const [request_type, setRequest_type] = useState("casestudy");
//   const [document_id, setDocument_id] = useState(0);
//   return (
//     <div>
//       {isDownloadFomrOpen && (
//         <DownloadWhitePaper
//           setIsSubmited={setIsSubmited}
//           request_type={request_type}
//           document_id={document_id}
//           subTitle={subTitle}
//           setisDownloadFomrOpen={setisDownloadFomrOpen}
//           pdfLink={pdfLink}
//         />
//       )}
//       {isSubbmited && (
//         <PredownloadPopup
//           title={subTitle}
//           setIsSubmited={setIsSubmited}
//           link={pdfLink}
//         />
//       )}
//       <div
//         id="case-study"
//         className="md:max-w-[90%] 2xl:max-w-[1400px] sm:px-0 px-3 mx-auto min-h-[500px] py-15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
//       >
//         {caseStudyCardsData?.map((el, index) => (
//           <div key={index} className=" min-h-[600px] bg-white flex flex-col">
//             <Link
//               href={`/case-studies/${makeSlug(el?.title)}`}
//               className="h-[350px] w-full"
//             >
//               <img
//                 src={el?.img}
//                 alt={el?.title}
//                 className="w-full h-full object-cover hover:scale-[1.08] transition-transform duration-300 ease-in-out"
//               />
//             </Link>

//             <div className="flex flex-col justify-between py-5">
//               <div className="min-h-[150px]">
//                 <h2 className="text-[30px] leading-[33px] font-light text-black">
//                   {el?.title}
//                 </h2>
//                 <p className="text-[19px] text-gray-600 font-light mt-2">
//                   {el?.text}
//                 </p>
//               </div>
//               <Link
//                 href={`/case-studies/${makeSlug(el?.title)}`}
//                 className="mt-8 mainBg text-white text-[18px] font-light px-4 py-2 w-fit"
//               >
//                 VIEW CASE STUDY
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="bg-[#EEEEEE]">
//         <div
//           id="white-paper"
//           className="md:max-w-[90%] 2xl:max-w-[1400px] mx-auto min-h-[500px] py-15 flex flex-wrap gap-10"
//         >
//           {whitePapersData?.map((el, index) => (
//             <div
//               key={index}
//               className="sm:w-[31%] min-h-[600px]  flex flex-col"
//             >
//               <div className="sm:h-[350px] sm:px-0 px-5 w-full">
//                 <img
//                   onClick={() => {
//                     setSubtitle(el?.title);
//                     setRequest_type("whitepaper");
//                     setDocument_id(el?.id);
//                     setisDownloadFomrOpen(true);
//                     setPdfLink(el?.pdf);
//                   }}
//                   src={el?.img}
//                   alt={el?.title}
//                   className="sm:w-[80%] cursor-pointer h-full  hover:scale-[1.08] transition-transform duration-300 ease-in-out"
//                 />
//               </div>

//               <div className="flex sm:px-0 px-3 flex-col justify-between py-5">
//                 <div className="min-h-[150px] ">
//                   <h2 className="text-xl sm:text-[30px] leading-[33px] font-light text-black">
//                     {el?.title}
//                   </h2>
//                   <p className="text-base sm:text-[19px] text-gray-600 font-light mt-2">
//                     {el?.text}
//                   </p>
//                 </div>
//                 <div
//                   onClick={() => {
//                     setSubtitle(el?.title);
//                     setRequest_type("whitepaper");
//                     setDocument_id(el?.id);
//                     setisDownloadFomrOpen(true);
//                     setPdfLink(el?.pdf);
//                   }}
//                   className="sm:mt-8 cursor-pointer mainBg text-white text-[18px] font-light px-4 py-2 w-fit"
//                 >
//                   VIEW WHITE PAPER
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CaseStudyCards;

"use client";
import { caseStudyCardsData, whitePapersData } from "@/data/caseStudy";
import Link from "next/link";
import DownloadWhitePaper from "../resuseable/DownloadWhitepaper";
import { useState } from "react";
import PredownloadPopup from "../resuseable/PredownloadPopup";

const CaseStudyCards = () => {
  const makeSlug = (str) =>
    str
      ?.toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  const [pdfLink, setPdfLink] = useState(null);
  const [isDownloadFomrOpen, setisDownloadFomrOpen] = useState(false);
  const [isSubbmited, setIsSubmited] = useState(false);
  const [subTitle, setSubtitle] = useState("");
  const [request_type, setRequest_type] = useState("casestudy");
  const [document_id, setDocument_id] = useState(0);
  return (
    <div>
      {isDownloadFomrOpen && (
        <DownloadWhitePaper
          setIsSubmited={setIsSubmited}
          request_type={request_type}
          document_id={document_id}
          subTitle={subTitle}
          setisDownloadFomrOpen={setisDownloadFomrOpen}
          pdfLink={pdfLink}
        />
      )}
      {isSubbmited && (
        <PredownloadPopup
          title={subTitle}
          setIsSubmited={setIsSubmited}
          link={pdfLink}
        />
      )}
      <div
        id="case-study"
        className="md:max-w-[90%] 2xl:max-w-[1400px] sm:px-0 px-3 mx-auto min-h-[500px] py-15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {caseStudyCardsData?.map((el, index) => (
          <div key={index} className=" min-h-[600px] bg-white flex flex-col">
            <Link
              href={`/case-studies/${makeSlug(el?.title)}`}
              className="h-[350px] w-full"
            >
              <img
                src={el?.img}
                alt={el?.title}
                className="w-full h-full object-cover hover:scale-[1.08] transition-transform duration-300 ease-in-out"
              />
            </Link>

            <div className="flex flex-col justify-between py-5">
              <div className="min-h-[150px]">
                <h2 className="text-[30px] leading-[33px] font-light text-black">
                  {el?.title}
                </h2>
                <p className="text-[19px] text-gray-600 font-light mt-2">
                  {el?.text}
                </p>
              </div>
              <Link
                href={`/case-studies/${makeSlug(el?.title)}`}
                className="mt-8 mainBg text-white text-[18px] font-light px-4 py-2 w-fit"
              >
                VIEW CASE STUDY
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#EEEEEE]">
        <div
          id="white-paper"
          className="md:max-w-[90%] 2xl:max-w-[1400px] mx-auto min-h-[500px] py-15 flex flex-wrap gap-10"
        >
          {whitePapersData?.map((el, index) => (
            <div
              key={index}
              className="sm:w-[31%] min-h-[600px]  flex flex-col"
            >
              <div className="sm:h-[350px] sm:px-0 px-5 w-full">
                <img
                  onClick={() => {
                    setSubtitle(el?.title);
                    setRequest_type("whitepaper");
                    setDocument_id(el?.id);
                    setisDownloadFomrOpen(true);
                    setPdfLink(el?.pdf);
                  }}
                  src={el?.img}
                  alt={el?.title}
                  className="sm:w-[80%] cursor-pointer h-full  hover:scale-[1.08] transition-transform duration-300 ease-in-out"
                />
              </div>

              <div className="flex sm:px-0 px-3 flex-col justify-between py-5">
                <div className="min-h-[150px] ">
                  <h2 className="text-xl sm:text-[30px] leading-[33px] font-light text-black">
                    {el?.title}
                  </h2>
                  <p className="text-base sm:text-[19px] text-gray-600 font-light mt-2">
                    {el?.text}
                  </p>
                </div>
                <div
                  onClick={() => {
                    setSubtitle(el?.title);
                    setRequest_type("whitepaper");
                    setDocument_id(el?.id);
                    setisDownloadFomrOpen(true);
                    setPdfLink(el?.pdf);
                  }}
                  className="sm:mt-8 cursor-pointer mainBg text-white text-[18px] font-light px-4 py-2 w-fit"
                >
                  VIEW WHITE PAPER
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCards;
