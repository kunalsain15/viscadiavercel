// "use client";
// import axios from "axios";
// import Link from "next/link";
// import React, { useEffect, useState } from "react";
// import { pressReeaseData } from "@/data/newsPressReleases";

// const PressReleseCard = () => {
//   const [data, setData] = useState([...pressReeaseData]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const makeSlug = (str) =>
//     str
//       ?.toLowerCase()
//       .replace(/[^\w\s-]/g, "")
//       .trim()
//       .replace(/\s+/g, "-");

//   useEffect(() => {
//     const fetchApi = async () => {
//       try {
//         const res = await axios.get("https://api.viscadia.com/api/v1/article");
//         console.log("API response:", res.data.data);
//         const apiData = Array.isArray(res.data.data) ? res.data.data : [];
//         setData([...apiData, ...pressReeaseData]);
//       } catch (err) {
//         console.error("API Error:", err);
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchApi();
//   }, []);

//   return (
//     <>
//       {data.length > pressReeaseData.length && loading ? (
//         <div className="flex justify-center items-center h-screen py-20">
//           <img
//             src="/__Iphone-spinner-1.gif"
//             alt="Loading..."
//             className="w-16 h-16"
//           />
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:px-0 px-3 sm:grid-cols-2 lg:grid-cols-3 py-7 sm:py-14 gap-8 w-full md:max-w-[85%] mx-auto 2xl:max-w-[1400px]">
//           {data?.map((item, indx) => (
//             <Link
//               href={`/${makeSlug(item?.title)}`}
//                  <div key={i}>
//                     {sec.heading && (
//                       <h4 className="text-[16px] font-medium mt-4">
//                         {sec.heading}
//                       </h4>
//                     )}
//                     {sec.texts?.map((text, j) => (
//                       <p
//                         key={j}
//                         className="text-[14px] text-[#63666A] font-light mt-2"
//                       >
//                         {text}
//                       </p>
//                     ))}
//                   </div>
//                 ));
//               }
//             })()}      key={indx}
//               className="xl:min-h-[500px]"
//             >
//               <div className="h-[260px] relative">
//                 <div className="h-full w-full absolute top-0 hover:top-[-10px] transition-all duration-500 left-0">
//                   <img
//                     className="h-full w-full rounded-md object-cover"
//                     src={
//                       item?.thumbnail ||
//                       item?.sectionOneImage ||
//                       "./pressReleseImages/thumbnail/Thumbnail-Card-530x384.png"
//                     }
//                     alt={item?.title || "Press release image"}
//                   />
//                 </div>
//               </div>

//               <div className="pt-0">
//                 <p className="text-[14px] text-stone-700 mt-3">NEWS</p>
//                 <h3
//                   className="text-[23px] leading-[30px] font-light"
//                   style={{
//                     display: "-webkit-box",
//                     WebkitLineClamp: 3,
//                     WebkitBoxOrient: "vertical",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                   }}
//                 >
//                   {item?.title}
//                 </h3>
//                 <div
//                   dangerouslySetInnerHTML={{
//                     __html: item?.content?.[0] || item?.sectionOneStatus || "",
//                   }}
//                   className="text-[14px] text-[#63666A] font-light mt-5"
//                 ></div>
//                 <p className="text-[14px] text-[#63666A] font-light  mt-5">
//                   {item?.section_two_details}
//                 </p>
//               </div>
//             </Link>
//           ))}
//         </div>
//       )}
//     </>
//   );
// };

// export default PressReleseCard;

// import axios from "axios";
// import Link from "next/link";
// import React from "react";

// export default async function PressReleseCard() {
//   let data = [];

//   try {
//     const res = await axios.get("https://api.viscadia.com/api/v1/article", {
//       next: { revalidate: 60 },
//     });
//     console.log(res, "response");

//     const apiData = Array.isArray(res.data.data) ? res.data.data : [];
//     data = [...apiData];
//   } catch (err) {
//     console.error("API Error:", err);
//   }

//   const makeSlug = (str) =>
//     str
//       ?.toLowerCase()
//       .replace(/[^\w\s-]/g, "")
//       .trim()
//       .replace(/\s+/g, "-");

//   return (
//     <div className="grid grid-cols-1 sm:px-0 px-3 sm:grid-cols-2 lg:grid-cols-3 py-7 sm:py-14 gap-8 w-full md:max-w-[85%] mx-auto 2xl:max-w-[1400px]">

//       {data?.map((item, indx) => (
//         <Link
//           href={`/${makeSlug(item?.title)}`}
//           key={indx}
//           className="xl:min-h-[500px]"
//         >
//           <div className="h-[260px] relative">
//             <div className="h-full w-full absolute top-0 hover:top-[-10px] transition-all duration-500 left-0">
//               <img
//                 className="h-full w-full object-cover rounded-md "
//                 src={
//                   item?.thumbnail ||
//                   item?.sectionOneImage ||
//                   item?.section_one_image
//                 }
//                 alt={item?.title || "Press release image"}
//               />
//             </div>
//           </div>

//           <div className="pt-0">
//             <p className="text-[14px] text-stone-700 mt-3">NEWS</p>

//             <h3 className="text-[23px] leading-[30px] font-light">
//               {item?.section_three_details}
//             </h3>

