// "use client";
// import { pressReeaseData } from "@/data/newsPressReleases";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import React from "react";

// const IMAGE_SRC =
//   "https://viscadia.com/wp-content/uploads/2025/02/Viscadia-Named-a-Vault-Top-Consulting-Firm-2025-1536x803.png";

// export default function ViscadiaPressRelease({ imageSrc = IMAGE_SRC }) {
//   const { slug } = useParams();
//   const makeSlug = (str) =>
//     str
//       ?.toLowerCase()
//       .replace(/[^\w\s-]/g, "")
//       .trim()
//       .replace(/\s+/g, "-");

//   const data = pressReeaseData.find((item) => makeSlug(item.title) === slug);

//   return (
//     <div>
//       <main className="mx-auto mt-[80px] 2xl:max-w-[1400px] md:max-w-[85%] md:py-12">
//         {/* Title */}
//         <Link
//           href="/news-press-releases"
//           className="h-[33px] sm:mx-0 mx-3 w-fit px-3 mainBg font-light text-[15px] flex justify-center items-center gap-1 rounded-sm mb-4"
//         >
//           <i className="ri-arrow-left-s-line font-bold text-2xl"></i> News &
//           Press Releases
//         </Link>
//         <h1 className="text-xl sm:mt-0 mt-2 sm:text-3xl sm:px-0 px-2 md:text-4xl font-light leading-tight">
//           {data?.titletwo}
//         </h1>

//         {/* Meta */}
//         <div className="mt-3 flex sm:px-0 px-3 flex-wrap items-center gap-1 text-[17px] font-light text-neutral-600">
//           <span className="text-black font-light">{data?.date}</span>
//           <span className="h-4 bg-stone-400 w-[1px]" />
//           <span className="text-black font-light">Press Release</span>
//           <span className="h-4 bg-stone-400 w-[1px]" />
//           <span className="text-black font-light">{data?.duration}</span>
//         </div>

//         {/* Hero image */}
//         {(data?.img || data?.imgone || data?.imgtwo) && (
//           <div className="mt-6 sm:px-0 px-3 overflow-hidden">
//             {data?.img ? (
//               <img
//                 src={data.img}
//                 alt={data.title || ""}
//                 className="h-auto w-full shadow-sm object-cover"
//               />
//             ) : data?.imgone ? (
//               <img
//                 src={data.imgone}
//                 alt={data.title || ""}
//                 className="h-[250px] mb-10 mx-auto block"
//               />
//             ) : (
//               <img
//                 src={data.imgtwo}
//                 alt={data.title || ""}
//                 className="h-[150px] mb-10 mx-auto block"
//               />
//             )}
//           </div>
//         )}

//         <h1 className="text-base sm:text-[26px]  text-[#3452FF] font-light mt-4 leading-tight">
//           {data?.titlethree}
//         </h1>
//         <article className="prose prose-neutral sm:px-0 px-3 max-w-none md:prose-lg mt-3">
//           {Array.isArray(data?.contenttwo) &&
//             data.contenttwo.map((item, index) => (
//               <div
//                 key={index}
//                 dangerouslySetInnerHTML={{ __html: item }}
//                 className="mb-4 text-[16px] text-[#63666A] font-light"
//               />
//             ))}
//         </article>

//         <div className="mt-8 sm:px-0 px-3">
//           <h2 className="text-2xl font-light mb-4">{data?.aboutheader}</h2>

