// import React from "react";
// import { FaCalendar, FaLocationDot } from "react-icons/fa6";
// import Link from "next/link";
// const Page = () => {
//     const events = [
//         {
//             id: 1,
//             title: "Intellus Institute 2025",
//             slug: "intellus-institute-2025",
//             image: "/events/Intellus-WHB.png", // right side wali background image
//             logo: "/events/Intellus-Logo-768x768.png", // left side logo
//             date: "September 10-12, 2025",
//             location: "Hyatt Regency New Brunswick, New Jersey, USA",
//         },

//     ];

//     const aboutConference = [
//         {
//             title: "ABOUT CONFERENCE",
//             description: `The Intellus Institute 2025 is a premier gathering for healthcare
//     insights and analytics professionals, bringing together leaders
//     from pharma, biotech, and diagnostics to drive innovation and
//     impact. The program features keynotes, interactive workshops,
//     panel discussions, and networking, covering topics such as
//     generative AI in research, integrated insights for strategic
//     decision-making, cultural considerations in healthcare
//     communication, and real-world evidence integration.`,
//             image: "/events/BIO_About.png",
//         },
//     ];
//     const leaders = [
//         {
//             id: 1,
//             image: '/casestudies/doug.webp',
//             name: 'Doug Willson',
//             role: 'Principal',
//             description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
//             click: 'Click to learn more >',
//         },
//         {
//             id: 2,
//             image: '/events/Shivangi-Dhir-DP.png',
//             name: 'Shivangi Dhir',
//             role: 'Manager, Strategic Forecasting',
//             description: 'Shivangi Dhir works as Manager, Strategic Forecasting at our Washington D.C. office in US. She has over 7+ years of consulting experience in the pharmaceutical industry.',
//         },

//         {
//             id: 3,
//             image: '/events/himanshu.webp',
//             name: 'Himanshu Gurnani',
//             role: 'Manager, Strategic Forecasting',
//             description: 'Himanshu works as a Manager, Strategic Forecasting in our Cambridge office. He has more than 8 years of consulting experience in the pharmaceutical industry.',
//             click: 'Click to learn more >',
//         },



//     ];

//     const Speaker = [
//         {
//             imgone:
//                 "https://viscadia.com/wp-content/uploads/2025/08/Shivangi-Dhir-720x720-1-384x384.png",
//             imgtwo:
//                 "https://viscadia.com/wp-content/uploads/2024/02/Mask-group-5-384x384.webp",
//             headerone: "Shivangi Dhir & Doug Willson",
//             headertwo: "Manager & Principal, Viscadia",
//             headerthree:
//                 "Topic: A New Approach for Modeling Timing and Order of Entry Effects",
//             headerfour: "Date: September 11, 2025",
//             headerfive: "Time: 01:15 PM (EST)",
//             button: "Agenda",
//             headersix:
//                 "Survey-based demand studies rarely provide good estimates of timing and order-of-entry effects. In this presentation we share new tools for modeling timing and order-of-entry effects that combine models based on secondary data with new metrics from survey-based demand research.",
//             linkone: "https://viscadia.techaround.com/leadership/shivangi-dhir/",
//             linktwo: "https://viscadia.techaround.com/leadership/doug-willson/",
//             buttonLink: "https://www.intellus.org/Events-Webinars/Institute-2025",
//         },
//     ];
//     const slugify = (text) =>
//         text
//             .toLowerCase()
//             .replace(/[^a-z0-9]+/g, '-')
//             .replace(/(^-|-$)+/g, '')


//     return (
//         <div>
//             {events.map((event) => (
//                 <div
//                     key={event.id}
//                     className="relative w-full flex flex-col-reverse lg:flex-row"
//                 >
//                     {/* Left Section with Background Image */}
//                     <div className="relative z-20 w-full md:w-[69%] h-[450px]">
//                         {/* Content absolute position pe */}
//                         <div className="absolute top-10 left-10 flex flex-col items-start text-left sm:ml-16">
//                             {/* Logo */}
//                             <img
//                                 src={event.logo}
//                                 alt="event logo"
//                                 className="w-60 h-60 mb-4"
//                             />

//                             {/* Title */}
//                             <h1 className="text-[#133D66] text-[28px] font-light">
//                                 {event.title}
//                             </h1>

//                             {/* Date & Location ek hi line me */}
//                             <div className="sm:flex items-center gap-6 mt-3 text-[#133D66] text-[14px] font-light whitespace-nowrap w-full overflow-x-auto">
//                                 <span className="flex text-[14px] items-center gap-2">
//                                     <FaCalendar className="text-[22px]" /> {event.date}
//                                 </span>
//                                 <span className="flex text-[14px] items-center gap-2">
//                                     <FaLocationDot className="text-[22px]" /> {event.location}
//                                 </span>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Right Section with Background Image */}
//                     <div
//                         className="relative z-10 w-full ml-0 xl:-ml-40 h-[450px] bg-cover "
//                         style={{
//                             backgroundImage: `url(${event.image})`,
//                         }}
//                     ></div>
//                 </div>
//             ))}

