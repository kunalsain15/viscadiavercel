// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// const page = () => {
//   const [showevents, setShowEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     const showdata = async () => {
//       try {
//         const showAllevents = await axios.get(
//           "https://api.viscadia.com/api/v1/events"
//         );
//         setShowEvents(showAllevents?.data?.data || []);
//         console.log(showAllevents?.data?.data || []);
//       } catch (err) {
//         console.log(err);
//       } finally {
//         setTimeout(() => {
//           setLoading(false);
//         }, 1500);
//       }
//     };
//     showdata();
//   }, []);
//   const events = [
//     {
//       id: 1,
//       title: "Intellus Institute 2025",
//       link: "/intellus-institute-2025",
//       image: "/events/Tile-Banner-512x384.png",
//       description:
//         "The Intellus Institute 2025 is a premier gathering for healthcare insights and analytics professionals, bringing together leaders from pharma, biotech, and diagnostics to drive innovation and impact. The program features keynotes, interactive workshops, panel discussions, and networking, covering topics such as generative AI in research, integrated insights for strategic decision-making, cultural considerations in healthcare communication, and real-world evidence integration.",
//     },
//     {
//       id: 2,
//       title: "Fierce Pharma Week 2025",
//       link: "/fpw-2025",
//       image: "/events/fpw2025_tile.png",
//       description:
//         "Fierce Pharma Week is where the most influential minds in life sciences come together to shape the future of pharma. Held at the Pennsylvania Convention Center in Philadelphia, the event unites experts in marketing, commercialization, medical affairs, and communications to exchange insights, explore emerging trends, and build connections that advance the industry.",
//     },
//     {
//       id: 3,
//       title: "BIO International Convention 2025",
//       link: "/bio-international-convention-2025",
//       image: "/events/BIO_Boston.png",
//       description:
//         "The BIO International Convention is the largest and most comprehensive event for biotechnology, representing the full ecosystem of biotech with over 20,000 industry leaders from across the globe. BIO is where you'll make valuable connections and build relationships. Don't miss out on this important event, and be sure to connect with us at the conference.",
//     },
//     {
//       id: 4,
//       title: "PMSA USA 2025",
//       link: "/pmsa-usa-2025",
//       image: "/events/Hollywood.png",
//       description:
//         "The PMSA Annual Conference is a leading event for analytics professionals in the pharmaceutical and biotech industries. Since its inception, it has provided a platform for sharing innovative analytical methods, exploring emerging data sources, and discussing best practices that drive data-driven decision-making. Each year, the agenda focuses on critical topics such as predictive analytics, patient and payer insights, and sales force optimization.",
//     },
//     {
//       id: 5,
//       title: "PMRC EU 2025",
//       link: "/pmrc-eu-2025",
//       image: "/events/Munich-Image.png",
//       description:
//         "The Pharma Market Research Conference is the key to uncovering knowledge and developing new business relationships. All the major players in the pharmaceutical industry are very well-represented. However, we also take great measures to make sure this conference remains intimate and exclusive. For example, the limited exhibitor spots are available to only premier providers. This helps ensure a high-quality and productive event for everyone attending.",
//     },
//     {
//       id: 6,
//       title: "Intellus Summit 2025",
//       link: "/intellus-summit-2025",
//       image: "/events/Intellus-Summit.png",
//       description:
//         "Insights and analytics professionals enable our health organizations to make informed decisions, solve complex problems, and navigate challenges effectively by leveraging a unified and coherent understanding of our business and customers. This requires in-depth analysis, contextual understanding, critical and strategic thinking, and synthesis of diverse sources.",
//     },
//     {
//       id: 7,
//       title: "PMRC USA 2025",
//       link: "/pmrc-usa-2025",
//       image: "/events/New-Jersey-1-1.png",
//       description:
//         "Explore the Pharma Market Research Conference with practical sessions led by seasoned professionals. In MasterClasses, presentations, panels, and roundtables, gain insights into pharmaceutical trends and market dynamics. Join discussions, collaborate in roundtables, and experience a conference that goes beyond the ordinary.",
//     },
//     {
//       id: 8,
//       title: "NPP 2024",
//       link: "/new-product-planning-summit",
//       image: "/events/boston.png",
//       description:
//         "New Product Planning Summit is dedicated to shaping how new product planning and related functions make informed, value-based, data-driven decisions about products in the pipeline. Life science industry professionals gather here annually to learn how and when to leverage various resources and ask the right questions to ensure commercial success.",
//     },
//   ];