//           <p
//             className="mb-4 text-[16px] text-[#63666A] font-light"
//             dangerouslySetInnerHTML={{ __html: data?.about }}
//           ></p>
//         </div>
//         <p className="text-[#63666A]    font-light text-sm">{data?.para}</p>
//         <p className="text-[#63666A]  mt-3 font-light text-sm">
//           {data?.paraone}
//         </p>
//         <h2 className="text-[24px] sm:px-0 px-3 mb-8 mt-24 text-[#000000] font-light">
//           {data?.mediacontact}
//         </h2>
//         {/* Footer contact panel */}
//         <section
//           id="contact"
//           className="mt-4 grid gap-4 border-t-2 bg-white py-6  md:grid-cols-2"
//         >
//           <div>
//             <p className="text-[#63666A] sm:px-0 px-3 font-light">
//               For more information, please contact our media relations team.
//             </p>
//           </div>
//           <div className="flex justify-start sm:px-0 px-3 sm:justify-end">
//             <div>
//               <h3 className="text-[24px] font-light">Contact</h3>
//               <div className="mt-3 space-y-1 text-sm text-neutral-700">
//                 <p className="font-light text-[18px]">Sara Liu</p>
//                 <p>
//                   <a
//                     href="mailto:media@viscadia.com"
//                     className=" text-[#3452FF] text-[16px] font-light"
//                   >
//                     info@viscadia.com
//                   </a>
//                 </p>
//               </div>
//               <h3 className="text-[16px] font-normal text-[#63666A] mt-4">
//                 {/* <a
//                   href="mailto: info@viscadia.com"
//                   className=" text-[#3452FF] font-light"
//                 >
//                   Viscadia
//                 </a>{" "} */}
//                 Viscadia | Forecasting Confidence
//               </h3>
//               <div className="mt-3  text-sm text-neutral-700">
//                 <p className="text-[16px] font-normal text-[#63666A]">
//                   Visit us on LinkedIn
//                 </p>
//                 <p>
//                   <a
//                     href="https://www.linkedin.com/company/viscadia-inc-"
//                     className="text-[#3452FF] text-base underline"
//                   >
//                     Linkdin
//                   </a>
//                 </p>
//                 <p>
//                   <a
//                     href="https://www.facebook.com/Viscadia"
//                     className="text-[#3452FF] text-base underline"
//                   >
//                     Facebook
//                   </a>
//                 </p>
//                 <p>
//                   <a
//                     href="https://x.com/Viscadia"
//                     className="text-[#3452FF] text-base underline"
//                   >
//                     Twitter
//                   </a>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import { pressReeaseData } from "@/data/newsPressReleases";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { notFound } from "next/navigation";
const IMAGE_SRC =
  "https://viscadia.com/wp-content/uploads/2025/02/Viscadia-Named-a-Vault-Top-Consulting-Firm-2025-1536x803.png";