//             <div className="font-sans text-[#2e2e2e]">
//                 {aboutConference.map((item, index) => (
//                     <section
//                         key={index}
//                         className="relative min-h-[400px] bg-white bg-[url('/events/BIO_About.png')] bg-cover bg-no-repeat bg-left-top flex items-center"
//                     >
//                         <div className="container mx-auto px-5 lg:px-8 py-12 md:py-16">
//                             <div className="max-w-xl ml-auto text-left">
//                                 <h2 className="text-white text-[32px] font-light leading-tight">
//                                     {item.title}
//                                 </h2>
//                                 <p className="mt-4 text-white font-light text-base leading-[1.1]">
//                                     {item.description}
//                                 </p>
//                             </div>
//                         </div>
//                     </section>
//                 ))}
//             </div>
//             <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
//                 {/* Heading */}
//                 <h2 className="text-center text-black text-3xl sm:text-4xl font-light mb-8">
//                     Speaker
//                 </h2>

//                 {Speaker.map((item, index) => (
//                     <div key={index}>
//                         {/* Main Container */}
//                         <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
//                             {/* Left Side Images */}
//                             <div className="flex gap-4">
//                                 <a
//                                     href={item.linkone}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                 >
//                                     <img
//                                         src={item.imgone}
//                                         alt="Speaker 1"
//                                         className="w-[185px] h-[185px] object-cover rounded-full"
//                                     />
//                                 </a>
//                                 <a
//                                     href={item.linktwo}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                 >
//                                     <img
//                                         src={item.imgtwo}
//                                         alt="Speaker 2"
//                                         className="w-[185px] h-[185px] object-cover rounded-full"
//                                     />
//                                 </a>
//                             </div>

//                             {/* Right Side Details */}
//                             <div className="max-w-md text-left">
//                                 <h4 className="text-[#BD302B] hover:text-[#F4D35E] text-lg font-normal mb-1">
//                                     {item.headerone}
//                                 </h4>
//                                 <p className="text-black font-light text-[14px] mb-1">
//                                     {item.headertwo}
//                                 </p>
//                                 <p className="text-black font-light text-[14px] mb-1">
//                                     {item.headerthree}
//                                 </p>
//                                 <p className="text-black font-light text-[14px] mb-1">
//                                     {item.headerfour}
//                                 </p>
//                                 <p className="text-black font-light text-[14px] mb-3">
//                                     {item.headerfive}
//                                 </p>
//                                 <a
//                                     href={item.buttonLink}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="inline-block bg-[#BD302B] hover:bg-[#cf1e18] text-white text-base font-light py-2 px-6"
//                                 >
//                                     {item.button}
//                                 </a>
//                             </div>
//                         </div>

//                         {/* Description */}
//                         <p className="text-left mt-4 text-[#63666A] font-light">
//                             {item.headersix}
//                         </p>
//                     </div>
//                 ))}
//             </div>
//             <div className="forcastingspeacialist mt-4">
//                 <h1 className="text-black md:text-[38px] text-[19px] text-center font-light">Our Forecasting Specialists at the Event</h1>
//             </div>
//             <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 mt-[20px] mb-[30px] gap-8 max-w-[1000px] mx-auto">
//                 {leaders.map((person) => {
//                     const slug = `leadership-${slugify(person.name)}`
//                     return (
//                         <Link key={person.id} href={`/leadership/${slug}`}>
//                             <div className="flex pb-3 xl:px-0 px-2 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
//                                 <div className="relative w-[310px] h-[240px] group overflow-hidden shadow-lg">
//                                     <img
//                                         src={person.image}
//                                         alt={person.name}
//                                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                                     />
//                                     <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
//                                         <p className="text-[14px] leading-4">{person.description}</p>
//                                         <span className="mt-4 text-[14px]">{person.click} </span>
//                                     </div>
//                                 </div>
//                                 <div className="mt-2 text-center">
//                                     <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">
//                                         {person.name}
//                                     </h2>
//                                     <p className="text-black text-[14px] px-1 font-light">
//                                         {person.role}
//                                     </p>
//                                 </div>
//                             </div>
//                         </Link>
//                     )
//                 })}
//             </div>

//             <div className="flex flex-col items-center bg-white py-10 px-4 sm:px-6 md:px-24">
//                 {/* Heading */}
//                 <h2 className="text-center text-[19px] md:text-[38px] font-light text-black mb-5 font-['Open_Sans']">
//                     Book a meeting with us
//                 </h2>

//                 {/* Form Container */}
//                 <div className="flex justify-center w-full">
//                     <form className="w-full max-w-2xl space-y-4">
//                         {/* Form Fields */}
//                         <div className="flex flex-col sm:flex-row gap-4">
//                             {/* Name Field */}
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
//                             {/* Company Field */}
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

//                         {/* Email Field */}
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

//                         {/* Job Title Field */}
//                         <div className="w-full">
//                             <input
//                                 type="text"
//                                 name="job_title"
//                                 id="form-field-job-title"
//                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                 placeholder="Job Title"
//                             />
//                         </div>

//                         {/* Contact Number Field */}
//                         <div className="w-full">
//                             <input
//                                 type="number"
//                                 name="contact_number"
//                                 id="form-field-contact-number"
//                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                 placeholder="Contact Number"
//                             />
//                         </div>

//                         {/* Message Field */}
//                         <div className="w-full">
//                             <textarea
//                                 name="message"
//                                 id="form-field-message"
//                                 rows="4"
//                                 className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
//                                 placeholder="Message"
//                             ></textarea>
//                         </div>

//                         {/* Submit Button */}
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
//         </div >
//     );
// };

// export default Page;














