// "use client";
// import React from "react";
// import Link from "next/link";
// const leaders = [
//   {
//     id: 1,
//     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//     name: "Satish K. Kauta",
//     role: "Founder & CEO",
//     description:
//       "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and AbbVie, Satish also has deep experience in market research, new product planning, and business development.",
//   },
//   {
//     id: 2,
//     image: "/casestudies/doug.webp",
//     name: "Doug Willson",
//     role: "Principal",
//     description:
//       "Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
//   },
//   {
//     id: 3,
//     image: "/casestudies/Ramu-Ramalingam-1.png",
//     name: "Ramu Ramalingam",
//     role: "Principal",
//     description:
//       "His career spans over 20 years as a life sciences business development leader with experience in pharma R&D, clinical research and commercial operations. He is passionate about establishing and maintaining strong relationships with clients and delivering solutions that help them make critical strategic decisions.  ",
//   },

//   {
//     id: 4,
//     image: "/casestudies/Jim-Martin-with-Viscadia-Background.png",
//     name: "Jim Martin",
//     role: "Head Of Client Development",
//     description:
//       "His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.",
//   },
//   {
//     id: 5,
//     image: "/casestudies/Aparajit_1920x1080_Profile.png",
//     name: "Aparajit Ghosh",
//     role: "principal Head of Consulting and Head Operations",
//     description:
//       "Aparajit is a seasoned healthcare and pharmaceuticals consulting leader with 15 years of industry experience. As the head of our India operations, he drives practice leadership, client engagement, and innovative product development initiatives.",
//   },
//   {
//     id: 6,
//     image: "/casestudies/anindya.webp",
//     name: "Anindya Roy",
//     role: "Principal",
//     description:
//       "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
//   },
//   {
//     id: 7,
//     image: "/casestudies/Vipul_DP.png",
//     name: "Vipul Vaid",
//     role: "Associate Principal",
//     description:
//       "Vipul is an Associate Principal at Viscadia’s Cambridge, MA office, with over a decade of consulting experience in the pharmaceutical and biotech industry, including seven years dedicated exclusively to forecasting. He has developed deep expertise in forecasting for oncology, rare diseases, and medical devices. Vipul has also played a pivotal role in advancing team and culture initiatives at Viscadia.",
//   },
//   {
//     id: 8,
//     image: "/casestudies/Rajat_DP.png",
//     name: "Rajat Parmar",
//     role: "Associate Principal",
//     description:
//       "Rajat leads Viscadia’s European office in Lucerne, Switzerland, bringing over 8 years of expertise in forecasting, market research, and financial modelling in the life sciences industry.",
//   },
//   {
//     id: 9,
//     image: "/casestudies/KT-Headshot.png",
//     name: "krittika Tokas",
//     role: "Associate Principal",
//     description:
//       "Krittika is an Associate Principal located in our Delhi, India office.  She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.",
//   },
// ];
// const slugify = (text) =>
//   text
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)+/g, "");

// const LeadershipSection = () => {
//   return (
//     <>
//       <div className="max-w-6xl mx-auto  leaderhsipsection  py-10 px-5 lg:py-20 lg:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-10 justify-items-center">
//         {leaders.map((person) => {
//           const slug = `leadership-${slugify(person.name)}`;
//           return (
//             <Link key={person.id} href={`/${slug}`}>
//               <div className="flex pb-3 xl:px-0 px-2 hover:shadow-[0_5px_15px_rgba(0,0,0,0.35)] flex-col items-center cursor-pointer">
//                 <div className="relative  group overflow-hidden shadow-lg">
//                   <img
//                     src={person.image}
//                     alt={person.name}
//                     className="w-full h-[260px] object-cover transition-transform duration-500 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                     <p className="text-[14px] leading-4">
//                       {person.description}
//                     </p>
//                     <span className="mt-4 text-[14px]">
//                       Click to learn more &gt;
//                     </span>
//                   </div>
//                 </div>
//                 <div className="mt-2 text-center">
//                   <h2 className="text-[#BD302B] hover:text-amber-300 font-roboto text-[20px] font-normal">
//                     {person.name}
//                   </h2>
//                   <p className="text-black text-[14px] px-1 font-light">
//                     {person.role}
//                   </p>
//                 </div>
//               </div>
//             </Link>
//           );
//         })}
//       </div>
//     </>
//   );
// };

// export default LeadershipSection;