export default function ViscadiaPressRelease({ imageSrc = IMAGE_SRC }) {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const makeSlug = (str) =>
    str
      ?.toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  const staticData = pressReeaseData.find(
    (item) => makeSlug(item.title) === slug
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://api.viscadia.com/api/v1/article/${slug}`
        );
        if (res.data) {
          setData(res.data);
        } else {
          setData(staticData);
        }
      } catch (err) {
        console.error("API error:", err);
        setData(staticData);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <img
          src="/__Iphone-spinner-1.gif"
          alt="Loading..."
          className="w-16 h-16"
        />
      </div>
    );
  }

  if (!data) {
    notFound();
  }

  return (
    <div>
      <main className="mx-auto mt-[80px] 2xl:max-w-[1400px] md:max-w-[85%] md:py-12">
        <Link
          href="/news-press-releases"
          className="h-[33px] sm:mx-0 mx-3 w-fit px-3 mainBg font-light text-[15px] flex justify-center items-center gap-1 rounded-sm mb-4"
        >
          <i className="ri-arrow-left-s-line font-bold text-2xl"></i> News &
          Press Releases
        </Link>

        {/* Title */}
        <h1 className="text-xl sm:mt-0 mt-2 sm:text-3xl sm:px-0 px-2 md:text-4xl font-light leading-tight">
          {data?.titletwo || data?.title || data?.data?.title}
        </h1>

        {/* Meta info */}
        <div className="mt-3 flex sm:px-0 px-3 flex-wrap items-center gap-1 text-[17px] font-light text-neutral-600">
          <span className="text-black font-light">
            {data?.date || data?.data?.date}
          </span>
          <span className="h-4 bg-stone-400 w-[1px]" />
          {/* <span className="text-black font-light">Press Release</span> */}
          <span className="text-black font-light">
            {data?.data?.type || "Press Release"}
          </span>
          <span className="h-4 bg-stone-400 w-[1px]" />
          <span className="text-black font-light">
            {data?.duration || data?.data?.duration}
          </span>
        </div>
        <div className="mt-6 sm:px-0 px-3 overflow-hidden">
          {/* {data?.section_one_image && (
            <img
              src={
                data?.section_one_image ||
                data?.img ||
                data?.imgtwo ||
                "https://viscadia.com/pressReleseImages/Thumbnail-Card-530x384.png"
              }
              alt={data?.title || ""}
              className="h-auto w-full shadow-sm object-cover"
            />
          )} */}

          {(data?.section_one_image || data?.img || data?.image) && (
            <img
              src={data?.section_one_image || data?.img || data?.image || ""}
              alt={data?.title || ""}
              className="h-auto w-full shadow-sm object-cover"
            />
          )}
        </div>
        {/* <div className="mt-6 sm:px-0 px-3 overflow-hidden">
          <img
            src={
              data?.section_one_image ||
              "https://viscadia.com/pressReleseImages/Thumbnail-Card-530x384.png"
            }
            alt={data?.title || "Press Release Thumbnail"}
            className="h-auto w-full shadow-sm object-cover"
          />
        </div> */}
        {/* Content */}
        <h1 className="text-base sm:text-[26px] text-[#3452FF] font-light mt-4 leading-tight">
          {data?.titlethree}
        </h1>

        <article className="prose prose-neutral sm:px-0 px-3 max-w-none md:prose-lg mt-3">
          {data?.data?.section_two_details && (
            <div
              dangerouslySetInnerHTML={{
                __html: data.data.section_two_details,
              }}
              className="mb-4 text-[16px] text-[#63666A] font-light"
            />
          )}

          {data?.data?.section_three_details && (
            <div
              dangerouslySetInnerHTML={{
                __html: data.data.section_three_details,
              }}
              className="mb-4 text-[16px] text-[#63666A] font-light"
            />
          )}

          {Array.isArray(data?.contenttwo)
            ? data.contenttwo.map((item, index) => (
                <div
                  key={index}
                  dangerouslySetInnerHTML={{ __html: item }}
                  className="mb-4 text-[16px] text-[#63666A] font-light"
                />
              ))
            : data?.content && (
                <div
                  dangerouslySetInnerHTML={{ __html: data.content }}
                  className="text-[16px] text-[#63666A] font-light"
                />
              )}
        </article>

        {(data?.about || data?.data?.about_viscadia) && (
          <div className="mt-8 sm:px-0 px-3">
            <h2 className="text-2xl font-light mb-4">
              {data?.aboutheader || "About Viscadia"}
            </h2>
            <p
              className="mb-4 text-[16px] text-[#63666A] font-light"
              dangerouslySetInnerHTML={{
                __html: data?.about || data?.data?.about_viscadia,
              }}
            ></p>
          </div>
        )}

        {data?.para && (
          <p className="text-[#63666A] font-light text-sm">{data?.para}</p>
        )}
        {data?.paraone && (
          <p className="text-[#63666A] mt-3 font-light text-sm">
            {data?.paraone}
          </p>
        )}

        {/* Media contact */}
        <h2 className="text-[24px] sm:px-0 px-3 mb-8 mt-24 text-[#000000] font-light">
          {data?.mediacontact || "Media Contact"}
        </h2>

        <section
          id="contact"
          className="mt-4 grid gap-4 border-t-2 bg-white py-6 md:grid-cols-2"
        >
          <div>
            <p className="text-[#63666A] sm:px-0 px-3 font-light">
              For more information, please contact our media relations team.
            </p>
          </div>
          <div className="flex justify-start sm:px-0 px-3 sm:justify-end">
            <div>
              <h3 className="text-[24px] font-light">Contact</h3>
              <div className="mt-3 space-y-1 text-sm text-neutral-700">
                <p className="font-light text-[18px]">Sara Liu</p>
                <p>
                  <a
                    href="mailto:info@viscadia.com"
                    className="text-[#3452FF] text-[16px] font-light"
                  >
                    info@viscadia.com
                  </a>
                </p>
              </div>
              <h3 className="text-[16px] font-normal text-[#63666A] mt-4">
                Viscadia | Forecasting Confidence
              </h3>
              <div className="mt-3 text-sm text-neutral-700">
                <p className="text-[16px] font-normal text-[#63666A]">
                  Visit us on LinkedIn
                </p>
                <p>
                  <a
                    href="https://www.linkedin.com/company/viscadia-inc-"
                    className="text-[#3452FF] text-base underline"
                  >
                    LinkedIn
                  </a>
                </p>
                <p>
                  <a
                    href="https://www.facebook.com/Viscadia"
                    className="text-[#3452FF] text-base underline"
                  >
                    Facebook
                  </a>
                </p>
                <p>
                  <a
                    href="https://x.com/Viscadia"
                    className="text-[#3452FF] text-base underline"
                  >
                    Twitter
                  </a>
                </p>
              </div>

              {/* <div className="mt-3 text-sm text-neutral-700">
                <p className="text-[16px] font-normal text-[#63666A]">
                  Visit us on LinkedIn
                </p>
                <p>
                  <a
                    href={
                      data?.data?.linkedin ||
                      "https://www.linkedin.com/company/viscadia-inc-"
                    }
                    className="text-[#3452FF] text-base underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </p>
                <p>
                  <a
                    href={
                      data?.data?.facebook ||
                      "https://www.facebook.com/Viscadia"
                    }
                    className="text-[#3452FF] text-base underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                </p>
                <p>
                  <a
                    href={data?.data?.twitter || "https://x.com/Viscadia"}
                    className="text-[#3452FF] text-base underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter
                  </a>
                </p>
              </div> */}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