//   return (
//     <>
//       <div className="sm:h-[480px] h-[400px] w-full  relative text-white">
//         <img
//           className="h-full w-full "
//           src="/events/vis_hero_interior_EVENTS-WEBINARS2.gif"
//         />

//         <div className="h-full w-full absolute top-0 left-0 z-10">
//           <div className="2xl:max-w-[1400px] sm:px-0 px-4 md:max-w-[85%] flex justify-end h-[65%] flex-col mx-auto">
//             <h2 className="text-white text-[32px] sm:text-5xl font-light tracking-wide">
//               Events
//             </h2>
//           </div>
//         </div>
//       </div>
//       <div className="pb-16">
//         {loading ? (
//           <div className="flex justify-center items-center col-span-full py-20">
//             <img
//               src="/__Iphone-spinner-1.gif"
//               alt="Loading..."
//               className="w-16 h-16"
//             />
//           </div>
//         ) : (
//           <>
//             <div className="grid grid-cols-1 eventshomepage gap-y-8 mb-8 sm:grid-cols-2 lg:grid-cols-4 gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
//               {showevents.map((showevents) => (
//                 <div key={showevents.id} className="flex flex-col space-y-3">
//                   <Link href={`/events/${showevents.id}`}>
//                     <img
//                       src={showevents.image}
//                       alt={showevents.title}
//                       className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
//                     />
//                   </Link>
//                   <h2 className="text-xl sm:text-[34px] font-light leading-none pt-1">
//                     {showevents.title}
//                   </h2>
//                   <p className="text-black font-light text-base leading-relaxed flex-grow">
//                     {showevents.sub_heading}
//                   </p>
//                   <Link href={`/events/${showevents.id}`}>
//                     <button
//                       className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
//                       type="button"
//                     >
//                       VIEW EVENT
//                     </button>
//                   </Link>
//                 </div>
//               ))}
//             </div>
//             <div className="grid grid-cols-1 eventshomepage gap-y-24 sm:mt-5 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 2xl:max-w-[1400px] max-w-[85%] mx-auto">
//               {events.map((event) => (
//                 <div key={event.id} className="flex flex-col">
//                   <Link href={event.link}>
//                     <img
//                       src={event.image}
//                       alt={event.title}
//                       className="w-full h-auto max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105 mb-3"
//                     />
//                   </Link>
//                   <h2 className="text-xl mt-2 sm:text-[34px] font-light leading-none mb-3">
//                     {event.title}
//                   </h2>
//                   <p className="text-black font-light text-base leading-relaxed mb-3 flex-grow">
//                     {event.description}
//                   </p>
//                   <Link href={event.link}>
//                     <button
//                       className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
//                       type="button"
//                     >
//                       VIEW EVENT
//                     </button>
//                   </Link>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//       <div className="">
//         <div className="grid grid-cols-1 eventshomepage gap-y-8 sm:grid-cols-2 lg:grid-cols-4  gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
//           {showevents.map((event) => (
//             <div
//               key={`dynamic-${event.slug}`}
//               className="flex flex-col space-y-3"
//             >
//               <Link href={`/events/${event.slug}`}>
//                 <img
//                   src={event.image}
//                   alt={event.title}
//                   className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
//                 />
//               </Link>
//               <h2 className="text-xl sm:text-[33px] font-light leading-none pt-1">
//                 {event.title.split(" ").slice(0, 5).join(" ")}
//               </h2>
//               {/* <p className="text-black font-light text-base leading-relaxed flex-grow">
//                   {event.sub_heading}
//                 </p> */}
//               <p className="text-black font-light text-base leading-relaxed flex-grow">
//                 {event.sub_heading.split(" ").length > 59
//                   ? event.sub_heading.split(" ").slice(0, 59).join(" ") + "..."
//                   : event.sub_heading}
//               </p>

