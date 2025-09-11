// // import React from "react";
// // import { FaCalendar, FaLocationDot } from "react-icons/fa6";
// // import Link from "next/link";
// // const Page = () => {
// //     const webinarss = [
// //         {
// //             id: 1,
// //             title: "Intellus Institute 2025",
// //             slug: "intellus-institute-2025",
// //             image: "/webinarss/Intellus-WHB.png", // right side wali background image
// //             logo: "/webinarss/Intellus-Logo-768x768.png", // left side logo
// //             date: "September 10-12, 2025",
// //             location: "Hyatt Regency New Brunswick, New Jersey, USA",
// //         },

// //     ];

// //     const aboutConference = [
// //         {
// //             title: "ABOUT CONFERENCE",
// //             description: `The Intellus Institute 2025 is a premier gathering for healthcare
// //     insights and analytics professionals, bringing together leaders
// //     from pharma, biotech, and diagnostics to drive innovation and
// //     impact. The program features keynotes, interactive workshops,
// //     panel discussions, and networking, covering topics such as
// //     generative AI in research, integrated insights for strategic
// //     decision-making, cultural considerations in healthcare
// //     communication, and real-world evidence integration.`,
// //             image: "/webinarss/BIO_About.png",
// //         },
// //     ];
// //     const leaders = [
// //         {
// //             id: 1,
// //             image: '/casestudies/doug.webp',
// //             name: 'Doug Willson',
// //             role: 'Principal',
// //             description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
// //             click: 'Click to learn more >',
// //         },
// //         {
// //             id: 2,
// //             image: '/webinarss/Shivangi-Dhir-DP.png',
// //             name: 'Shivangi Dhir',
// //             role: 'Manager, Strategic Forecasting',
// //             description: 'Shivangi Dhir works as Manager, Strategic Forecasting at our Washington D.C. office in US. She has over 7+ years of consulting experience in the pharmaceutical industry.',
// //         },

// //         {
// //             id: 3,
// //             image: '/webinarss/himanshu.webp',
// //             name: 'Himanshu Gurnani',
// //             role: 'Manager, Strategic Forecasting',
// //             description: 'Himanshu works as a Manager, Strategic Forecasting in our Cambridge office. He has more than 8 years of consulting experience in the pharmaceutical industry.',
// //             click: 'Click to learn more >',
// //         },



// //     ];

// //     const Speaker = [
// //         {
// //             imgone:
// //                 "https://viscadia.com/wp-content/uploads/2025/08/Shivangi-Dhir-720x720-1-384x384.png",
// //             imgtwo:
// //                 "https://viscadia.com/wp-content/uploads/2024/02/Mask-group-5-384x384.webp",
// //             headerone: "Shivangi Dhir & Doug Willson",
// //             headertwo: "Manager & Principal, Viscadia",
// //             headerthree:
// //                 "Topic: A New Approach for Modeling Timing and Order of Entry Effects",
// //             headerfour: "Date: September 11, 2025",
// //             headerfive: "Time: 01:15 PM (EST)",
// //             button: "Agenda",
// //             headersix:
// //                 "Survey-based demand studies rarely provide good estimates of timing and order-of-entry effects. In this presentation we share new tools for modeling timing and order-of-entry effects that combine models based on secondary data with new metrics from survey-based demand research.",
// //             linkone: "https://viscadia.techaround.com/leadership/shivangi-dhir/",
// //             linktwo: "https://viscadia.techaround.com/leadership/doug-willson/",
// //             buttonLink: "https://www.intellus.org/webinarss-Webinars/Institute-2025",
// //         },
// //     ];
// //     const slugify = (text) =>
// //         text
// //             .toLowerCase()
// //             .replace(/[^a-z0-9]+/g, '-')
// //             .replace(/(^-|-$)+/g, '')


// //     return (
// //         <div>
// //             {webinarss.map((webinars) => (
// //                 <div
// //                     key={webinars.id}
// //                     className="relative w-full flex flex-col-reverse lg:flex-row"
// //                 >
// //                     {/* Left Section with Background Image */}
// //                     <div className="relative z-20 w-full md:w-[69%] h-[450px]">
// //                         {/* Content absolute position pe */}
// //                         <div className="absolute top-10 left-10 flex flex-col items-start text-left sm:ml-16">
// //                             {/* Logo */}
// //                             <img
// //                                 src={webinars.logo}
// //                                 alt="webinars logo"
// //                                 className="w-60 h-60 mb-4"
// //                             />

// //                             {/* Title */}
// //                             <h1 className="text-[#133D66] text-[28px] font-light">
// //                                 {webinars.title}
// //                             </h1>

// //                             {/* Date & Location ek hi line me */}
// //                             <div className="sm:flex items-center gap-6 mt-3 text-[#133D66] text-[14px] font-light whitespace-nowrap w-full overflow-x-auto">
// //                                 <span className="flex text-[14px] items-center gap-2">
// //                                     <FaCalendar className="text-[22px]" /> {webinars.date}
// //                                 </span>
// //                                 <span className="flex text-[14px] items-center gap-2">
// //                                     <FaLocationDot className="text-[22px]" /> {webinars.location}
// //                                 </span>
// //                             </div>
// //                         </div>
// //                     </div>

// //                     {/* Right Section with Background Image */}
// //                     <div
// //                         className="relative z-10 w-full ml-0 xl:-ml-40 h-[450px] bg-cover "
// //                         style={{
// //                             backgroundImage: `url(${webinars.image})`,
// //                         }}
// //                     ></div>
// //                 </div>
// //             ))}

// //             <div className="font-sans text-[#2e2e2e]">
// //                 {aboutConference.map((item, index) => (
// //                     <section
// //                         key={index}
// //                         className="relative min-h-[400px] bg-white bg-[url('/webinarss/BIO_About.png')] bg-cover bg-no-repeat bg-left-top flex items-center"
// //                     >
// //                         <div className="container mx-auto px-5 lg:px-8 py-12 md:py-16">
// //                             <div className="max-w-xl ml-auto text-left">
// //                                 <h2 className="text-white text-[32px] font-light leading-tight">
// //                                     {item.title}
// //                                 </h2>
// //                                 <p className="mt-4 text-white font-light text-base leading-[1.1]">
// //                                     {item.description}
// //                                 </p>
// //                             </div>
// //                         </div>
// //                     </section>
// //                 ))}
// //             </div>
// //             <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
// //                 {/* Heading */}
// //                 <h2 className="text-center text-black text-3xl sm:text-4xl font-light mb-8">
// //                     Speaker
// //                 </h2>

// //                 {Speaker.map((item, index) => (
// //                     <div key={index}>
// //                         {/* Main Container */}
// //                         <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
// //                             {/* Left Side Images */}
// //                             <div className="flex gap-4">
// //                                 <a
// //                                     href={item.linkone}
// //                                     target="_blank"
// //                                     rel="noopener noreferrer"
// //                                 >
// //                                     <img
// //                                         src={item.imgone}
// //                                         alt="Speaker 1"
// //                                         className="w-[185px] h-[185px] object-cover rounded-full"
// //                                     />
// //                                 </a>
// //                                 <a
// //                                     href={item.linktwo}
// //                                     target="_blank"
// //                                     rel="noopener noreferrer"
// //                                 >
// //                                     <img
// //                                         src={item.imgtwo}
// //                                         alt="Speaker 2"
// //                                         className="w-[185px] h-[185px] object-cover rounded-full"
// //                                     />
// //                                 </a>
// //                             </div>