"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
const leaders = [
  {
    id: 1,
    image: "/casestudies/SKK-LinkedIn-1-1.webp",
    name: "Satish K. Kauta",
    role: "Founder & CEO",
    description:
      "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and AbbVie, Satish also has deep experience in market research, new product planning, and business development.",
  },
  {
    id: 2,
    image: "/casestudies/doug.webp",
    name: "Doug Willson",
    role: "Principal",
    description:
      "Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
  },
  {
    id: 3,
    image: "/casestudies/Ramu-Ramalingam-1.png",
    name: "Ramu Ramalingam",
    role: "Principal",
    description:
      "His career spans over 20 years as a life sciences business development leader with experience in pharma R&D, clinical research and commercial operations. He is passionate about establishing and maintaining strong relationships with clients and delivering solutions that help them make critical strategic decisions.  ",
  },

  {
    id: 4,
    image: "/casestudies/Jim-Martin-with-Viscadia-Background.png",
    name: "Jim Martin",
    role: "Head Of Client Development",
    description:
      "His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.",
  },
  {
    id: 5,
    image: "/casestudies/Aparajit_1920x1080_Profile.png",
    name: "Aparajit Ghosh",
    role: "principal Head of Consulting and Head Operations",
    description:
      "Aparajit is a seasoned healthcare and pharmaceuticals consulting leader with 15 years of industry experience. As the head of our India operations, he drives practice leadership, client engagement, and innovative product development initiatives.",
  },
  {
    id: 6,
    image: "/casestudies/anindya.webp",
    name: "Anindya Roy",
    role: "Principal",
    description:
      "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
  },
  {
    id: 7,
    image: "/casestudies/Vipul_DP.png",
    name: "Vipul Vaid",
    role: "Associate Principal",
    description:
      "Vipul is an Associate Principal at Viscadia’s Cambridge, MA office, with over a decade of consulting experience in the pharmaceutical and biotech industry, including seven years dedicated exclusively to forecasting. He has developed deep expertise in forecasting for oncology, rare diseases, and medical devices. Vipul has also played a pivotal role in advancing team and culture initiatives at Viscadia.",
  },
  {
    id: 8,
    image: "/casestudies/Rajat_DP.png",
    name: "Rajat Parmar",
    role: "Associate Principal",
    description:
      "Rajat leads Viscadia’s European office in Lucerne, Switzerland, bringing over 8 years of expertise in forecasting, market research, and financial modelling in the life sciences industry.",
  },
  {
    id: 9,
    image: "/casestudies/KT-Headshot.png",
    name: "krittika Tokas",
    role: "Associate Principal",
    description:
      "Krittika is an Associate Principal located in our Delhi, India office.  She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.",
  },
];
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

const LeadershipSection = () => {
  const [leadershipsection, setLeaderShipSection] = useState([]);

  useEffect(() => {
    const leaderdetail = async () => {
      try {
        const response = await axios.get(
          "http://54.219.242.41:4005/api/v1/leadership"
        );
        const data = response.data.data;
        if (Array.isArray(data)) {
          setLeaderShipSection(data);
        } else {
          console.error("Data is not an array:", data);
          setLeaderShipSection([]);
        }
      } catch (err) {
        console.log(err);
      }
    };
    leaderdetail();
  }, []);

  return (
    <>
      <div>
        <div className="max-w-6xl mx-auto  leaderhsipsection   px-5  lg:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-10 justify-items-center">
          {leadershipsection.map((person) => (
            <Link key={person.id} href={`/leadership/${person.id}`}>
              <div className="flex pb-3 xl:px-0 px-2 hover:shadow-[0_5px_15px_rgba(0,0,0,0.35)] flex-col items-center cursor-pointer">
                <div className="relative  group overflow-hidden shadow-lg">
                  {/* <img
                    src={person.banner_image || "/casestudies/KT-Headshot.png"}
                    alt={person.banner_heading || "Leadership member"}
                    className="w-full h-[260px] object-cover transition-transform duration-500 group-hover:scale-110"
                  /> */}
                  <img
                    src={person.banner_image || "/casestudies/KT-Headshot.png"}
                    alt={person.banner_heading || "Leadership member"}
                    className="w-full h-[260px] object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src = "/casestudies/KT-Headshot.png";
                    }}
                  />

                  <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
                    <p className="text-[14px] leading-4">
                      {person.banner_heading}
                    </p>
                    <span className="mt-4 text-[14px]">
                      Click to learn more &gt;
                    </span>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <h2 className="text-[#BD302B] hover:text-amber-300 font-roboto text-[20px] font-normal">
                    {person.banner_sub_heading}
                  </h2>
                  <p className="text-black text-[14px] px-1 font-light">
                    {person.designation}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="max-w-6xl mx-auto  leaderhsipsection  mt-5 lg:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-10 justify-items-center">
          {leaders.map((person) => {
            const slug = `leadership-${slugify(person.name)}`;
            return (
              <Link key={person.id} href={`/${slug}`}>
                <div className="flex pb-3 xl:px-0 px-2 hover:shadow-[0_5px_15px_rgba(0,0,0,0.35)] flex-col items-center cursor-pointer">
                  <div className="relative  group overflow-hidden shadow-lg">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-[260px] object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
                      <p className="text-[14px] leading-4">
                        {person.description}
                      </p>
                      <span className="mt-4 text-[14px]">
                        Click to learn more &gt;
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 text-center">
                    <h2 className="text-[#BD302B] hover:text-amber-300 font-roboto text-[20px] font-normal">
                      {person.name}
                    </h2>
                    <p className="text-black text-[14px] px-1 font-light">
                      {person.role}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default LeadershipSection;