//               <Link href={`/events/${event.slug}`}>
//                 <button
//                   className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
//                   type="button"
//                 >
//                   VIEW EVENT
//                 </button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default page;

"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
const page = () => {
  const [showevents, setShowEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  // useEffect(() => {
  //   const showdata = async () => {
  //     try {
  //       const showAllevents = await axios.get(
  //         "https://api.viscadia.com/api/v1/events"
  //       );
  //       setShowEvents(showAllevents?.data?.data || []);
  //       console.log(showAllevents?.data?.data || []);
  //     } catch (err) {
  //       console.log(err);
  //     } finally {
  //       setTimeout(() => {
  //         setLoading(false);
  //       }, 1500);
  //     }
  //   };
  //   showdata();
  // }, []);
  const events = [
    {
      id: 1,
      title: "Intellus Institute 2025",
      link: "/intellus-institute-2025",
      image: "/events/Tile-Banner-512x384.png",
      description:
        "The Intellus Institute 2025 is a premier gathering for healthcare insights and analytics professionals, bringing together leaders from pharma, biotech, and diagnostics to drive innovation and impact. The program features keynotes, interactive workshops, panel discussions, and networking, covering topics such as generative AI in research, integrated insights for strategic decision-making, cultural considerations in healthcare communication, and real-world evidence integration.",
    },
    {
      id: 2,
      title: "Fierce Pharma Week 2025",
      link: "/fpw-2025",
      image: "/events/fpw2025_tile.png",
      description:
        "Fierce Pharma Week is where the most influential minds in life sciences come together to shape the future of pharma. Held at the Pennsylvania Convention Center in Philadelphia, the event unites experts in marketing, commercialization, medical affairs, and communications to exchange insights, explore emerging trends, and build connections that advance the industry.",
    },
    {
      id: 3,
      title: "BIO International Convention 2025",
      link: "/bio-international-convention-2025",
      image: "/events/BIO_Boston.png",
      description:
        "The BIO International Convention is the largest and most comprehensive event for biotechnology, representing the full ecosystem of biotech with over 20,000 industry leaders from across the globe. BIO is where you'll make valuable connections and build relationships. Don't miss out on this important event, and be sure to connect with us at the conference.",
    },
    {
      id: 4,
      title: "PMSA USA 2025",
      link: "/pmsa-usa-2025",
      image: "/events/Hollywood.png",
      description:
        "The PMSA Annual Conference is a leading event for analytics professionals in the pharmaceutical and biotech industries. Since its inception, it has provided a platform for sharing innovative analytical methods, exploring emerging data sources, and discussing best practices that drive data-driven decision-making. Each year, the agenda focuses on critical topics such as predictive analytics, patient and payer insights, and sales force optimization.",
    },
    {
      id: 5,
      title: "PMRC EU 2025",
      link: "/pmrc-eu-2025",
      image: "/events/Munich-Image.png",
      description:
        "The Pharma Market Research Conference is the key to uncovering knowledge and developing new business relationships. All the major players in the pharmaceutical industry are very well-represented. However, we also take great measures to make sure this conference remains intimate and exclusive. For example, the limited exhibitor spots are available to only premier providers. This helps ensure a high-quality and productive event for everyone attending.",
    },
    {
      id: 6,
      title: "Intellus Summit 2025",
      link: "/intellus-summit-2025",
      image: "/events/Intellus-Summit.png",
      description:
        "Insights and analytics professionals enable our health organizations to make informed decisions, solve complex problems, and navigate challenges effectively by leveraging a unified and coherent understanding of our business and customers. This requires in-depth analysis, contextual understanding, critical and strategic thinking, and synthesis of diverse sources.",
    },
    {
      id: 7,
      title: "PMRC USA 2025",
      link: "/pmrc-usa-2025",
      image: "/events/New-Jersey-1-1.png",
      description:
        "Explore the Pharma Market Research Conference with practical sessions led by seasoned professionals. In MasterClasses, presentations, panels, and roundtables, gain insights into pharmaceutical trends and market dynamics. Join discussions, collaborate in roundtables, and experience a conference that goes beyond the ordinary.",
    },
    {
      id: 8,
      title: "NPP 2024",
      link: "/new-product-planning-summit",
      image: "/events/boston.png",
      description:
        "New Product Planning Summit is dedicated to shaping how new product planning and related functions make informed, value-based, data-driven decisions about products in the pipeline. Life science industry professionals gather here annually to learn how and when to leverage various resources and ask the right questions to ensure commercial success.",
    },
  ];

  return (
    <>
      <div className="sm:h-[480px] h-[400px] w-full  relative text-white">
        <img
          className="h-full w-full "
          src="/events/vis_hero_interior_EVENTS-WEBINARS2.gif"
        />

        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] sm:px-0 px-4 md:max-w-[85%] flex justify-end h-[65%] flex-col mx-auto">
            <h2 className="text-white text-[32px] sm:text-5xl font-light tracking-wide">
              Events
            </h2>
          </div>
        </div>
      </div>
      <div className="pb-16">
        <div className="grid grid-cols-1 eventshomepage gap-y-8 mb-8 sm:grid-cols-2 lg:grid-cols-4 gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
          {showevents.map((showevents) => (
            <div key={showevents.id} className="flex flex-col space-y-3">
              <Link href={`/events/${showevents.id}`}>
                <img
                  src={showevents.image}
                  alt={showevents.title}
                  className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
                />
              </Link>
              <h2 className="text-xl sm:text-[34px] font-light leading-none pt-1">
                {showevents.title}
              </h2>
              <p className="text-black font-light text-base leading-relaxed flex-grow">
                {showevents.sub_heading}
              </p>
              <Link href={`/events/${showevents.id}`}>
                <button
                  className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
                  type="button"
                >
                  VIEW EVENT
                </button>
              </Link>
            </div>
          ))}
        </div>

        <>
          <div className="grid grid-cols-1 eventshomepage gap-y-24 sm:mt-5 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 2xl:max-w-[1400px] max-w-[85%] mx-auto">
            {events.map((event) => (
              <div key={event.id} className="flex flex-col">
                <Link href={event.link}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-auto max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105 mb-3"
                  />
                </Link>
                <h2 className="text-xl mt-2 sm:text-[34px] font-light leading-none mb-3">
                  {event.title}
                </h2>
                <p className="text-black font-light text-base leading-relaxed mb-3 flex-grow">
                  {event.description}
                </p>
                <Link href={event.link}>
                  <button
                    className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
                    type="button"
                  >
                    VIEW EVENT
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </>
      </div>
      {!loading ? (
        <div className="flex justify-center items-center col-span-full py-20">
          <img
            src="/__Iphone-spinner-1.gif"
            alt="Loading..."
            className="w-16 h-16"
          />
        </div>
      ) : (
        <div className="">
          <div className="grid grid-cols-1 eventshomepage gap-y-8 sm:grid-cols-2 lg:grid-cols-4  gap-6 2xl:max-w-[1400px] max-w-[85%] mx-auto">
            {showevents.map((event) => (
              <div
                key={`dynamic-${event.slug}`}
                className="flex flex-col space-y-3"
              >
                <Link href={`/events/${event.slug}`}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-[210px] sm:h-[400px] max-h-[210px] object-cover rounded transition-transform duration-300 ease-in-out hover:scale-105"
                  />
                </Link>
                <h2 className="text-xl sm:text-[33px] font-light leading-none pt-1">
                  {event.title.split(" ").slice(0, 5).join(" ")}
                </h2>
                {/* <p className="text-black font-light text-base leading-relaxed flex-grow">
                    {event.sub_heading}
                  </p> */}
                <p className="text-black font-light text-base leading-relaxed flex-grow">
                  {event.sub_heading.split(" ").length > 59
                    ? event.sub_heading.split(" ").slice(0, 59).join(" ") +
                      "..."
                    : event.sub_heading}
                </p>

                <Link href={`/events/${event.slug}`}>
                  <button
                    className="frm_button_submit mt-8 cursor-pointer bg-[#BD302B] hover:bg-[#8b0e0a] text-white font-sans font-light text-base px-[20px] py-[7px] frm_final_submit w-fit"
                    type="button"
                  >
                    VIEW EVENT
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default page;