//             <div
//               dangerouslySetInnerHTML={{
//                 __html: item?.content?.[0] || item?.sectionOneStatus || "",
//               }}
//               className="text-[14px] text-[#63666A] font-light mt-5"
//             ></div>

//             {(() => {
//               let sectionTwo = [];
//               try {
//                 sectionTwo = JSON.parse(item?.section_two_details || "[]");
//               } catch (error) {
//                 sectionTwo = [];
//               }

//               const firstParagraph = sectionTwo[0]?.texts?.[0];
//               const secondParagraph = sectionTwo[0]?.texts?.[1];

//               if (firstParagraph) {
//                 return (
//                   <p className="text-[14px] text-[#63666A] font-light mt-5">
//                     {firstParagraph}
//                   </p>
//                 );
//               } else if (secondParagraph) {
//                 return (
//                   <p className="text-[14px] text-[#63666A] font-light mt-5">
//                     {secondParagraph}
//                   </p>
//                 );
//               } else {
//                 return sectionTwo.map((sec, i) => (
//
//           </div>
//         </Link>
//       ))}
//     </div>
//   );
// }

// import axios from "axios";
// import Link from "next/link";
// import React from "react";

// export default async function PressReleseCard() {
//   let data = [];

//   try {
//     const res = await axios.get(
//       "https://api.viscadia.com/api/v1/article?limit=1000",
//       {
//         next: { revalidate: 60 },
//       }
//     );
//     console.log(res, "response");

//     const apiData = Array.isArray(res.data.data) ? res.data.data : [];
//     data = [...apiData];
//   } catch (err) {
//     console.error("API Error:", err);
//   }

//   const makeSlug = (str) =>
//     str
//       ?.toLowerCase()
//       .replace(/[^\w\s-]/g, "")
//       .trim()
//       .replace(/\s+/g, "-");

//   return (
//     <div className="grid grid-cols-1 sm:px-0 px-3 sm:grid-cols-2 lg:grid-cols-3 py-7 sm:py-14 gap-8 w-full md:max-w-[85%] mx-auto 2xl:max-w-[1400px]">
//       {data?.map((item, indx) => {
//         let sectionThree = {};
//         try {
//           sectionThree = JSON.parse(item?.section_three_details || "{}");
//         } catch (e) {
//           console.error("Invalid JSON in section_three_details:", e);
//         }

//         return (
//           <Link href={`/${item?.slug}`} key={indx} className="xl:min-h-[500px]">
//             <div className="h-[260px] relative">
//               <div className="h-full w-full absolute top-0 hover:top-[-10px] transition-all duration-500 left-0">
//                 <img
//                   className="h-full w-full object-cover rounded-md"
//                   src={
//                     sectionThree?.img || item?.thumbnail
//                     // item?.sectionOneImage ||
//                     // item?.section_one_image
//                   }
//                   alt={
//                     sectionThree?.imageName ||
//                     item?.title ||
//                     "Press release image"
//                   }
//                 />
//               </div>
//             </div>

//             <div className="pt-0">
//               <p className="text-[14px] text-stone-700 mt-3">NEWS</p>

//               <h3 className="text-[23px] leading-[30px] font-light">
//                 {item?.title || item?.section_three_details}
//               </h3>
//             </div>
//             <p className="text-[14px] text-[#63666A] font-light mt-5">
//               {item?.section_two_details &&
//                 JSON.parse(item.section_two_details)[0]?.texts[0]}
//             </p>
//           </Link>
//         );
//       })}
//     </div>
//   );
// }

"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function PressReleseCard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://api.viscadia.com/api/v1/article?limit=1000"
        );
        const apiData = Array.isArray(res.data.data) ? res.data.data : [];
        setData(apiData);
      } catch (err) {
        console.error("API Error:", err);
      }
    };
    fetchData();
  }, []);

  const makeSlug = (str) =>
    str
      ?.toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  return (
    <div className="grid grid-cols-1 sm:px-0 px-3 sm:grid-cols-2 lg:grid-cols-3 py-7 sm:py-14 gap-8 w-full md:max-w-[81%] mx-auto 2xl:max-w-[1340px]">
      {data?.map((item, indx) => {
        let sectionThree = {};
        try {
          sectionThree = JSON.parse(item?.section_three_details || "{}");
        } catch (e) {
          console.error("Invalid JSON in section_three_details:", e);
        }

        return (
          <Link href={`/${item?.slug}`} key={indx} className="xl:min-h-[500px]">
            <div className="h-[260px] relative">
              <div className="h-full w-full absolute top-0 hover:top-[-10px] transition-all duration-500 left-0">
                <img
                  className="h-full w-full sm:object-contain 2xl:object-cover rounded-md"
                  src={sectionThree?.img || item?.thumbnail}
                  alt={
                    sectionThree?.imageName ||
                    item?.title ||
                    "Press release image"
                  }
                />
              </div>
            </div>

            <div className="pt-0">
              <p className="text-[14px] text-stone-700 mt-3">NEWS</p>

              <h3 className="text-[23px] leading-[30px] font-light">
                {item?.title || item?.section_three_details}
              </h3>
            </div>
            <p className="text-[14px] text-[#63666A] font-light mt-5">
              {item?.section_two_details &&
                JSON.parse(item.section_two_details)[0]?.texts[0]}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