// //                             {/* Right Side Details */}
// //                             <div className="max-w-md text-left">
// //                                 <h4 className="text-[#BD302B] hover:text-[#F4D35E] text-lg font-normal mb-1">
// //                                     {item.headerone}
// //                                 </h4>
// //                                 <p className="text-black font-light text-[14px] mb-1">
// //                                     {item.headertwo}
// //                                 </p>
// //                                 <p className="text-black font-light text-[14px] mb-1">
// //                                     {item.headerthree}
// //                                 </p>
// //                                 <p className="text-black font-light text-[14px] mb-1">
// //                                     {item.headerfour}
// //                                 </p>
// //                                 <p className="text-black font-light text-[14px] mb-3">
// //                                     {item.headerfive}
// //                                 </p>
// //                                 <a
// //                                     href={item.buttonLink}
// //                                     target="_blank"
// //                                     rel="noopener noreferrer"
// //                                     className="inline-block bg-[#BD302B] hover:bg-[#cf1e18] text-white text-base font-light py-2 px-6"
// //                                 >
// //                                     {item.button}
// //                                 </a>
// //                             </div>
// //                         </div>

// //                         {/* Description */}
// //                         <p className="text-left mt-4 text-[#63666A] font-light">
// //                             {item.headersix}
// //                         </p>
// //                     </div>
// //                 ))}
// //             </div>
// //             <div className="forcastingspeacialist mt-4">
// //                 <h1 className="text-black md:text-[38px] text-[19px] text-center font-light">Our Forecasting Specialists at the webinars</h1>
// //             </div>
// //             <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 mt-[20px] mb-[30px] gap-8 max-w-[1000px] mx-auto">
// //                 {leaders.map((person) => {
// //                     const slug = `leadership-${slugify(person.name)}`
// //                     return (
// //                         <Link key={person.id} href={`/leadership/${slug}`}>
// //                             <div className="flex pb-3 xl:px-0 px-2 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
// //                                 <div className="relative w-[310px] h-[240px] group overflow-hidden shadow-lg">
// //                                     <img
// //                                         src={person.image}
// //                                         alt={person.name}
// //                                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
// //                                     />
// //                                     <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
// //                                         <p className="text-[14px] leading-4">{person.description}</p>
// //                                         <span className="mt-4 text-[14px]">{person.click} </span>
// //                                     </div>
// //                                 </div>
// //                                 <div className="mt-2 text-center">
// //                                     <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
// //                                         {person.name}
// //                                     </h2>
// //                                     <p className="text-black text-[14px] px-1 font-light">
// //                                         {person.role}
// //                                     </p>
// //                                 </div>
// //                             </div>
// //                         </Link>
// //                     )
// //                 })}
// //             </div>

// //             <div className="flex flex-col items-center bg-white py-10 px-4 sm:px-6 md:px-24">
// //                 {/* Heading */}
// //                 <h2 className="text-center text-[19px] md:text-[38px] font-light text-black mb-5 font-['Open_Sans']">
// //                     Book a meeting with us
// //                 </h2>

// //                 {/* Form Container */}
// //                 <div className="flex justify-center w-full">
// //                     <form className="w-full max-w-2xl space-y-4">
// //                         {/* Form Fields */}
// //                         <div className="flex flex-col sm:flex-row gap-4">
// //                             {/* Name Field */}
// //                             <div className="w-full sm:w-1/2">
// //                                 <input
// //                                     type="text"
// //                                     name="name"
// //                                     id="form-field-name"
// //                                     className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
// //                                     placeholder="Name*"
// //                                     required
// //                                 />
// //                             </div>
// //                             {/* Company Field */}
// //                             <div className="w-full sm:w-1/2">
// //                                 <input
// //                                     type="text"
// //                                     name="company"
// //                                     id="form-field-company"
// //                                     className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
// //                                     placeholder="Company*"
// //                                     required
// //                                 />
// //                             </div>
// //                         </div>

// //                         {/* Email Field */}
// //                         <div className="w-full">
// //                             <input
// //                                 type="email"
// //                                 name="email"
// //                                 id="form-field-email"
// //                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
// //                                 placeholder="Email*"
// //                                 required
// //                             />
// //                         </div>

// //                         {/* Job Title Field */}
// //                         <div className="w-full">
// //                             <input
// //                                 type="text"
// //                                 name="job_title"
// //                                 id="form-field-job-title"
// //                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
// //                                 placeholder="Job Title"
// //                             />
// //                         </div>

// //                         {/* Contact Number Field */}
// //                         <div className="w-full">
// //                             <input
// //                                 type="number"
// //                                 name="contact_number"
// //                                 id="form-field-contact-number"
// //                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
// //                                 placeholder="Contact Number"
// //                             />
// //                         </div>

// //                         {/* Message Field */}
// //                         <div className="w-full">
// //                             <textarea
// //                                 name="message"
// //                                 id="form-field-message"
// //                                 rows="4"
// //                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
// //                                 placeholder="Message"
// //                             ></textarea>
// //                         </div>

// //                         {/* Submit Button */}
// //                         <div className="w-full">
// //                             <button
// //                                 type="submit"
// //                                 className="w-full bg-[#63666A] text-white text-base font-semibold py-2 px-4 hover:bg-[#F4D35E] hover:text-white transition-colors duration-300"
// //                             >
// //                                 Submit
// //                             </button>
// //                         </div>
// //                     </form>
// //                 </div>
// //             </div>
// //         </div >
// //     );
// // };

// // export default Page;












// import React from "react";
// import { FaCalendar, FaLocationDot } from "react-icons/fa6";
// import Link from "next/link";
// import { notFound } from "next/navigation";

// const Page = ({ params }) => {
//     const webinars = [
//         {
//             id: 1,
//             title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modelling Fundamentals",
//             slug: "intellus-institute-2025",
//             bgimageone: "/webinars/VIS_Q4_webinarPage_Thumbnail.png",
//             titlethree: "Join us for an in-depth webinar where we’ll explore the dynamic landscape of vaccine forecasting.  We will examine the current and future market trends, share insights into the complexities of predicting vaccine demand, and break down the essential fundamentals of developing effective vaccine forecasting models. Don’t miss out on this opportunity to deepen your understanding of vaccine forecasts.",

