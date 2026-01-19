module.exports = [
"[project]/components/resuseable/PressReleseCard.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client";
// import axios from "axios";
// import Link from "next/link";
// import React, { useEffect, useState } from "react";
// export default function PressReleseCard() {
//   const [data, setData] = useState([]);
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get(
//           "https://api.viscadia.com/api/v1/article?limit=1000"
//         );
//         const apiData = Array.isArray(res.data.data) ? res.data.data : [];
//         setData(apiData);
//       } catch (err) {
//         console.error("API Error:", err);
//       }
//     };
//     fetchData();
//   }, []);
//   const makeSlug = (str) =>
//     str
//       ?.toLowerCase()
//       .replace(/[^\w\s-]/g, "")
//       .trim()
//       .replace(/\s+/g, "-");
//   return (
//     <div className="grid grid-cols-1 sm:px-0 px-3 sm:grid-cols-2 lg:grid-cols-3 py-10 sm:py-14 gap-8 w-full md:max-w-[81%] philosphy mx-auto 2xl:max-w-[1330px]">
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
//                   className="h-full w-full sm:object-fill 2xl:object-cover rounded-md"
//                   src={sectionThree?.img || item?.thumbnail}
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
__turbopack_context__.s([
    "default",
    ()=>PressReleseCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function PressReleseCard() {
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [expandedIndex, setExpandedIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null); // mobile view toggle
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchData = async ()=>{
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get("https://api.viscadia.com/api/v1/article?limit=1000");
                const apiData = Array.isArray(res.data.data) ? res.data.data : [];
                setData(apiData);
            } catch (err) {
                console.error("API Error:", err);
            }
        };
        fetchData();
    }, []);
    const makeSlug = (str)=>str?.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
    const toggleExpand = (index)=>{
        setExpandedIndex(expandedIndex === index ? null : index);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 sm:px-0 px-5 sm:grid-cols-2 lg:grid-cols-3 py-10 sm:py-19 gap-8 xl:gap-10 w-full md:max-w-6xl 2xl:gap-24 mx-auto",
        children: data?.map((item, indx)=>{
            let sectionThree = {};
            try {
                sectionThree = JSON.parse(item?.section_three_details || "{}");
            } catch (e) {
                console.error("Invalid JSON in section_three_details:", e);
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: `/${item?.slug}`,
                className: "xl:min-h-[500px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-[260px] relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-full w-full absolute top-0 hover:top-[-10px] transition-all duration-500 left-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                className: "h-full w-full sm:object-fill 2xl:object-cover rounded-md",
                                src: sectionThree?.img || item?.thumbnail,
                                alt: sectionThree?.imageName || item?.title || "Press release image"
                            }, void 0, false, {
                                fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                                lineNumber: 126,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                            lineNumber: 125,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                        lineNumber: 124,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[14px] text-stone-700 mt-4",
                                children: "NEWS"
                            }, void 0, false, {
                                fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                                lineNumber: 139,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-[23px] leading-[30px] font-light",
                                children: item?.title || item?.section_three_details
                            }, void 0, false, {
                                fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                                lineNumber: 141,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                        lineNumber: 138,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: `text-[14px] text-[#63666A] font-light mt-2 
                sm:line-clamp-none 
                ${expandedIndex === indx ? "line-clamp-none" : "line-clamp-2"}
              `,
                        children: item?.section_two_details && JSON.parse(item.section_two_details)[0]?.texts[0]
                    }, void 0, false, {
                        fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                        lineNumber: 146,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sm:hidden text-[#BD2F2C] leading-2 underline font-normal text-[14px] mt-1 cursor-pointer flex items-center gap-2",
                        onClick: (e)=>{
                            e.preventDefault();
                            toggleExpand(indx);
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sm:mt-0 mt-1",
                                children: expandedIndex === indx ? "View Less" : "View More"
                            }, void 0, false, {
                                fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                                lineNumber: 163,
                                columnNumber: 15
                            }, this),
                            expandedIndex === indx ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/viscadiaVolunteersAssets/sliderimgsone/lower.svg",
                                alt: "Less arrow",
                                className: "w-3 sm:mt-0 mt-1 h-3"
                            }, void 0, false, {
                                fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                                lineNumber: 168,
                                columnNumber: 17
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/viscadiaVolunteersAssets/sliderimgsone/upper.svg",
                                alt: "More arrow",
                                className: "w-3 sm:mt-0 mt-1 h-3"
                            }, void 0, false, {
                                fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                                lineNumber: 174,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                        lineNumber: 156,
                        columnNumber: 13
                    }, this)
                ]
            }, indx, true, {
                fileName: "[project]/components/resuseable/PressReleseCard.jsx",
                lineNumber: 123,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/resuseable/PressReleseCard.jsx",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=components_resuseable_PressReleseCard_jsx_2b6ccbe9._.js.map