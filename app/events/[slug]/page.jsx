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
            image: "/events/Intellus-WHB.png", // right side background image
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
            image: "/events/WHB_FPW2025.png", // right side background image
            //  image: "/events/Intellus-WHB.png",
            logosize: "/events/fierece.png", // left side logo
            date: "September 8-11, 2025",
            location: "Pennsylvania Convention Center, Philadelphia, PA",
            about: {
                title: "About Conference",
                description: `Fierce Pharma Week is where the most influential minds in life sciences come together to shape the future of pharma. Held at the Pennsylvania Convention Center in Philadelphia, the event unites experts in marketing, commercialization, medical affairs, and communications to exchange insights, explore emerging trends, and build connections that advance the industry. Through thought-provoking sessions, collaborative discussions, and networking opportunities, Fierce Pharma Week offers a powerful platform for driving innovation and improving patient outcomes.
`,
                image: "/events/BIO_About.png",
            },
            speaker: {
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
                        {/* Logo */}
                        {/* <img
                            src={event.logo}
                            alt="event logo"
                            className="w-60 h-60 mb-4"
                        />
                        <img
                            src={event.logosize}
                            alt="event logo"
                            className=" mb-4"
                        />
 */}
                        {event.logosize ? (
                            <img
                                src={event.logosize}
                                alt="event logo"
                                className="mb-4 w-[380px] h-[180px]"
                            />
                        ) : (
                            <img
                                src={event.logo}
                                alt="event logo"
                                className="w-60 h-60 mb-4"
                            />
                        )}
                        {/* Title */}
                        <h1 className="text-[#133D66] text-[28px] font-light">
                            {event.title}
                        </h1>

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

                {/* Right Section with Background Image */}
                <div
                    className="relative z-10 w-full ml-0 xl:-ml-40 h-[450px] bg-cover "
                    style={{
                        backgroundImage: `url(${event.image})`,
                    }}
                ></div>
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
                <h2 className="text-center text-black text-3xl sm:text-4xl font-light mb-8">
                    Speaker
                </h2>


                <div>
                    {/* Main Container */}
                    <div className="flex flex-col mx-auto sm:flex-row items-center justify-center gap-8">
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
                                            className="w-[185px] h-[185px] object-contain rounded-full"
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
                            <h4 className="text-[#BD302B] hover:text-[#F4D35E] text-lg font-normal mb-1">
                                {event.speaker.headerone}
                            </h4>
                            <p className="text-black font-light text-[14px] mb-1">
                                {event.speaker.headertwo}
                            </p>
                            <p className="text-black font-light text-[14px] mb-1">
                                {event.speaker.headerthree}
                            </p>
                            <p className="text-black font-light text-[14px] mb-1">
                                {event.speaker.headerfour}
                            </p>
                            <p className="text-black font-light text-[14px] mb-3">
                                {event.speaker.headerfive}
                            </p>
                            <a
                                href={event.speaker.buttonLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-[#BD302B] hover:bg-[#cf1e18] text-white text-base font-light py-2 px-6"
                            >
                                {event.speaker.button}
                            </a>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-left mt-4 text-[#63666A] font-light">
                        {event.speaker.headersix}
                    </p>
                </div>

            </div>
            <div className="forcastingspeacialist mt-4">
                <h1 className="text-black md:text-[38px] text-[19px] text-center font-light">Our Forecasting Specialists at the Event</h1>
            </div>
            {/* Forecasting Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-[20px] mb-[30px] gap-8 max-w-[1000px] mx-auto">
                {event.forecasting?.map((person) => (
                    <Link key={person.id} href={`/forecasting/${slugify(person.name)}`}>
                        <div className="flex pb-3 xl:px-0 px-2 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                            <div className="relative w-[310px] h-[240px] group overflow-hidden shadow-lg">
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