//             about: {
//                 title: "ABOUT CONFERENCE",
//                 description: `The Intellus Institute 2025 is a premier gathering for healthcare insights and analytics professionals, bringing together leaders from pharma, biotech, and diagnostics to drive innovation and impact. The program features keynotes, interactive workshops, panel discussions, and networking, covering topics such as generative AI in research, integrated insights for strategic decision-making, cultural considerations in healthcare communication, and real-world evidence integration.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             speaker: {
//                 speaker: "Speaker",
//                 imgone: "https://viscadia.com/wp-content/uploads/2025/08/Shivangi-Dhir-720x720-1-384x384.png",
//                 imgtwo: "https://viscadia.com/wp-content/uploads/2024/02/Mask-group-5-384x384.webp",
//                 headerone: "Shivangi Dhir & Doug Willson",
//                 headertwo: "Manager & Principal, Viscadia",
//                 headerthree: "Topic: A New Approach for Modeling Timing and Order of Entry Effects",
//                 headerfour: "Date: September 11, 2025",
//                 headerfive: "Time: 01:15 PM (EST)",
//                 button: "Agenda",
//                 headersix: "Survey-based demand studies rarely provide good estimates of timing and order-of-entry effects. In this presentation we share new tools for modeling timing and order-of-entry effects that combine models based on secondary data with new metrics from survey-based demand research.",
//                 linkone: "/forecasting/shivangi-dhir",
//                 linktwo: "/forecasting/doug-willson",
//                 buttonLink: "https://www.intellus.org/webinarss-Webinars/Institute-2025",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/doug.webp",
//                     name: "Doug Willson",
//                     role: "Principal",
//                     description: "Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 2,
//                     image: "/webinarss/Shivangi-Dhir-DP.png",
//                     name: "Shivangi Dhir",
//                     role: "Manager, Strategic Forecasting",
//                     description: "Shivangi Dhir works as Manager, Strategic Forecasting at our Washington D.C. office in US. She has over 7+ years of consulting experience in the pharmaceutical industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 3,
//                     image: "/webinarss/himanshu.webp",
//                     name: "Himanshu Gurnani",
//                     role: "Manager, Strategic Forecasting",
//                     description: "Himanshu works as a Manager, Strategic Forecasting in our Cambridge office. He has more than 8 years of consulting experience in the pharmaceutical industry.",
//                     click: "Click to learn more >",
//                 },
//             ],
//         },
//         {
//             id: 2,
//             title: "Fierce Pharma Week",
//             slug: "fpw-2025",
//             bgimagetwo: "/webinarss/WHB_FPW2025.png",
//             logosize: "/webinarss/Color-Loged_FPW-1536x664.png",
//             bookameeting: "/webinarss/Badge_FPW2025.png",
//             date: "September 8-11, 2025",
//             location: "Pennsylvania Convention Center, Philadelphia, PA",
//             about: {
//                 title: "About Conference",
//                 description: `Fierce Pharma Week is where the most influential minds in life sciences come together to shape the future of pharma. Held at the Pennsylvania Convention Center in Philadelphia, the webinars unites experts in marketing, commercialization, medical affairs, and communications to exchange insights, explore emerging trends, and build connections that advance the industry. Through thought-provoking sessions, collaborative discussions, and networking opportunities, Fierce Pharma Week offers a powerful platform for driving innovation and improving patient outcomes.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             speaker: {
//                 speaker: "Speaker",
//                 imgone: "/webinarss/AR_DP.png",
//                 headerone: "Anindya Roy",
//                 headertwo: "Principal, Viscadia",
//                 headerthree: "Topic: Navigating the Niche – Forecasting in Ultra-Rare Diseases and Cell & Gene Therapies",
//                 headerfour: "Date: 9 September, 2025",
//                 headerfive: "Time: 11:45 AM (EST)",
//                 button: "Agenda",
//                 headersix: "Survey-based demand studies rarely provide good estimates of timing and order-of-entry effects. In this presentation we share new tools for modeling timing and order-of-entry effects that combine models based on secondary data with new metrics from survey-based demand research.",
//                 linkone: "/forecasting/shivangi-dhir",
//                 linktwo: "/forecasting/doug-willson",
//                 buttonLink: "https://www.fiercepharmaweek.com/fiercepharmaweekcom/full-agenda-fierce-pharma-week",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//                     name: "Satish K. Kauta",
//                     role: "Founder & CEO",
//                     description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
//                 },
//                 {
//                     id: 2,
//                     image: "/casestudies/anindya.webp",
//                     name: "Anindya Roy",
//                     role: "Principal",
//                     description: "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/Jim-Martin-with-Viscadia-Background.png",
//                     name: "Jim Martin",
//                     role: "Head Of Client Development",
//                     description: "His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.",
//                 },
//             ],
//         },
//         {
//             id: 3,
//             title: "BIO International Convention 2025",
//             slug: "bio-international-convention-2025",
//             bgimagethree: "/webinarss/BIO_WHB-1.png",
//             logosizethree: "/webinarss/BIO-Logo-1-681x152.png",
//             date: "June 16-19, 2025",
//             location: "Boston Convention & Exhibition Center",
//             about: {
//                 title: "About BIO",
//                 description: `The BIO International Convention is the largest and most comprehensive webinars for biotechnology, representing the full ecosystem of biotech with over 20,000 industry leaders from across the globe. BIO is where you’ll make valuable connections and build relationships. Don't miss out on this important webinars, and be sure to connect with us at the conference.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//                     name: "Satish K. Kauta",
//                     role: "Founder & CEO",
//                     description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
//                 },
//                 {
//                     id: 2,
//                     image: "/casestudies/Ramu-Ramalingam-1.png",
//                     name: "Ramu Ramalingam",
//                     role: "Principal",
//                     description: "His career spans over 20 years as a life sciences business development leader with experience in pharma R&D, clinical research and commercial operations. He is passionate about establishing and maintaining strong relationships with clients and delivering solutions that help them make critical strategic decisions.",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/Jim-Martin-with-Viscadia-Background.png",
//                     name: "Jim Martin",
//                     role: "Head Of Client Development",
//                     description: "His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.",
//                 },
//                 {
//                     id: 4,
//                     image: "/casestudies/Vipul_DP.png",
//                     name: "Vipul Vaid",
//                     role: "Associate Principal",
//                     description: "Vipul is an Associate Principal at Viscadia’s Cambridge, MA office, with over a decade of consulting experience in the pharmaceutical and biotech industry, including seven years dedicated exclusively to forecasting. He has developed deep expertise in forecasting for oncology, rare diseases, and medical devices. Vipul has also played a pivotal role in advancing team and culture initiatives at Viscadia.",
//                 },
//             ],
//             agendaforecasting: [
//                 {
//                     agenda: "Agenda",
//                 },
//             ],
//         },
//         {
//             id: 4,
//             title: "PMSA USA 2025",
//             slug: "pmsa-usa-2025",
//             bgimagethree: "/webinarss/PMSA-USA-2025.png",
//             logosizethree: "/webinarss/PMSA-LOGO--681x229.png",
//             date: "May 18-21, 2025",
//             location: "Hollywood, Florida",
//             about: {
//                 title: "ABOUT PMSA",
//                 description: `The PMSA Annual Conference is a leading webinars for analytics professionals in the pharmaceutical and biotech industries. Since its inception, it has provided a platform for sharing innovative analytical methods, exploring emerging data sources, and discussing best practices that drive data-driven decision-making. Each year, the agenda focuses on critical topics such as predictive analytics, patient and payer insights, and sales force optimization. Attendees also gain valuable skills through sessions on mentoring, storytelling, and analytics talent development. As a cornerstone of PMSA’s mission, the conference fosters collaboration and innovation, advancing the role of analytics in improving healthcare outcomes.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//                     name: "Satish K. Kauta",
//                     role: "Founder & CEO",
//                     description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
//                 },
//                 {
//                     id: 2,
//                     image: "/casestudies/Ramu-Ramalingam-1.png",
//                     name: "Ramu Ramalingam",
//                     role: "Principal",
//                     description: "His career spans over 20 years as a life sciences business development leader with experience in pharma R&D, clinical research and commercial operations. He is passionate about establishing and maintaining strong relationships with clients and delivering solutions that help them make critical strategic decisions.",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/anindya.webp",
//                     name: "Anindya Roy",
//                     role: "Principal",
//                     description: "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
//                 },
//                 {
//                     id: 4,
//                     image: "/casestudies/Jim-Martin-with-Viscadia-Background.png",
//                     name: "Jim Martin",
//                     role: "Head Of Client Development",
//                     description: "His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.",
//                 },
//             ],
//             agendaforecasting: [
//                 {
//                     agenda: "Agenda",
//                 },
//             ],
//         },
//         {
//             id: 5,
//             title: "PMRC EC 2025",
//             slug: "pmrc-eu-2025",
//             bgimagethree: "/webinarss/PMRC-EUROPE-2025.png",
//             logosizethree: "/webinarss/PMRC-EU-Logo-1536x391.png",
//             date: "April 23-24, 2025",
//             location: "Munich, Germany",
//             about: {
//                 title: "ABOUT PMRC",
//                 description: `Explore the Pharma Market Research Conference with practical sessions led by seasoned professionals. In MasterClasses, presentations, panels, and roundtables, gain insights into pharmaceutical trends and market dynamics. Join discussions, collaborate in roundtables, and experience a conference that goes beyond the ordinary. This webinars is your gateway to shaping the future of pharmaceutical market research, offering straightforward insights. Join us for an industry immersion that's genuine and enlightening. Your path to understanding begins here.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             speaker: {
//                 speaker: "Speaker",
//                 imgone: "/webinarss/Rajat_DP-553x553-1.png",
//                 imgtwo: "/casestudies/doug.webp",
//                 headerone: "Rajat Parmar & Doug Willson",
//                 headertwo: "Principal, Viscadia",
//                 headerthree: "Topic: New Tools for Modeling Timing and Order of Entry Effects",
//                 headerfour: "Date: April 23, 2025",
//                 headerfive: "Time: 4:20 PM (CET)",
//                 button: "Agenda",
//                 headersix: "Survey-based demand studies for pipeline products rarely provide good estimates of timing and order-of-entry effects as they arise mostly as a consequence of real-world prescribing experience. Forecasters often rely on secondary data analogs to model the effects of timing and order-of-entry, but these estimates often fail to capture the unique characteristics and market situation for pipeline products. This presentation shares new tools for modeling timing and order-of-entry that combine methods based on secondary data with new metrics from survey-based demand research. Accuracy of the methodology is demonstrated with several case studies.",
//                 linkone: "/forecasting/shivangi-dhir",
//                 linktwo: "/forecasting/doug-willson",
//                 buttonLink: "https://www.intellus.org/webinarss-Webinars/Institute-2025",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//                     name: "Satish K. Kauta",
//                     role: "Founder & CEO",
//                     description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 2,
//                     image: "/casestudies/Rajat_DP.png",
//                     name: "Rajat Parmar",
//                     role: "Associate Principal",
//                     description: "Rajat leads Viscadia’s European office in Lucerne, Switzerland, bringing over 8 years of expertise in forecasting, market research, and financial modelling in the life sciences industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/doug.webp",
//                     name: "Doug Willson",
//                     role: "Principal",
//                     description: "Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 4,
//                     image: "/webinarss/Shivangi-Dhir-DP.png",
//                     name: "Shivangi Dhir",
//                     role: "Manager, Strategic Forecasting",
//                     description: "Shivangi Dhir works as Manager, Strategic Forecasting at our Washington D.C. office in US. She has over 7+ years of consulting experience in the pharmaceutical industry.",
//                     click: "Click to learn more >",
//                 },
//             ],
//         },
//         {
//             id: 6,
//             title: "Intellus Summit 2025",
//             slug: "intellus-summit-2025",
//             bgimagethree: "/webinarss/Intellus-Summit-2025.png",
//             logosizefour: "/webinarss/IntellusWorldwide-3-pillars-681x345-1.png",
//             date: "March 11-13, 2025",
//             location: "Charlotte, NC",
//             about: {
//                 title: "ABOUT INTELLUS",
//                 description: `Intellus Worldwide is the premier not-for-profit organization dedicated to advancing the field of healthcare insights and analytics. For over 60 years, it has been a trusted partner to pharmaceutical, biotech, and medical device and diagnostic companies, delivering unparalleled value through advocacy, professional development, and a robust network of industry leaders.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             speaker: {
//                 speaker: "Speaker",
//                 imgone: "/webinarss/Mask-group-5.webp",
//                 headerone: "Doug Willson",
//                 headertwo: "Principal, Viscadia",
//                 headerthree: "Topic: A Behavioral Economics Perspective on Forecasting and Demand Research.",
//                 headerfour: "Date: March 11, 2025",
//                 headerfive: "Time: 4:40 PM (EST)",
//                 button: "Agenda",
//                 headersix: "The presentation, Behavioral Economics Perspective on Forecasting and Demand Research, examines the impact of cognitive biases on demand research and forecasting accuracy. It highlights how these biases influence assumptions and explores strategies to identify and correct common mistakes, leading to more reliable forecasting outcomes.",
//                 linkone: "/forecasting/shivangi-dhir",
//                 linktwo: "/forecasting/doug-willson",
//                 buttonLink: "https://www.intellus.org/webinarss-Webinars/Institute-2025",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//                     name: "Satish K. Kauta",
//                     role: "Founder & CEO",
//                     description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 2,
//                     image: "/casestudies/anindya.webp",
//                     name: "Anindya Roy",
//                     role: "Principal",
//                     description: "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/doug.webp",
//                     name: "Doug Willson",
//                     role: "Principal",
//                     description: "Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
//                     click: "Click to learn more >",
//                 },
//             ],
//             Highlightsofthewebinars: [
//                 {
//                     text: "Highlights of the webinars",
//                     imgone: "/webinarss/Intellus3-Medium.png",
//                     imgtwo: "/webinarss/Intellus2-Medium.png",
//                     linkone: "/webinarss/intellus-3",
//                     linktwo: "/webinarss/intellus-2",
//                 },
//             ],
//         },
//         {
//             id: 7,
//             title: "We are Presenting & Exhibiting at PMRC",
//             titlethree: "New Tools for Modeling Timing and Order of Entry Effects",
//             slug: "pmrc-usa-2025",
//             bgimagethree: "/webinarss/PMRC-USA-2025-768x393.png",
//             logosizefour: "/webinarss/Pharma-Market-Research-Conference-logo-USA1.webp",
//             date: "February 5-6, 2025",
//             location: "Newark, New Jersey",
//             about: {
//                 title: "ABOUT PMRC",
//                 description: `Explore the Pharma Market Research Conference with practical sessions led by seasoned professionals. In MasterClasses, presentations, panels, and roundtables, gain insights into pharmaceutical trends and market dynamics. Join discussions, collaborate in roundtables, and experience a conference that goes beyond the ordinary. This webinars is your gateway to shaping the future of pharmaceutical market research, offering straightforward insights. Join us for an industry immersion that's genuine and enlightening. Your path to understanding begins here.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             speaker: {
//                 speaker: "Speaker",
//                 imgone: "/webinarss/Mask-group-5.webp",
//                 headerone: "Doug Willson",
//                 headertwo: "Principal, Viscadia",
//                 headerthree: "Topic: New Tools for Modeling Timing and Order of Entry Effects",
//                 headerfour: "Date: Feb 5, 2025",
//                 headerfive: "Time: 3:40 PM-4:10 PM (EST)",
//                 button: "Agenda",
//                 headersix: "Survey-based demand studies for pipeline products rarely provide good estimates of timing and order-of-entry effects as they arise mostly as a consequence of real-world prescribing experience. Forecasters often rely on secondary data analogs to model the effects of timing and order-of-entry but these estimates often fail to capture the unique characteristics and market situations for pipeline products. This presentation shares new tools for modeling timing and order-of-entry that combine models based on secondary data with new metrics from survey-based demand research. Accuracy of the methodology is demonstrated with several case studies.",
//                 linkone: "/forecasting/shivangi-dhir",
//                 linktwo: "/forecasting/doug-willson",
//                 buttonLink: "https://www.intellus.org/webinarss-Webinars/Institute-2025",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//                     name: "Satish K. Kauta",
//                     role: "Founder & CEO",
//                     description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 2,
//                     image: "/casestudies/doug.webp",
//                     name: "Doug Willson",
//                     role: "Principal",
//                     description: "Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/anindya.webp",
//                     name: "Anindya Roy",
//                     role: "Principal",
//                     description: "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
//                     click: "Click to learn more >",
//                 },
//             ],
//         },
//         {
//             id: 8,
//             title: "New Product Planning Summit",
//             slug: "new-product-planning-summit",
//             bgimagethree: "/webinarss/NPP-2024.png",
//             logosizefive: "/webinarss/Frame-46.webp",
//             date: "September 30 - October 1, 2024",
//             location: "Boston, MA",
//             about: {
//                 title: "ABOUT NPP",
//                 description: `New Product Planning Summit is dedicated to shaping how new product planning and related functions make informed, value-based, data-driven decisions about products in the pipeline. Life science industry professionals gather here annually to learn how and when to leverage various resources and ask the right questions to ensure commercial success.`,
//                 image: "/webinarss/BIO_About.png",
//             },
//             speaker: {
//                 speaker: "Presenting Speaker",
//                 imgone: "/webinarss/anindyasight.webp",
//                 headerone: "Anindya Roy",
//                 headertwo: "Principal, Viscadia",
//                 headerthree: "Topic: Translating Research to Revenue: Forecasting for Clinical Development Planning and Go-to-Market Strategy.",
//                 headerfour: "Date: 9/30 at 12:15 pm",
//                 button: "Learn More",
//                 linkone: "/forecasting/shivangi-dhir",
//                 linktwo: "/forecasting/doug-willson",
//                 buttonLink: "https://www.intellus.org/webinarss-Webinars/Institute-2025",
//             },
//             forecasting: [
//                 {
//                     id: 1,
//                     image: "/casestudies/SKK-LinkedIn-1-1.webp",
//                     name: "Satish K. Kauta",
//                     role: "Founder & CEO",
//                     description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/anindya.webp",
//                     name: "Anindya Roy",
//                     role: "Principal",
//                     description: "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 3,
//                     image: "/casestudies/Vipul_DP.png",
//                     name: "Vipul Vaid",
//                     role: "Associate Principal",
//                     description: "Vipul is an Associate Principal at Viscadia’s Cambridge, MA office, with over a decade of consulting experience in the pharmaceutical and biotech industry, including seven years dedicated exclusively to forecasting. He has developed deep expertise in forecasting for oncology, rare diseases, and medical devices. Vipul has also played a pivotal role in advancing team and culture initiatives at Viscadia.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 4,
//                     image: "/webinarss/pulkit.webp",
//                     name: "Pulkit Goel",
//                     role: "Manager, Strategic Forecasting",
//                     description: "Pulkit works as a Manager, Strategic Forecasting in our Cambridge office. He has more than 10 years of consulting experience in the pharmaceutical industry.",
//                     click: "Click to learn more >",
//                 },
//                 {
//                     id: 5,
//                     image: "/webinarss/Sai-Kadambari-1080x1080-1.png",
//                     name: "Sai Kadambari",
//                     role: "Associate Consultant",
//                     description: "",
//                 },
//             ],
//         },
//     ];