import React from "react";
import { FaCalendar, FaLocationDot } from "react-icons/fa6";
import Link from "next/link";
import { notFound } from "next/navigation";
const Page = ({ params }) => {

    const events = [
        {
            id: 1,
            title: "Intellus Institute 2025",
            slug: "intellus-institute-2025",
            bgimageone: "/events/Intellus-WHB.png", // right side background image
            logo: "/events/Intellus-Logo-768x768.png", // left side logo
            date: "September 10-12, 2025",
            location: "Hyatt Regency New Brunswick, New Jersey, USA",
            about: {
                title: "ABOUT CONFERENCE",
                description: `The Intellus Institute 2025 is a premier gathering for healthcare
insights and analytics professionals, bringing together leaders
from pharma, biotech, and diagnostics to drive innovation and
impact. The program features keynotes, interactive workshops,
panel discussions, and networking, covering topics such as
generative AI in research, integrated insights for strategic
decision-making, cultural considerations in healthcare
communication, and real-world evidence integration.`,
                image: "/events/BIO_About.png",
            },
            speaker: {
                speaker: "Speaker",
                imgone:
                    "https://viscadia.com/wp-content/uploads/2025/08/Shivangi-Dhir-720x720-1-384x384.png",
                imgtwo:
                    "https://viscadia.com/wp-content/uploads/2024/02/Mask-group-5-384x384.webp",
                headerone: "Shivangi Dhir & Doug Willson",
                headertwo: "Manager & Principal, Viscadia",
                headerthree:
                    "Topic: A New Approach for Modeling Timing and Order of Entry Effects",
                headerfour: "Date: September 11, 2025",
                headerfive: "Time: 01:15 PM (EST)",
                button: "Agenda",
                headersix:
                    "Survey-based demand studies rarely provide good estimates of timing and order-of-entry effects. In this presentation we share new tools for modeling timing and order-of-entry effects that combine models based on secondary data with new metrics from survey-based demand research.",
                linkone: "/forecasting/shivangi-dhir", // dynamic slug link
                linktwo: "/forecasting/doug-willson",
                buttonLink: "https://www.intellus.org/Events-Webinars/Institute-2025",
            },

            // 👇 Forecasting profiles nested inside event
            forecasting: [
                {
                    id: 1,
                    image: "/casestudies/doug.webp",
                    name: "Doug Willson",
                    role: "Principal",
                    description:
                        "Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
                    click: "Click to learn more >",
                },
                {
                    id: 2,
                    image: "/events/Shivangi-Dhir-DP.png",
                    name: "Shivangi Dhir",
                    role: "Manager, Strategic Forecasting",
                    description:
                        "Shivangi Dhir works as Manager, Strategic Forecasting at our Washington D.C. office in US. She has over 7+ years of consulting experience in the pharmaceutical industry.",
                    click: "Click to learn more >",
                },
                {
                    id: 3,
                    image: "/events/himanshu.webp",
                    name: "Himanshu Gurnani",
                    role: "Manager, Strategic Forecasting",
                    description:
                        "Himanshu works as a Manager, Strategic Forecasting in our Cambridge office. He has more than 8 years of consulting experience in the pharmaceutical industry.",
                    click: "Click to learn more >",
                },
            ],
        },

        {
            id: 2,
            title: "Fierce Pharma Week",
            slug: "fpw-2025",
            bgimagetwo: "/events/WHB_FPW2025.png", // right side background image
            //  image: "/events/Intellus-WHB.png",
            logosize: "/events/Color-Loged_FPW-1536x664.png", // left side logo
            bookameeting: "/events/Badge_FPW2025.png",
            date: "September 8-11, 2025",
            location: "Pennsylvania Convention Center, Philadelphia, PA",
            about: {
                title: "About Conference",
                description: `Fierce Pharma Week is where the most influential minds in life sciences come together to shape the future of pharma. Held at the Pennsylvania Convention Center in Philadelphia, the event unites experts in marketing, commercialization, medical affairs, and communications to exchange insights, explore emerging trends, and build connections that advance the industry. Through thought-provoking sessions, collaborative discussions, and networking opportunities, Fierce Pharma Week offers a powerful platform for driving innovation and improving patient outcomes.
`,
                image: "/events/BIO_About.png",
            },
            speaker: {
                speaker: "Speaker",
                imgone:
                    "/events/AR_DP.png",
                headerone: "Anindya Roy",
                headertwo: "Principal, Viscadia",
                headerthree:
                    "Topic: Navigating the Niche – Forecasting in Ultra-Rare Diseases and Cell & Gene Therapies",
                headerfour: "Date: 9 September, 2025",
                headerfive: "Time: 11:45 AM (EST)",
                button: "Agenda",
                headersix:
                    "Survey-based demand studies rarely provide good estimates of timing and order-of-entry effects. In this presentation we share new tools for modeling timing and order-of-entry effects that combine models based on secondary data with new metrics from survey-based demand research.",
                linkone: "/forecasting/shivangi-dhir", // dynamic slug link
                linktwo: "/forecasting/doug-willson",
                buttonLink: "https://www.fiercepharmaweek.com/fiercepharmaweekcom/full-agenda-fierce-pharma-week",
            },


            forecasting: [
                {
                    id: 1,
                    image: '/casestudies/SKK-LinkedIn-1-1.webp',
                    name: 'Satish K. Kauta',
                    role: 'Founder & CEO',
                    description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
                },
                {
                    id: 2,
                    image: '/casestudies/anindya.webp',
                    name: 'Anindya Roy',
                    role: 'Prinicple',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',
                },
                {
                    id: 3,
                    image: '/casestudies/Jim-Martin-with-Viscadia-Background.png',
                    name: 'Jim Martin',
                    role: 'Head Of Client Development',
                    description: 'His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.'
                },
            ],
        },
        {
            id: 3,
            title: "BIO International Convention 2025",
            slug: "bio-international-convention-2025",
            bgimagethree: "/events/BIO_WHB-1.png", // right side background image
            //  image: "/events/Intellus-WHB.png",
            logosizethree: "/events/BIO-Logo-1-681x152.png", // left side logo

            date: "June 16-19, 2025",
            location: "Boston Convention & Exhibition Center",
            about: {
                title: "About BIO",
                description: `The BIO International Convention is the largest and most comprehensive event for biotechnology, representing the full ecosystem of biotech with over 20,000 industry leaders from across the globe. BIO is where you’ll make valuable connections and build relationships. Don't miss out on this important event, and be sure to connect with us at the conference.
`,
                image: "/events/BIO_About.png",
            },


            // 👇 Forecasting profiles nested inside event
            forecasting: [

                {
                    id: 1,
                    image: '/casestudies/SKK-LinkedIn-1-1.webp',
                    name: 'Satish K. Kauta',
                    role: 'Founder & CEO',
                    description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
                },
                {
                    id: 2,
                    image: '/casestudies/Ramu-Ramalingam-1.png',
                    name: 'Ramu Ramalingam',
                    role: 'Principal',
                    description: 'His career spans over 20 years as a life sciences business development leader with experience in pharma R&D, clinical research and commercial operations. He is passionate about establishing and maintaining strong relationships with clients and delivering solutions that help them make critical strategic decisions.  ',
                },
                {
                    id: 3,
                    image: '/casestudies/Jim-Martin-with-Viscadia-Background.png',
                    name: 'Jim Martin',
                    role: 'Head Of Client Development',
                    description: 'His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.'
                },
                {
                    id: 4,
                    image: '/casestudies/Vipul_DP.png',
                    name: 'Vipul Vaid',
                    role: 'Associate Prinicple',
                    description: 'Vipul is an Associate Principal at Viscadia’s Cambridge, MA office, with over a decade of consulting experience in the pharmaceutical and biotech industry, including seven years dedicated exclusively to forecasting. He has developed deep expertise in forecasting for oncology, rare diseases, and medical devices. Vipul has also played a pivotal role in advancing team and culture initiatives at Viscadia.',

                }
            ],

            agendaforecasting: [
                {
                    agenda: 'Agenda',
                }
            ]

        },

        {
            id: 4,
            title: "PMSA USA 2025",
            slug: "pmsa-usa-2025",
            bgimagethree: "/events/PMSA-USA-2025.png", // right side background image
            //  image: "/events/Intellus-WHB.png",
            logosizethree: "/events/PMSA-LOGO--681x229.png", // left side logo

            date: "May 18-21, 2025",
            location: "Hollywood, Florida",
            about: {
                title: "ABOUT PMSA",
                description: `The PMSA Annual Conference is a leading event for analytics professionals in the pharmaceutical and biotech industries. Since its inception, it has provided a platform for sharing innovative analytical methods, exploring emerging data sources, and discussing best practices that drive data-driven decision-making. Each year, the agenda focuses on critical topics such as predictive analytics, patient and payer insights, and sales force optimization. Attendees also gain valuable skills through sessions on mentoring, storytelling, and analytics talent development. As a cornerstone of PMSA’s mission, the conference fosters collaboration and innovation, advancing the role of analytics in improving healthcare outcomes.
`,
                image: "/events/BIO_About.png",
            },



            forecasting: [

                {
                    id: 1,
                    image: '/casestudies/SKK-LinkedIn-1-1.webp',
                    name: 'Satish K. Kauta',
                    role: 'Founder & CEO',
                    description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
                },
                {
                    id: 2,
                    image: '/casestudies/Ramu-Ramalingam-1.png',
                    name: 'Ramu Ramalingam',
                    role: 'Principal',
                    description: 'His career spans over 20 years as a life sciences business development leader with experience in pharma R&D, clinical research and commercial operations. He is passionate about establishing and maintaining strong relationships with clients and delivering solutions that help them make critical strategic decisions.  ',
                },

                {
                    id: 3,
                    image: '/casestudies/anindya.webp',
                    name: 'Anindya Roy',
                    role: 'Prinicple',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',


                },
                {
                    id: 4,
                    image: '/casestudies/Jim-Martin-with-Viscadia-Background.png',
                    name: 'Jim Martin',
                    role: 'Head Of Client Development',
                    description: 'His career spans over 20 years of experience driving growth for strategic consulting firms operating in the biopharma and MedTech industries.'
                },
            ],

            agendaforecasting: [
                {
                    agenda: 'Agenda',
                }
            ]

        },
        {
            id: 5,
            title: "PMRC EC 2025",
            slug: "pmrc-eu-2025",
            bgimagethree: "/events/PMRC-EUROPE-2025.png", // right side background image
            //  image: "/events/Intellus-WHB.png",
            logosizethree: "/events/PMRC-EU-Logo-1536x391.png", // left side logo

            date: "April 23-24, 2025",
            location: "Munich, Germany",
            about: {
                title: "ABOUT PMRC",
                description: `Explore the Pharma Market Research Conference with practical sessions led by seasoned professionals. In MasterClasses, presentations, panels, and roundtables, gain insights into pharmaceutical trends and market dynamics. Join discussions, collaborate in roundtables, and experience a conference that goes beyond the ordinary. This event is your gateway to shaping the future of pharmaceutical market research, offering straightforward insights. Join us for an industry immersion that's genuine and enlightening. Your path to understanding begins here.
`,
                image: "/events/BIO_About.png",
            },

            speaker: {
                speaker: "Speaker",
                imgone:
                    "/events/Rajat_DP-553x553-1.png",
                imgtwo:
                    "/casestudies/doug.webp",
                headerone: "Rajat Parmar & Doug Willson",
                headertwo: "Principal, Viscadia",
                headerthree:
                    "Topic: New Tools for Modeling Timing and Order of Entry Effects",
                headerfour: "Date: April 23, 2025",
                headerfive: "Time: 4:20 PM (CET)",
                button: "Agenda",
                headersix:
                    "Survey-based demand studies for pipeline products rarely provide good estimates of timing and order-of-entry effects as they arise mostly as a consequence of real-world prescribing experience. Forecasters often rely on secondary data analogs to model the effects of timing and order-of- entry, but these estimates often fail to capture the unique characteristics and market situation for pipeline products. This presentation shares new tools for modeling timing and order-of-entry that combine methods based on secondary data with new metrics from survey-based demand research. Accuracy of the methodology is demonstrated with several case studies.",
                linkone: "/forecasting/shivangi-dhir", // dynamic slug link
                linktwo: "/forecasting/doug-willson",
                buttonLink: "https://www.intellus.org/Events-Webinars/Institute-2025",
            },

            forecasting: [

                {
                    id: 1,
                    image: '/casestudies/SKK-LinkedIn-1-1.webp',
                    name: 'Satish K. Kauta',
                    role: 'Founder & CEO',
                    description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
                    click: "Click to learn more >",
                },
                {
                    id: 2,
                    image: '/casestudies/Rajat_DP.png',
                    name: 'Rajat Parmar',
                    role: 'Associate Prinicple',
                    description: 'Rajat leads Viscadia’s European office in Lucerne, Switzerland, bringing over 8 years of expertise in forecasting, market research, and financial modelling in the life sciences industry.',
                    click: "Click to learn more >",
                },

                {
                    id: 3,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: "Click to learn more >",
                },
                {
                    id: 4,
                    image: "/events/Shivangi-Dhir-DP.png",
                    name: "Shivangi Dhir",
                    role: "Manager, Strategic Forecasting",
                    description:
                        "Shivangi Dhir works as Manager, Strategic Forecasting at our Washington D.C. office in US. She has over 7+ years of consulting experience in the pharmaceutical industry.",
                    click: "Click to learn more >",
                },
            ],



        },

        {
            id: 6,
            title: "Intellus Summit 2025",
            slug: "intellus-summit-2025",
            bgimagethree: "/events/Intellus-Summit-2025.png", // right side background image
            //  image: "/events/Intellus-WHB.png",
            logosizefour: "/events/IntellusWorldwide-3-pillars-681x345-1.png", // left side logo

            date: "March 11-13, 2025",
            location: "Charlotte, NC",
            about: {
                title: "ABOUT INTELLUS",
                description: `Intellus Worldwide is the premier not-for-profit organization dedicated to advancing the field of healthcare insights and analytics. For over 60 years, it has been a trusted partner to pharmaceutical, biotech, and medical device and diagnostic companies, delivering unparalleled value through advocacy, professional development, and a robust network of industry leaders.
`,
                image: "/events/BIO_About.png",
            },

            speaker: {
                speaker: "Speaker",

                imgone:
                    "/events/Mask-group-5.webp",
                headerone: "Doug Willson",
                headertwo: "Principal, Viscadia",
                headerthree:
                    "Topic: A Behavioral Economics Perspective on Forecasting and Demand Research.",
                headerfour: "Date: March 11, 2025",
                headerfive: "Time: 4:40 PM (EST)",
                button: "Agenda",
                headersix:
                    "The presentation, Behavioral Economics Perspective on Forecasting and Demand Research, examines the impact of cognitive biases on demand research and forecasting accuracy. It highlights how these biases influence assumptions and explores strategies to identify and correct common mistakes, leading to more reliable forecasting outcomes.",
                linkone: "/forecasting/shivangi-dhir", // dynamic slug link
                linktwo: "/forecasting/doug-willson",
                buttonLink: "https://www.intellus.org/Events-Webinars/Institute-2025",
            },

            forecasting: [

                {
                    id: 1,
                    image: '/casestudies/SKK-LinkedIn-1-1.webp',
                    name: 'Satish K. Kauta',
                    role: 'Founder & CEO',
                    description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
                    click: "Click to learn more >",
                },
                {
                    id: 2,
                    image: '/casestudies/anindya.webp',
                    name: 'Anindya Roy',
                    role: 'Prinicple',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',
                    click: "Click to learn more >",
                },

                {
                    id: 3,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: "Click to learn more >",
                },

            ],

            HighlightsoftheEvent: [
                {
                    text: "Highlights of the Event",
                    imgone: "/events/Intellus3-Medium.png",
                    imgtwo: "/events/Intellus2-Medium.png",
                    linkone: "/events/intellus-3",   // 👈 yaha image1 ka link
                    linktwo: "/events/intellus-2",   // 👈 yaha image2 ka link
                },
            ],


        },

        {
            id: 7,
            title: "We are Presenting & Exhibiting at PMRC",
            titletwo: "New Tools for Modeling Timing and Order of Entry Effects",
            slug: "pmrc-usa-2025",
            bgimagethree: "/events/PMRC-USA-2025-768x393.png", // right side background image
            //  image: "/events/Intellus-WHB.png",
            logosizefour: "/events/Pharma-Market-Research-Conference-logo-USA1.webp", // left side logo

            date: "February 5-6, 2025",
            location: "Newark, New Jersey",
            about: {
                title: "ABOUT PMRC",
                description: `Explore the Pharma Market Research Conference with practical sessions led by seasoned professionals. In MasterClasses, presentations, panels, and roundtables, gain insights into pharmaceutical trends and market dynamics. Join discussions, collaborate in roundtables, and experience a conference that goes beyond the ordinary. This event is your gateway to shaping the future of pharmaceutical market research, offering straightforward insights. Join us for an industry immersion that's genuine and enlightening. Your path to understanding begins here.
`,
                image: "/events/BIO_About.png",
            },

            speaker: {
                speaker: "Speaker",

                imgone:
                    "/events/Mask-group-5.webp",
                headerone: "Doug Willson",
                headertwo: "Principal, Viscadia",
                headerthree:
                    "Topic: New Tools for Modeling Timing and Order of Entry Effects",
                headerfour: "Date: Feb 5, 2025",
                headerfive: "Time: 3:40 PM-4:10 PM (EST",
                button: "Agenda",
                headersix:
                    "Survey-based demand studies for pipeline products rarely provide good estimates of timing and order-of-entry effects as they arise mostly as a consequence of real-world prescribing experience. Forecasters often rely on secondary data analogs to model the effects of timing and order-of- entry but these estimates often fail to capture the unique characteristics and market situations for pipeline products. This presentation shares new tools for modeling timing and order-of-entry that combine models based on secondary data with new metrics from survey-based demand research. Accuracy of the methodology is demonstrated with several case studies.",
                linkone: "/forecasting/shivangi-dhir", // dynamic slug link
                linktwo: "/forecasting/doug-willson",
                buttonLink: "https://www.intellus.org/Events-Webinars/Institute-2025",
            },

            forecasting: [

                {
                    id: 1,
                    image: '/casestudies/SKK-LinkedIn-1-1.webp',
                    name: 'Satish K. Kauta',
                    role: 'Founder & CEO',
                    description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
                    click: "Click to learn more >",
                },
                {
                    id: 2,
                    image: '/casestudies/doug.webp',
                    name: 'Doug Willson',
                    role: 'Principal',
                    description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
                    click: "Click to learn more >",
                },
                {

                    id: 3,
                    image: '/casestudies/anindya.webp',
                    name: 'Anindya Roy',
                    role: 'Prinicple',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',
                    click: "Click to learn more >",
                },
            ],



        },
        {
            id: 8,
            title: "New Product Planning Summit",
            slug: "new-product-planning-summit",
            bgimagethree: "/events/NPP-2024.png",
            logosizefive: "/events/Frame-46.webp", // left side logo

            date: "September 30 - October 1, 2024",
            location: "Boston, MA",
            about: {
                title: "ABOUT NPP",
                description: `New Product Planning Summit is dedicated to shaping how new product planning and related functions make informed, value-based, data-driven decisions about products in the pipeline. Life science industry professionals gather here annually to learn how and when to leverage various resources and ask the right questions to ensure commercial success.`,
                image: "/events/BIO_About.png",
            },

            speaker: {
                speaker: "Presenting Speaker",

                imgone:
                    "/events/anindyasight.webp",
                headerone: "Anindya Roy",
                headertwo: "Principal, Viscadia",
                headerthree:
                    "Topic: Translating Research to Revenue: Forecasting for Clinical Development Planning and Go-to-Market Strategy.",
                headerfour: "Date: 9/30 at 12:15 pm",
                // headerfive: "Time: 3:40 PM-4:10 PM (EST",
                button: "Learn More",
                linkone: "/forecasting/shivangi-dhir", // dynamic slug link
                linktwo: "/forecasting/doug-willson",
                buttonLink: "https://www.intellus.org/Events-Webinars/Institute-2025",
            },

            forecasting: [

                {
                    id: 1,
                    image: '/casestudies/SKK-LinkedIn-1-1.webp',
                    name: 'Satish K. Kauta',
                    role: 'Founder & CEO',
                    description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
                    click: "Click to learn more >",
                },
                {

                    id: 3,
                    image: '/casestudies/anindya.webp',
                    name: 'Anindya Roy',
                    role: 'Prinicple',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',
                    click: "Click to learn more >",
                },
                {

                    id: 3,
                    image: '/casestudies/Vipul_DP.png',
                    name: 'Vipul Vaid',
                    role: 'Associate Prinicple',
                    description: 'Vipul is an Associate Principal at Viscadia’s Cambridge, MA office, with over a decade of consulting experience in the pharmaceutical and biotech industry, including seven years dedicated exclusively to forecasting. He has developed deep expertise in forecasting for oncology, rare diseases, and medical devices. Vipul has also played a pivotal role in advancing team and culture initiatives at Viscadia.',
                    click: "Click to learn more >",
                },

                {

                    id: 4,
                    image: '/events/pulkit.webp',
                    name: 'Pulkit Goel',
                    role: 'Manager, Stragetic Forecasting',
                    description: 'Pulkit works as a Manager, Strategic Forecasting in our Cambridge office. He has more than 10 years of consulting experience in the pharmaceutical industry.',
                    click: "Click to learn more >",
                },

                {

                    id: 5,
                    image: '/events/Sai-Kadambari-1080x1080-1.png',
                    name: 'Sai Kadambari',
                    role: 'Associate Consultant',
                    description: '',

                },


            ],



        },
    ];

    const { slug } = params;

    // sirf ek event find karo slug se
    const event = events.find((e) => e.slug === slug);

    if (!event) {
        return notFound();
    }

    const slugify = (text) =>
        text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    return (
        <div>

            <div key={event.id} className="relative w-full flex flex-col-reverse lg:flex-row">

                {/* Left Section with Background Image */}
                <div className="relative z-20 w-full md:w-[69%] h-[450px]">
                    {/* Content absolute position pe */}
                    <div className="absolute top-10 left-10 flex flex-col items-start text-left sm:ml-16">

                        {event.logosize ? (
                            <img
                                src={event.logosize}
                                alt="event logo"
                                className="mb-4 mt-[40px] xl:w-[405px] xl:h-[210px] w-[360px] h-[160px]"
                            />
                        ) : event.logo ? (
                            <img
                                src={event.logo}
                                alt="event logo"
                                className="w-60 h-60 mb-4"
                            />
                        ) : event.logosizethree ? (
                            <img
                                src={event.logosizethree}
                                alt="event logo"
                                className="mb-4 mt-[70px] w-[360px] h-[106px]"
                            />
                        ) : event.logosizefour ? (
                            <img
                                src={event.logosizefour}
                                alt="event logo"
                                className="mb-4 mt-7 "
                            />
                        )
                            : event.logosizefive ? (
                                <img
                                    src={event.logosizefive}
                                    alt="event logo"
                                    className="mb-4 w-full h-56 mt-7 "
                                />
                            ) : null}

                        {/* Title */}
                        <h1 className="text-[#133D66] text-[25px] font-light">
                            {event.title}
                        </h1>
                        <h2 className="text-[#133D66] text-[28px]  font-light leading-none">

                            {event.titletwo}
                        </h2>


                        {/* Date & Location ek hi line me */}
                        <div className="sm:flex items-center gap-6 mt-3 text-[#133D66] text-[14px] font-light whitespace-nowrap w-full overflow-x-auto">
                            <span className="flex text-[14px] items-center gap-2">
                                <FaCalendar className="text-[22px]" /> {event.date}
                            </span>
                            <span className="flex text-[14px] items-center gap-2">
                                <FaLocationDot className="text-[22px]" /> {event.location}
                            </span>
                        </div>
                    </div>
                </div>


                <div className="relative z-10 w-full ml-0 h-[450px]">
                    {event.bgimageone ? (
                        // First background
                        <img
                            src={event.bgimageone}
                            alt="Background One"
                            className="w-full h-full object-cover"
                        />
                    ) : event.bgimagetwo ? (
                        // Second background with overlay badge
                        <div className="relative w-full h-full">
                            <img
                                src={event.bgimagetwo}
                                alt="Background Two"
                                className="w-full h-full object-cover"
                            />
                            {event.bookameeting && (
                                <img
                                    src={event.bookameeting}
                                    alt="Book a Meeting"
                                    className="fixed top-22 right-10 w-[130px] h-auto z-[9999] "
                                />
                            )}

                        </div>
                    ) : (
                        // Third background
                        <img
                            src={event.bgimagethree}
                            alt="Background Three"
                            className="w-full h-full "
                        />
                    )}
                </div>


            </div>

            <div className="font-sans text-[#2e2e2e]">

                <section
                    key={event.id}
                    className="relative min-h-[400px] bg-white bg-cover bg-no-repeat bg-left-top flex items-center"
                    style={{ backgroundImage: `url(${event.about.image})` }}
                >
                    <div className="container mx-auto px-5 lg:px-8 py-12 md:py-16">
                        <div className="max-w-xl ml-auto text-left">
                            <h2 className="text-white text-[32px] font-light leading-tight">
                                {event.about.title}
                            </h2>
                            <p className="mt-4 text-white font-light text-base leading-[1.1]">
                                {event.about.description}
                            </p>
                        </div>
                    </div>
                </section>

            </div>

            <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
                {/* Heading */}
                {/* <h2 className="text-center text-black text-3xl sm:text-4xl font-light mb-8">
                    Speaker
                </h2> */}
                {event?.speaker?.speaker && (
                    <h2 className="text-center text-black text-3xl sm:text-4xl font-light mb-8">
                        {event.speaker.speaker}
                    </h2>
                )}


                {event?.speaker && (
                    <div>
                        {/* Main Container */}
                        <div className="flex flex-col mx-auto md:flex-row items-center justify-center gap-8">
                            {/* Left Side Images */}
                            {(event.speaker.imgone || event.speaker.imgtwo) && (
                                <div className="flex gap-4">
                                    {event.speaker.imgone && (
                                        <a
                                            href={event.speaker.linkone}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <img
                                                src={event.speaker.imgone}
                                                alt="Speaker 1"
                                                className="w-[195px] h-[185px] ml-0 md:ml-26   rounded-full"
                                            />
                                        </a>
                                    )}

                                    {event.speaker.imgtwo && (
                                        <a
                                            href={event.speaker.linktwo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <img
                                                src={event.speaker.imgtwo}
                                                alt="Speaker 2"
                                                className="w-[185px] h-[185px] object-cover rounded-full"
                                            />
                                        </a>
                                    )}
                                </div>
                            )}

                            {/* Right Side Details */}
                            <div className="max-w-md text-left">
                                {event.speaker.headerone && (
                                    <h4 className="text-[#BD302B] hover:text-[#F4D35E] text-lg font-normal mb-1">
                                        {event.speaker.headerone}
                                    </h4>
                                )}
                                {event.speaker.headertwo && (
                                    <p className="text-black font-light text-[14px] mb-1">
                                        {event.speaker.headertwo}
                                    </p>
                                )}
                                {event.speaker.headerthree && (
                                    <p className="text-black font-light text-[14px] mb-1">
                                        {event.speaker.headerthree}
                                    </p>
                                )}
                                {event.speaker.headerfour && (
                                    <p className="text-black font-light text-[14px] mb-1">
                                        {event.speaker.headerfour}
                                    </p>
                                )}
                                {event.speaker.headerfive && (
                                    <p className="text-black font-light text-[14px] mb-3">
                                        {event.speaker.headerfive}
                                    </p>
                                )}
                                {event.speaker.button && (
                                    <a
                                        href={event.speaker.buttonLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block bg-[#BD302B] hover:bg-[#cf1e18] text-white text-base font-light py-2 px-6"
                                    >
                                        {event.speaker.button}
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        {event.speaker.headersix && (
                            <p className="text-left mt-4 text-[#63666A] font-light">
                                {event.speaker.headersix}
                            </p>
                        )}
                    </div>
                )}


            </div>
            <div className="forcastingspeacialist mt-4">
                <h1 className="text-black md:text-[38px] text-[19px] text-center font-light">Our Forecasting Specialists at the Event</h1>
            </div>
            {/* Forecasting Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-[20px] mb-[30px] gap-10 max-w-[1100px] mx-auto">
                {event.forecasting?.map((person) => (
                    <Link key={person.id} href={`/forecasting/${slugify(person.name)}`}>
                        <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                            <div className="relative w-full h-[260px] group overflow-hidden ">
                                <img
                                    src={person.image}
                                    alt={person.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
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

                {/* Agenda Button (sirf ek common) */}
                {event.agendaforecasting?.map((item, index) => (
                    <div key={index} className="col-span-full cursor-pointer flex justify-center">
                        <Link href={item.agendaLink || "#"}>
                            <button className="bg-[#BD302B] cursor-pointer font-light text-white px-6 py-2 ">
                                {item.agenda}
                            </button>
                        </Link>
                    </div>
                ))}
            </div>
            <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
                {events.map((event, index) =>
                    event.HighlightsoftheEvent?.length > 0 && (
                        <div key={index} className="text-center">
                            {event.HighlightsoftheEvent.map((highlight, i) => (
                                <div key={i}>
                                    {/* Title */}
                                    {highlight.text && (
                                        <h2 className="text-2xl sm:text-3xl font-light text-black mb-8">
                                            {highlight.text}
                                        </h2>
                                    )}

                                    {/* Images with Links */}
                                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                                        {highlight.imgone && (
                                            <a
                                                href={highlight.linkone}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden"
                                            >
                                                <img
                                                    src={highlight.imgone}
                                                    alt="Event highlight 1"
                                                    className="w-full h-full object-cover transition duration-500 ease-in-out"
                                                />
                                                <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
                                            </a>
                                        )}

                                        {highlight.imgtwo && (
                                            <a
                                                href={highlight.linktwo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden"
                                            >
                                                <img
                                                    src={highlight.imgtwo}
                                                    alt="Event highlight 2"
                                                    className="w-full h-full object-cover transition duration-500 ease-in-out"
                                                />
                                                <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                )}

            </div>



            <div className="flex flex-col items-center bg-white py-10 px-4 sm:px-6 md:px-24">
                {/* Heading */}
                <h2 className="text-center text-[19px] md:text-[38px] font-light text-black mb-5 font-['Open_Sans']">
                    Book a meeting with us
                </h2>

                {/* Form Container */}
                <div className="flex justify-center w-full">
                    <form className="w-full max-w-2xl space-y-4">
                        {/* Form Fields */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            {/* Name Field */}
                            <div className="w-full sm:w-1/2">
                                <input
                                    type="text"
                                    name="name"
                                    id="form-field-name"
                                    className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                    placeholder="Name*"
                                    required
                                />
                            </div>
                            {/* Company Field */}
                            <div className="w-full sm:w-1/2">
                                <input
                                    type="text"
                                    name="company"
                                    id="form-field-company"
                                    className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                    placeholder="Company*"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className="w-full">
                            <input
                                type="email"
                                name="email"
                                id="form-field-email"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Email*"
                                required
                            />
                        </div>

                        {/* Job Title Field */}
                        <div className="w-full">
                            <input
                                type="text"
                                name="job_title"
                                id="form-field-job-title"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Job Title"
                            />
                        </div>

                        {/* Contact Number Field */}
                        <div className="w-full">
                            <input
                                type="number"
                                name="contact_number"
                                id="form-field-contact-number"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Contact Number"
                            />
                        </div>

                        {/* Message Field */}
                        <div className="w-full">
                            <textarea
                                name="message"
                                id="form-field-message"
                                rows="4"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Message"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="w-full">
                            <button
                                type="submit"
                                className="w-full bg-[#63666A] text-white text-base font-semibold py-2 px-4 hover:bg-[#F4D35E] hover:text-white transition-colors duration-300"
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div >
    );
};

export default Page;