//     const { slug } = params;

//     // Find a single webinar by slug
//     const webinar = webinars.find((e) => e.slug === slug);

//     if (!webinar) {
//         return notFound();
//     }

//     const slugify = (text) =>
//         text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

//     return (
//         <div>
//             <div key={webinar.id} className="relative w-full flex flex-col-reverse lg:flex-row">
//                 {/* Left Section with Background Image */}
//                 <div className="relative z-20 w-full md:w-[69%] h-[450px]">
//                     <div className="absolute top-10 left-10 flex flex-col items-start text-left sm:ml-16">
//                         {webinar.logosize ? (
//                             <img
//                                 src={webinar.logosize}
//                                 alt="webinar logo"
//                                 className="mb-4 mt-[40px] xl:w-[405px] xl:h-[210px] w-[360px] h-[160px]"
//                             />
//                         ) : webinar.logo ? (
//                             <img
//                                 src={webinar.logo}
//                                 alt="webinar logo"
//                                 className="w-60 h-60 mb-4"
//                             />
//                         ) : webinar.logosizethree ? (
//                             <img
//                                 src={webinar.logosizethree}
//                                 alt="webinar logo"
//                                 className="mb-4 mt-[70px] w-[360px] h-[106px]"
//                             />
//                         ) : webinar.logosizefour ? (
//                             <img
//                                 src={webinar.logosizefour}
//                                 alt="webinar logo"
//                                 className="mb-4 mt-7"
//                             />
//                         ) : webinar.logosizefive ? (
//                             <img
//                                 src={webinar.logosizefive}
//                                 alt="webinar logo"
//                                 className="mb-4 w-full h-56 mt-7"
//                             />
//                         ) : null}

//                         <h1 className="text-black text-[28px] leading-tight font-light">
//                             {webinar.title}
//                         </h1>
//                         <h2 className="text-[#63666a] mt-4 text-base font-light leading-tight">
//                             {webinar.titlethree}
//                         </h2>

//                         {/* <div className="sm:flex items-center gap-6 mt-3 text-[#133D66] text-[14px] font-light whitespace-nowrap w-full overflow-x-auto">
//                             <span className="flex text-[14px] items-center gap-2">
//                                 <FaCalendar className="text-[22px]" /> {webinar.date}
//                             </span>
//                             <span className="flex text-[14px] items-center gap-2">
//                                 <FaLocationDot className="text-[22px]" /> {webinar.location}
//                             </span>
//                         </div> */}
//                     </div>
//                 </div>

//                 <div className="relative z-10 w-full ml-0 h-[450px]">
//                     {webinar.bgimageone ? (
//                         <img
//                             src={webinar.bgimageone}
//                             alt="Background One"
//                             className="w-full h-full object-cover"
//                         />
//                     ) : webinar.bgimagetwo ? (
//                         <div className="relative w-full h-full">
//                             <img
//                                 src={webinar.bgimagetwo}
//                                 alt="Background Two"
//                                 className="w-full h-full object-cover"
//                             />
//                             {webinar.bookameeting && (
//                                 <img
//                                     src={webinar.bookameeting}
//                                     alt="Book a Meeting"
//                                     className="fixed top-22 right-10 w-[130px] h-auto z-[9999]"
//                                 />
//                             )}
//                         </div>
//                     ) : (
//                         <img
//                             src={webinar.bgimagethree}
//                             alt="Background Three"
//                             className="w-full h-full"
//                         />
//                     )}
//                 </div>
//             </div>

//             <div className="font-sans text-[#2e2e2e]">
//                 <section
//                     key={webinar.id}
//                     className="relative min-h-[400px] bg-white bg-cover bg-no-repeat bg-left-top flex items-center"
//                     style={{ backgroundImage: `url(${webinar.about.image})` }}
//                 >
//                     <div className="container mx-auto px-5 lg:px-8 py-12 md:py-16">
//                         <div className="max-w-xl ml-auto text-left">
//                             <h2 className="text-white text-[32px] font-light leading-tight">
//                                 {webinar.about.title}
//                             </h2>
//                             <p className="mt-4 text-white font-light text-base leading-[1.1]">
//                                 {webinar.about.description}
//                             </p>
//                         </div>
//                     </div>
//                 </section>
//             </div>

//             <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
//                 {webinar?.speaker?.speaker && (
//                     <h2 className="text-center text-black text-3xl sm:text-4xl font-light mb-8">
//                         {webinar.speaker.speaker}
//                     </h2>
//                 )}

//                 {webinar?.speaker && (
//                     <div>
//                         <div className="flex flex-col mx-auto md:flex-row items-center justify-center gap-8">
//                             {(webinar.speaker.imgone || webinar.speaker.imgtwo) && (
//                                 <div className="flex gap-4">
//                                     {webinar.speaker.imgone && (
//                                         <a
//                                             href={webinar.speaker.linkone}
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                         >
//                                             <img
//                                                 src={webinar.speaker.imgone}
//                                                 alt="Speaker 1"
//                                                 className="w-[195px] h-[185px] ml-0 md:ml-26 rounded-full"
//                                             />
//                                         </a>
//                                     )}
//                                     {webinar.speaker.imgtwo && (
//                                         <a
//                                             href={webinar.speaker.linktwo}
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                         >
//                                             <img
//                                                 src={webinar.speaker.imgtwo}
//                                                 alt="Speaker 2"
//                                                 className="w-[185px] h-[185px] object-cover rounded-full"
//                                             />
//                                         </a>
//                                     )}
//                                 </div>
//                             )}

//                             <div className="max-w-md text-left">
//                                 {webinar.speaker.headerone && (
//                                     <h4 className="text-[#BD302B] hover:text-[#F4D35E] text-lg font-normal mb-1">
//                                         {webinar.speaker.headerone}
//                                     </h4>
//                                 )}
//                                 {webinar.speaker.headertwo && (
//                                     <p className="text-black font-light text-[14px] mb-1">
//                                         {webinar.speaker.headertwo}
//                                     </p>
//                                 )}
//                                 {webinar.speaker.headerthree && (
//                                     <p className="text-black font-light text-[14px] mb-1">
//                                         {webinar.speaker.headerthree}
//                                     </p>
//                                 )}
//                                 {webinar.speaker.headerfour && (
//                                     <p className="text-black font-light text-[14px] mb-1">
//                                         {webinar.speaker.headerfour}
//                                     </p>
//                                 )}
//                                 {webinar.speaker.headerfive && (
//                                     <p className="text-black font-light text-[14px] mb-3">
//                                         {webinar.speaker.headerfive}
//                                     </p>
//                                 )}
//                                 {webinar.speaker.button && (
//                                     <a
//                                         href={webinar.speaker.buttonLink}
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className="inline-block bg-[#BD302B] hover:bg-[#cf1e18] text-white text-base font-light py-2 px-6"
//                                     >
//                                         {webinar.speaker.button}
//                                     </a>
//                                 )}
//                             </div>
//                         </div>

//                         {webinar.speaker.headersix && (
//                             <p className="text-left mt-4 text-[#63666A] font-light">
//                                 {webinar.speaker.headersix}
//                             </p>
//                         )}
//                     </div>
//                 )}
//             </div>

//             <div className="forcastingspeacialist mt-4">
//                 <h1 className="text-black md:text-[38px] text-[19px] text-center font-light">
//                     Our Forecasting Specialists at the webinars
//                 </h1>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-[20px] mb-[30px] gap-10 max-w-[1100px] mx-auto">
//                 {webinar.forecasting?.map((person) => (
//                     <Link key={person.id} href={`/forecasting/${slugify(person.name)}`}>
//                         <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
//                             <div className="relative w-full h-[260px] group overflow-hidden">
//                                 <img
//                                     src={person.image}
//                                     alt={person.name}
//                                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                                 />
//                                 <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                     <p className="text-[14px] leading-4">{person.description}</p>
//                                     {person.click && (
//                                         <span className="mt-4 text-[14px]">{person.click}</span>
//                                     )}
//                                 </div>
//                             </div>
//                             <div className="mt-2 text-center">
//                                 <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
//                                     {person.name}
//                                 </h2>
//                                 <p className="text-black text-[14px] px-1 font-light">
//                                     {person.role}
//                                 </p>
//                             </div>
//                         </div>
//                     </Link>
//                 ))}

//                 {webinar.agendaforecasting?.map((item, index) => (
//                     <div key={index} className="col-span-full cursor-pointer flex justify-center">
//                         <Link href={item.agendaLink || "#"}>
//                             <button className="bg-[#BD302B] cursor-pointer font-light text-white px-6 py-2">
//                                 {item.agenda}
//                             </button>
//                         </Link>
//                     </div>
//                 ))}
//             </div>

//             <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
//                 {webinar.Highlightsofthewebinars?.length > 0 && (
//                     <div className="text-center">
//                         {webinar.Highlightsofthewebinars.map((highlight, i) => (
//                             <div key={i}>
//                                 {highlight.text && (
//                                     <h2 className="text-2xl sm:text-3xl font-light text-black mb-8">
//                                         {highlight.text}
//                                     </h2>
//                                 )}
//                                 <div className="flex flex-col sm:flex-row justify-center gap-6">
//                                     {highlight.imgone && (
//                                         <a
//                                             href={highlight.linkone}
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden"
//                                         >
//                                             <img
//                                                 src={highlight.imgone}
//                                                 alt="webinar highlight 1"
//                                                 className="w-full h-full object-cover transition duration-500 ease-in-out"
//                                             />
//                                             <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
//                                         </a>
//                                     )}
//                                     {highlight.imgtwo && (
//                                         <a
//                                             href={highlight.linktwo}
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden"
//                                         >
//                                             <img
//                                                 src={highlight.imgtwo}
//                                                 alt="webinar highlight 2"
//                                                 className="w-full h-full object-cover transition duration-500 ease-in-out"
//                                             />
//                                             <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
//                                         </a>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </div>

//             <div className="flex flex-col items-center bg-white py-10 px-4 sm:px-6 md:px-24">
//                 <h2 className="text-center text-[19px] md:text-[38px] font-light text-black mb-5 font-['Open_Sans']">
//                     Book a meeting with us
//                 </h2>
//                 <div className="flex justify-center w-full">
//                     <form className="w-full max-w-2xl space-y-4">
//                         <div className="flex flex-col sm:flex-row gap-4">
//                             <div className="w-full sm:w-1/2">
//                                 <input
//                                     type="text"
//                                     name="name"
//                                     id="form-field-name"
//                                     className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                     placeholder="Name*"
//                                     required
//                                 />
//                             </div>
//                             <div className="w-full sm:w-1/2">
//                                 <input
//                                     type="text"
//                                     name="company"
//                                     id="form-field-company"
//                                     className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                     placeholder="Company*"
//                                     required
//                                 />
//                             </div>
//                         </div>
//                         <div className="w-full">
//                             <input
//                                 type="email"
//                                 name="email"
//                                 id="form-field-email"
//                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                 placeholder="Email*"
//                                 required
//                             />
//                         </div>
//                         <div className="w-full">
//                             <input
//                                 type="text"
//                                 name="job_title"
//                                 id="form-field-job-title"
//                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                 placeholder="Job Title"
//                             />
//                         </div>
//                         <div className="w-full">
//                             <input
//                                 type="number"
//                                 name="contact_number"
//                                 id="form-field-contact-number"
//                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                 placeholder="Contact Number"
//                             />
//                         </div>
//                         <div className="w-full">
//                             <textarea
//                                 name="message"
//                                 id="form-field-message"
//                                 rows="4"
//                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                 placeholder="Message"
//                             ></textarea>
//                         </div>
//                         <div className="w-full">
//                             <button
//                                 type="submit"
//                                 className="w-full bg-[#63666A] text-white text-base font-semibold py-2 px-4 hover:bg-[#F4D35E] hover:text-white transition-colors duration-300"
//                             >
//                                 Submit
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Page;





"use client";
import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



// Simple slugify function
const slugify = (text) =>
    text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "")
        .replace(/--+/g, "-")
        .replace(/^-+/, "")
        .replace(/-+$/, "");

const WebinarSection = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        title: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const isValid = Object.values(formData).every(
            (field) => field.trim() !== ""
        );
        if (!isValid) {
            toast.error("Please fill all required fields.");
            return;
        }

        toast.loading("Redirecting to video...");
        setTimeout(() => {
            window.open("https://your-video-link.com", "_blank"); // 👉 यहां अपना video link डालना
            setIsOpen(false);
        }, 1000);
    };
    const webinars = [
        {
            id: 1,
            title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modelling Fundamentals",
            slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
            bgimageone: "/webinars/VIS_Q4_webinarPage_Thumbnail.png",
            titlethree:
                "Join us for an in-depth webinar where we’ll explore the dynamic landscape of vaccine forecasting. We will examine the current and future market trends, share insights into the complexities of predicting vaccine demand, and break down the essential fundamentals of developing effective vaccine forecasting models. Don’t miss out on this opportunity to deepen your understanding of vaccine forecasts.",
            about: {
                title: "KEY TAKEAWAYS:",
                points: [
                    "UNDERSTAND CURRENT AND FUTURE TRENDS IN THE VACCINE MARKET LANDSCAPE",
                    "IDENTIFY KEY DRIVERS INFLUENCING VACCINE DEMAND INCLUDING VACCINE TYPES, RECOMMENDATION SCHEDULES, AND VACCINATION UPTAKE/HESITANCY",
                    "LEARN THE MODELLING FUNDAMENTALS ESSENTIAL FOR SUCCESSFUL VACCINE DEMAND FORECASTING",
                ],
                image: "/webinars/Pharmacy.png",
            },
            forecasting: [
                { header: "Speaker" },
                {
                    id: 1,
                    image: '/casestudies/KT-Headshot.png',
                    name: 'krittika Tokas',
                    role: 'Associate Prinicple',
                    description: 'Krittika is an Associate Principal located in our Delhi, India office.  She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.',
                    click: "Click to learn more >",
                }
            ],
            webinarVideo: {
                text: "Webinar Video",
                image: "/webinars/Webinar-Cover-1536x828.png",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 2,
            title: "THE DEVIL IS IN THE DETAILS - A CHECKLIST FOR DEVELOPING SUCCESSFUL EU PHARMA AND MEDTECH FORECASTS",
            slug: "developing_successful_eu_pharma_and_medtech_forecasts",
            bgimageone: "/webinars/Pills-Map.png",
            titlethree:
                "Forecasting the value of biopharmaceutical and Med Tech assets often begins with the US market due to its size and significance. However, successfully transitioning these forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise, often leading to redefinition of forecast structures and assumptions. Drawing on examples from our extensive forecasting experience, we outline a comprehensive checklist that highlights the critical differences between the US and European markets and forecasts.",
            about: {
                title: "KEY TAKEAWAYS:",
                points: [
                    "EXPLORE KEY MARKET DIFFERENCES: UNDERSTAND HOW VARIATIONS IN MARKET LANDSCAPES, PATIENT AND PRESCRIBER ATTITUDES AND BEHAVIORS, REGULATION, AND MARKET ACCESS AND PRICING ENVIRONMENTS INFLUENCE THE STRUCTURE AND ASSUMPTIONS UNDERLYING EU FORECASTS.",
                    "IDENTIFY SUCCESS FACTORS: PINPOINT THE MOST IMPORTANT ELEMENTS THAT CONTRIBUTE TO SUCCESSFUL FORECASTING IN EUROPEAN MARKETS.",
                ],
                image: "/webinars/Pharmacy.png",
            },
            forecasting: [
                { header: "Speaker" },

                {
                    id: 1,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },
                {
                    id: 2,
                    image: "/casestudies/Rajat_DP.png",
                    name: "Rajat Parmar",
                    role: "Associate Principal",
                    description: "Rajat leads Viscadia’s European office in Lucerne, Switzerland, bringing over 8 years of expertise in forecasting, market research, and financial modelling in the life sciences industry.",
                    click: "Click to learn more >",
                },
            ],
            webinarVideo: {
                text: "Webinar Video",
                image: "/webinars/Webinar-Cover-1536x828.png",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 3,
            title: "STRATEGIES FOR DEVELOPING SUCCESSFUL GLOBAL MED TECH FORECASTS",
            slug: "strategies-for-developing-successful-global-med-tech-forecasts",
            bgimageone: "/webinars/new-webinar3.png",
            titlethree:
                "Join us as we discuss the unique challenges in global forecasting for new medical technologies.",
            // buttonview: 'View Webinar',

            about: {
                title: "KEY TAKEAWAYS:",
                points: [
                    "BUILDING A LONG RUN FORECAST – CAPTURING THE ROLE OF MARKET SHAPING INVESTMENTS ON PRODUCT ADOPTION AND PEAK MARKET SHARES.​",
                    "IDENTIFY THE KEY FACTORS FOR DEVELOPING A SUCCESSFUL MED TECH FORECAST IN GLOBAL MARKETS.​",
                ],
                image: "/webinars/new-webinar2.png",
            },
            forecasting: [
                { header: "Speaker" },

                {
                    id: 1,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },

            ],
            webinarVideo: {
                text: "Webinar Video",
                image: "/webinars/Webinar-Cover-1536x828.png",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 4,
            title: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
            slug: "forecasting-cervical-cancer-treatment-trends-and-events",
            bgimageone: "/webinars/Frame-25-4.webp",
            titlethree:
                "Cervical cancer continues to impose a significant burden on women, underscoring the importance of widespread awareness regarding prevention, screening, and treatment. Recent advancements show promise in addressing unmet needs. This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.",
            // buttonview: 'View Webinar',

            about: {
                title: "KEY TAKEAWAYS:",
                points: [
                    "Understanding treatment modalities​",
                    "Reviewing key trends and market events​",
                ],
                image: "/webinars/Frame-scaled.webp",
            },
            forecasting: [
                { header: "Speaker" },

                {
                    id: 1,
                    image: "/casestudies/SKK-LinkedIn-1-1.webp",
                    name: "Satish K. Kauta",
                    role: "Founder & CEO",
                    description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
                },
                {
                    id: 2,
                    image: '/casestudies/anindya.webp',
                    name: 'Anindya Roy',
                    role: 'Prinicple',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',

                },

            ],
            webinarVideo: {
                text: "Webinar Video",
                image: "/webinars/image-73.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 5,
            titlefour: "Begin with the End in Mind",
            slug: "begin-with-the-end-in-mind",
            bgimageone: "/webinars/Frame-47.webp",
            titletwo: "Designing Demand Research to Drive the Forecast",
            titlethree:
                "Join us for an insightful webinar as we delve into the art and science of demand research, designed to empower your forecasting endeavors. Our webinar will equip you with essential strategies to align your demand research with your forecasting objectives.",
            buttonview: 'View Webinar',
            buttonLink: "https://viscadia.com/begin-with-the-end-in-mind/#video",

            about: {
                title: "KEY POINTS DISCUSSED:",
                points: [
                    "Aligning demand research methods with forecasting objectives​",
                    "Using demand research to inform dynamic forecast modeling, multi-stakeholder integration, risk analyses and other advanced topics​",
                    "Tips for avoiding common pitfalls, supercharging demand research for forecast success​",
                ],
                image: "/webinars/Frame-13-9-1536x415.png",
            },
            forecasting: [
                { header: "Speaker" },

                {
                    id: 1,
                    image: "/casestudies/SKK-LinkedIn-1-1.webp",
                    name: "Satish K. Kauta",
                    role: "Founder & CEO",
                    description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
                },
                {
                    id: 2,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },

            ],
            webinarVideo: {

                textone: "Webinar Video",
                image: "/webinars/image-31.webp",
                imgageone: "/webinars/image-31.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 6,
            titlefour: "ESTIMATING BOLUS PATIENTS",
            slug: "estimating-bolus-patients",
            bgimageone: "/webinars/Frame-47.webp",
            titletwo: "FORECASTING IN ONCOLOGY",
            titlethree:
                "Bolus demand in the pharmaceutical industry represents a sudden and substantial increase in demand that occurs during the drug’s launch. This surge is primarily driven by physicians prescribing the therapy to a group of patients who have eagerly anticipated the drug’s availability.",
            buttonview: 'View Webinar',
            buttonLink: "https://viscadia.com/begin-with-the-end-in-mind/#video",

            about: {
                title: "KEY POINTS DISCUSSED:",
                points: [
                    "INTRODUCTION TO FORECAST METHODS​",
                    "FACTORS CONTRIBUTING TO BOLUS DEMAND​",
                    "TYPES OF BOLUS DEMAND​",
                ],
                image: "/webinars/Frame-13-9-1536x415.png",
            },
            forecasting: [
                { header: "Speaker" },

                {
                    id: 1,
                    image: "/casestudies/SKK-LinkedIn-1-1.webp",
                    name: "Satish K. Kauta",
                    role: "Founder & CEO",
                    description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
                },
                {
                    id: 2,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },

            ],
            webinarVideo: {

                textone: "Webinar Video",
                image: "/webinars/image-31.webp",
                imgageone: "/webinars/image-31.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        },
        {
            id: 7,
            titlefour: "Key patient flow constructs in BREAST CANCER",
            slug: "breastcancerwebinar",
            bgimageone: "/webinars/banner-image.png",
            titletwo: "FORECAST MODELING",
            titlethree:
                "Breast Cancer is a complex disease. There are several disease types and subtypes making every patient’s journey unique.",
            titlefive: "It is critical to design a patient flow model that is comprehensive, dynamic, and clear.",
            buttonview: 'View Webinar',
            buttonLink: "https://viscadia.netlify.app/viscadia.com/breastcancerwebinar/#webinar_in",

            about: {
                title: "KEY POINTS DISCUSSED:",
                points: [
                    "Breast Cancer treatment journey​",
                    "Key patient flow model design constructs",
                    "Identification of risk within Breast Cancer commercial assessments​",
                ],
                image: "/webinars/section2.png",
            },
            forecasting: [
                { header: "Speaker" },

                {
                    id: 1,
                    image: "/casestudies/SKK-LinkedIn-1-1.webp",
                    name: "Satish K. Kauta",
                    role: "Founder & CEO",
                    description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
                },
                {
                    id: 2,
                    image: '/webinars/Shruti-Gupta_WEB_large.jpg',
                    name: 'Shruti Gupta',
                    role: 'Director, Viscadia India',
                    description: 'Shruti leads forecasting and commercial assessment teams in our New Delhi, India office. She has more than 13 years of analytical consulting experience for the pharmaceutical and biotech industry',
                    click: 'Click to learn more >',
                },
                {
                    id: 3,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: 'Click to learn more >',
                },

            ],
            webinarVideo: {

                textone: "Webinar Video",
                image: "/webinars/image-31.webp",
                imgageone: "/webinars/image-31.webp",
                alt: "Cover image for vaccine forecasting webinar",
            },
        }
    ];
    const { slug } = useParams();
    const webinar = webinars.find((w) => w.slug === slug) || webinars[0]; // agar slug na mile to fallback

    return (
        <div>
            <div className="flex flex-col md:flex-row bg-white overflow-hidden relative">
                {/* Text Content Section */}
                <div className="flex-1 p-8 md:p-20 max-w-[640px] text-black font-light">
                    <h2 className="text-xl md:text-[40px] mb-4 leading-none">{webinar.titlefour}</h2>
                    <h2 className="text-xl md:text-[28px] mb-4">{webinar.title}</h2>
                    <p className="text-xl md:text-[28px] mb-4">{webinar.titletwo}</p>
                    <p className="text-base text-[#63666A] leading-tight">
                        {webinar.titlethree}
                    </p>
                    <p className="text-base text-[#63666A] mt-3 leading-tight">
                        {webinar.titlefive}
                    </p>
                    {/* {webinar.buttonview && (
                        <button
                            className="mt-6 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-[18px] px-[23px] py-[7px]"
                            type="button"
                        >
                            {webinar.buttonview}
                        </button>
                    )} */}
                    {webinar.buttonview && webinar.buttonLink && (
                        <a
                            href={webinar.buttonLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <button
                                className="mt-6 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-[18px] px-[23px] py-[7px]"
                                type="button"
                            >
                                {webinar.buttonview}
                            </button>
                        </a>
                    )}



                </div>

                {/* Image Section */}
                <div className="flex-1 relative">
                    <img
                        src={webinar.bgimageone}
                        alt={webinar.title}
                        className="w-full h-full "
                    />
                </div>
            </div>
            <div className="font-sans text-[#2e2e2e]">
                <section
                    key={webinar.id}
                    className="relative min-h-[400px] bg-white bg-cover bg-no-repeat bg-left-top flex items-center"
                    style={{ backgroundImage: `url(${webinar.about.image})` }}
                >
                    <div className="container mx-auto py-12 md:py-16">
                        <div className="max-w-2xl ml-auto text-left">
                            <h2 className="text-white text-[32px] font-light leading-tight">
                                {webinar.about.title}
                            </h2>
                            <ul className="mt-6 space-y-5">
                                {webinar.about.points.map((point, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center text-white font-light text-base leading-snug"
                                    >
                                        <img
                                            src="/webinars/check-removebg-preview.png"
                                            className="w-10 h-10 mr-3"
                                            alt="check"
                                        />
                                        <span className="text-[14px]">{point}</span>
                                    </li>
                                ))}
                            </ul>

                        </div>
                    </div>
                </section>
            </div>
            {/* <div className="webinarvideo mt-15 mb-15 text-center">
                <h2 className="text-black text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.text}
                </h2>
                <h2 className="text-[#133D65] pb-6 text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.textone}
                </h2>
                <img
                    src={webinar.webinarVideo.imgageone}
                    className="w-[681px] h-[481px] mx-auto"
                    alt={webinar.webinarVideo.alt}
                />
            </div> */}
            <div className="webinarvideo mt-15 mb-15 text-center">
                <h2 className="text-black text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.text}
                </h2>
                <h2 className="text-[#133D65] pb-6 text-[18px] sm:text-[34px] font-light">
                    {webinar.webinarVideo.textone}
                </h2>
            {webinar.webinarVideo.imgageone ? (
    <img
        src={webinar.webinarVideo.imgageone}
        className="w-[681px] h-[481px] mx-auto cursor-pointer"
        alt={webinar.webinarVideo.alt}
        onClick={() => setIsOpen(true)}
    />
) : webinar.webinarVideo.image ? (
    <img
        src={webinar.webinarVideo.image}
        className="w-[681px] h-[481px] mx-auto cursor-pointer"
        alt={webinar.webinarVideo.alt}
    />
) : null}


                {/* Popup Form */}
                {isOpen && (
                    <div className="h-full w-full fixed top-0 left-0 bg-[#00000080] z-50 flex justify-center items-center">
                        <div className="h-[615px] relative w-[560px] bg-white shadow-lg rounded-lg p-8 flex flex-col items-center">
                            <i
                                onClick={() => setIsOpen(false)}
                                className="ri-close-line absolute top-0 right-0 bg-black text-md text-white h-[25px] m-2 cursor-pointer w-[25px] flex justify-center items-center rounded-full"
                            ></i>


                            <form className="w-full px-6 space-y-6 mt-4" onSubmit={handleSubmit}>
                                {/* Heading */}
                                <p className="text-center text-[#BD302B] max-w-[400px] mx-auto text-[20px] md:text-[32px] font-light">
                                    To watch the video, please submit the form below:
                                </p>

                                {/* Name */}
                                <div className="gap-3">
                                    <label className="block text-left text-black font-medium mb-1">
                                        Name <span className="text-red-600">*</span>
                                    </label>
                                    <div className="flex space-x-2">
                                        <input
                                            type="text"
                                            name="firstName"
                                            placeholder=""
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="w-1/2 border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                        />
                                        <input
                                            type="text"
                                            name="lastName"
                                            placeholder=""
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className="w-1/2 border px-3 py-2 border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5]"
                                        />
                                    </div>
                                    <div className="flex justify-between space-x-2 text-sm text-gray-500 mt-1">
                                        <span>First</span>
                                        <span>Last</span>
                                    </div>
                                </div>

                                {/* Work Email */}
                                <div className="text-left">
                                    <label className="block text-black font-medium mb-1">
                                        Work Email <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder=""
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                    />
                                </div>

                                {/* Company Name */}
                                <div className="text-left">
                                    <label className="block text-black font-medium mb-1">
                                        Company Name <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        placeholder=""
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                    />
                                </div>

                                {/* Telephone */}
                                <div className="text-left">
                                    <label className="block text-black font-medium mb-1">
                                        Telephone <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="telephone"
                                        placeholder=""
                                        value={formData.telephone}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-[#0081C5] border-gray-300"
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="text-center">
                                    <button
                                        type="submit"
                                        className="bg-[#BD302B] text-white px-8 py-2 rounded hover:bg-red-700 transition duration-300"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>


                            <ToastContainer position="top-right" autoClose={2000} />
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-[20px] mb-[30px] max-w-[1100px] mx-auto">
                {/* Speaker Heading */}
                <h2 className="text-black text-[18px] text-center sm:text-[34px] font-light mb-6">
                    {webinar.forecasting[0].header}
                </h2>

                {/* Speaker Grid */}
                <div className="flex flex-wrap justify-center gap-10 mb-24 sm:mb-48">
                    {webinar.forecasting
                        ?.filter((person) => person.id) // header ko skip karne ke liye
                        .map((person) => (
                            <Link key={person.id} href={`/forecasting/${slugify(person.name)}`}>
                                <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                                    <div className="relative w-full h-[260px] group overflow-hidden">
                                        <img
                                            src={person.image}
                                            alt={person.name}
                                            className="w-full  h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-b from-[#163D66C9]/60 to-[#163D66C9]/30 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">

                                            <p className="text-[14px] leading-4">{person.description}</p>
                                            {person.click && (
                                                <span className="mt-4 text-[14px]">{person.click}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="mt-2 text-center">
                                        <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
                                            {person.name}
                                        </h2>
                                        <p className="text-black text-[14px] px-1 font-light">
                                            {person.role}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                </div>
            </div>

        </div>
    );
};

export default WebinarSection;
