// "use client";
// import React from "react";
// import Link from "next/link";
// import { FaCalendar, FaLocationDot } from "react-icons/fa";

// const events = [
//     {
//         id: 5,
//         title: "PMRC EC 2025",
//         slug: "pmrc-eu-2025",
//         bgimagethree: "/events/PMRC-EUROPE-2025.png", // right side background image
//         //  image: "/events/Intellus-WHB.png",
//         logosizethree: "/events/PMRC-EU-Logo-1536x391.png", // left side logo

//         date: "April 23-24, 2025",
//         location: "Munich, Germany",
//         about: {
//             title: "ABOUT PMRC",
//             description: `Explore the Pharma Market Research Conference with practical sessions led by seasoned professionals. In MasterClasses, presentations, panels, and roundtables, gain insights into pharmaceutical trends and market dynamics. Join discussions, collaborate in roundtables, and experience a conference that goes beyond the ordinary. This event is your gateway to shaping the future of pharmaceutical market research, offering straightforward insights. Join us for an industry immersion that's genuine and enlightening. Your path to understanding begins here.
// `,
//             image: "/events/BIO_About.png",
//         },

//         speaker: {
//             speaker: "Speaker",
//             imgone:
//                 "/events/Rajat_DP-553x553-1.png",
//             imgtwo:
//                 "/casestudies/doug.webp",
//             headerone: "Rajat Parmar & Doug Willson",
//             headertwo: "Principal, Viscadia",
//             headerthree:
//                 "Topic: New Tools for Modeling Timing and Order of Entry Effects",
//             headerfour: "Date: April 23, 2025",
//             headerfive: "Time: 4:20 PM (CET)",
//             button: "Agenda",
//             headersix:
//                 "Survey-based demand studies for pipeline products rarely provide good estimates of timing and order-of-entry effects as they arise mostly as a consequence of real-world prescribing experience. Forecasters often rely on secondary data analogs to model the effects of timing and order-of- entry, but these estimates often fail to capture the unique characteristics and market situation for pipeline products. This presentation shares new tools for modeling timing and order-of-entry that combine methods based on secondary data with new metrics from survey-based demand research. Accuracy of the methodology is demonstrated with several case studies.",
//             linkone: "/forecasting/shivangi-dhir", // dynamic slug link
//             linktwo: "/forecasting/doug-willson",
//             buttonLink: "https://www.intellus.org/Events-Webinars/Institute-2025",
//         },

//         forecasting: [

//             {
//                 id: 1,
//                 image: '/casestudies/SKK-LinkedIn-1-1.webp',
//                 name: 'Satish K. Kauta',
//                 role: 'Founder & CEO',
//                 description: 'Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.',
//                 click: "Click to learn more >",
//             },
//             {
//                 id: 2,
//                 image: '/casestudies/Rajat_DP.png',
//                 name: 'Rajat Parmar',
//                 role: 'Associate Prinicple',
//                 description: 'Rajat leads Viscadia’s European office in Lucerne, Switzerland, bringing over 8 years of expertise in forecasting, market research, and financial modelling in the life sciences industry.',
//                 click: "Click to learn more >",
//             },

//             {
//                 id: 3,
//                 image: '/casestudies/doug.webp',
//                 name: 'Doug Willson',
//                 role: 'Principal',
//                 description: 'Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.',
//                 click: "Click to learn more >",
//             },
//             {
//                 id: 4,
//                 image: "/events/Shivangi-Dhir-DP.png",
//                 name: "Shivangi Dhir",
//                 role: "Manager, Strategic Forecasting",
//                 description:
//                     "Shivangi Dhir works as Manager, Strategic Forecasting at our Washington D.C. office in US. She has over 7+ years of consulting experience in the pharmaceutical industry.",
//                 click: "Click to learn more >",
//             },
//         ],



//     },
// ];

// const page = () => {
//     return (
//         <div>
//             {events.map((event) => (
//                 <div key={event.id} className="mb-12">
//                     {/* Event Top Section */}
//                     <div className="flex flex-col lg:flex-row">
//                         <div className="relative w-full md:w-[70%] h-[450px] flex items-start p-8">
//                             <img src={event.logo} alt="Event Logo" className="w-[360px] h-[160px] mb-4" />
//                             <div className="ml-6">
//                                 <h1 className="text-[#133D66] text-2xl font-light">{event.title}</h1>
//                                 <div className="flex gap-4 mt-2 text-[#133D66] text-sm">
//                                     <span className="flex items-center gap-1">
//                                         <FaCalendar /> {event.date}
//                                     </span>
//                                     <span className="flex items-center gap-1">
//                                         <FaLocationDot /> {event.location}
//                                     </span>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="w-full md:w-[30%] h-[450px]">
//                             <img src={event.bgimageone} alt="Event Background" className="w-full h-full object-cover" />
//                         </div>
//                     </div>

//                     {/* About Section */}
//                     <section
//                         className="relative min-h-[400px] flex items-center bg-cover bg-no-repeat"
//                         style={{ backgroundImage: `url(${event.about.image})` }}
//                     >
//                         <div className="container mx-auto px-6 py-12">
//                             <div className="max-w-xl text-white">
//                                 <h2 className="text-2xl font-light">{event.about.title}</h2>
//                                 <p className="mt-4 font-light">{event.about.description}</p>
//                             </div>
//                         </div>
//                     </section>

//                     {/* Speaker Section */}
//                     {event.speaker && (
//                         <div className="py-10 px-6 text-center">
//                             <h2 className="text-3xl font-light mb-8">{event.speaker.speaker}</h2>
//                             <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
//                                 {[event.speaker.imgone, event.speaker.imgtwo].map((img, idx) =>
//                                     img ? (
//                                         <a key={idx} href={idx === 0 ? event.speaker.linkone : event.speaker.linktwo} target="_blank" rel="noopener noreferrer">
//                                             <img src={img} alt={`Speaker ${idx + 1}`} className="w-44 h-44 rounded-full" />
//                                         </a>
//                                     ) : null
//                                 )}
//                                 <div className="max-w-md text-left">
//                                     {[event.speaker.headerone, event.speaker.headertwo, event.speaker.headerthree, event.speaker.headerfour, event.speaker.headerfive].map(
//                                         (text, i) => text && <p key={i} className="text-black font-light">{text}</p>
//                                     )}
//                                     {event.speaker.button && (
//                                         <a
//                                             href={event.speaker.buttonLink}
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="inline-block bg-[#BD302B] text-white py-2 px-6 mt-2"
//                                         >
//                                             {event.speaker.button}
//                                         </a>
//                                     )}
//                                     {event.speaker.headersix && <p className="mt-4 text-gray-600">{event.speaker.headersix}</p>}
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* Forecasting Section */}
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1100px] mx-auto mt-10">
//                         {event.forecasting.map((person) => (
//                             <div key={person.id} className="cursor-pointer flex flex-col items-center hover:shadow-lg transition p-4">
//                                 <img src={person.image} alt={person.name} className="w-full h-64 object-cover rounded" />
//                                 <h3 className="mt-2 text-[#BD302B] font-medium">{person.name}</h3>
//                                 <p className="text-sm text-black">{person.role}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default page;



"use client";
import React from "react";
import Link from "next/link";
import { FaCalendar, FaMapMarkerAlt } from "react-icons/fa";

const events = [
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
            linkone: "/forecasting/rajat-parmar", // dynamic slug link
            linktwo: "/forecasting/doug-willson",
            buttonLink: "http://pharmamarketresearchconference.com/usa/agenda/",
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

            },
        ],



    },
];

const page = () => {
    const slugify = (text) =>
        text
            .toString()
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-")       // space → -
            .replace(/[^\w\-]+/g, "")   // non-word chars hatao
            .replace(/\-\-+/g, "-");
    return (
        <div>
            {events.map((event) => (
                <div key={event.id}>
                    {/* Hero Section */}
                    <div className="relative w-full flex flex-col-reverse lg:flex-row">
                        {/* Left Section with Content */}
                        <div className="relative z-20 w-full md:w-[69%] h-[450px]">
                            <div className="absolute top-10 left-10 flex flex-col items-start text-left sm:ml-16">

                                <img
                                    src={event.logosizethree}
                                    alt="event logo"
                                    className="mb-4 mt-[90px] "
                                />


                                {/* Title */}
                                <h1 className="text-[#133D66] text-[25px] font-light">{event.title}</h1>
                                {event.titletwo && (
                                    <h2 className="text-[#133D66] text-[28px] font-light leading-none">{event.titletwo}</h2>
                                )}

                                {/* Date & Location */}
                                <div className="sm:flex items-center gap-6 mt-3 text-[#133D66] text-[14px] font-light whitespace-nowrap w-full overflow-x-auto">
                                    <span className="flex text-[14px] items-center gap-2">
                                        <FaCalendar className="text-[22px]" /> {event.date}
                                    </span>
                                    <span className="flex text-[14px] items-center gap-2">
                                        <FaMapMarkerAlt className="text-[22px]" /> {event.location}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Background Section */}
                        <div className="relative z-10 w-full ml-0 h-[450px]">

                            <div className="relative w-full h-full">
                                <img
                                    src={event.bgimagethree}
                                    alt="Background Two"
                                    className="w-full h-full "
                                />
                                {event.bookameeting && (
                                    <img
                                        src={event.bookameeting}
                                        onClick={scrollToForm}
                                        alt="Book a Meeting"
                                        className="fixed top-22 cursor-pointer right-10 w-[130px] h-auto z-[9999] "
                                    />
                                )}

                            </div>
                        </div>
                    </div>

                    {/* About Section */}
                    {event.about && (
                        <div className="font-sans text-[#2e2e2e]">
                            <section
                                className="relative min-h-[400px] bg-white bg-cover bg-no-repeat bg-left-top flex items-center"
                                style={{ backgroundImage: `url(${event.about.image})` }}
                            >
                                <div className="container mx-auto px-5 lg:px-8 py-12 md:py-16">
                                    <div className="max-w-xl ml-auto text-left">
                                        <h2 className="text-white text-[32px] font-light leading-tight">{event.about.title}</h2>
                                        <p className="mt-4 text-white font-light text-base leading-[1.1]">{event.about.description}</p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* Speaker Section */}
                    {event.speaker && (
                        <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
                            {event.speaker.speaker && (
                                <h2 className="text-center text-black text-3xl sm:text-4xl font-light mb-8">
                                    {event.speaker.speaker}
                                </h2>
                            )}

                            <div className="flex flex-col mx-auto md:flex-row items-center justify-center gap-8">
                                {(event.speaker.imgone || event.speaker.imgtwo) && (
                                    <div className="flex gap-4">
                                        {event.speaker.imgone && (
                                            <a href={event.speaker.linkone || "#"} target="_blank" rel="noopener noreferrer">
                                                <img
                                                    src={event.speaker.imgone}
                                                    alt="Speaker 1"
                                                    className="w-[195px] h-[185px] ml-0 md:ml-26 rounded-full object-cover"
                                                />
                                            </a>
                                        )}
                                        {event.speaker.imgtwo && (
                                            <a href={event.speaker.linktwo || "#"} target="_blank" rel="noopener noreferrer">
                                                <img
                                                    src={event.speaker.imgtwo}
                                                    alt="Speaker 2"
                                                    className="w-[185px] h-[185px] object-cover rounded-full"
                                                />
                                            </a>
                                        )}
                                    </div>
                                )}

                                <div className="max-w-md text-left">
                                    {event.speaker.headerone && (
                                        <h4 className="text-[#BD302B] hover:text-[#F4D35E] text-lg font-normal mb-1">{event.speaker.headerone}</h4>
                                    )}
                                    {event.speaker.headertwo && (
                                        <p className="text-black font-light text-[14px] mb-1">{event.speaker.headertwo}</p>
                                    )}
                                    {event.speaker.headerthree && (
                                        <p className="text-black font-light text-[14px] mb-1">{event.speaker.headerthree}</p>
                                    )}
                                    {event.speaker.headerfour && (
                                        <p className="text-black font-light text-[14px] mb-1">{event.speaker.headerfour}</p>
                                    )}
                                    {event.speaker.headerfive && (
                                        <p className="text-black font-light text-[14px] mb-3">{event.speaker.headerfive}</p>
                                    )}
                                    {event.speaker.button && event.speaker.buttonLink && (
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

                            {event.speaker.headersix && (
                                <p className="text-left mt-4 text-[#63666A] font-light">{event.speaker.headersix}</p>
                            )}
                        </div>
                    )}

                    {/* Forecasting Specialists */}
                    {event.forecasting && event.forecasting.length > 0 && (
                        <>
                            <div className="forcastingspeacialist mt-12 mb-5">
                                <h1 className="text-black md:text-[38px] text-[19px] text-center font-light">
                                    Our Forecasting Specialists at the Event
                                </h1>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-[20px] mb-[30px] gap-10 max-w-[1100px] mx-auto">
                                {event.forecasting.map((person) => (
                                    <Link key={person.id} href={`/forecasting/${slugify(person.name)}`}>
                                        <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                                            <div className="relative w-full h-[260px] group overflow-hidden">
                                                <img
                                                    src={person.image}
                                                    alt={person.name}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
                                                    <p className="text-[14px] leading-4">{person.description}</p>
                                                    {person.click && <span className="mt-4 text-[14px]">{person.click}</span>}
                                                </div>
                                            </div>
                                            <div className="mt-2 text-center">
                                                <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal">{person.name}</h2>
                                                <p className="text-black text-[14px] px-1 font-light">{person.role}</p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}

                                {event.agendaforecasting?.map((item, index) => (
                                    <div key={index} className="col-span-full cursor-pointer flex justify-center">
                                        <a href={item.agendaLink || "#"}>
                                            <button className="bg-[#BD302B] cursor-pointer font-light text-white px-6 py-2">
                                                {item.agenda}
                                            </button>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}


                    {/* Highlights Section */}
                    {event.HighlightsoftheEvent && event.HighlightsoftheEvent.length > 0 && (
                        <div className="bg-white py-10 px-4 sm:px-6 lg:px-24">
                            <div className="text-center">
                                {event.HighlightsoftheEvent.map((highlight, i) => (
                                    <div key={i}>
                                        {highlight.text && (
                                            <h2 className="text-2xl sm:text-3xl font-light text-black mb-8">{highlight.text}</h2>
                                        )}
                                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                                            {highlight.imgone && (
                                                <a
                                                    href={highlight.linkone || "#"}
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
                                                    href={highlight.linktwo || "#"}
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
                        </div>
                    )}
                </div>
            ))}

            {/* Book a Meeting Form */}
            <div className="flex flex-col items-center bg-white py-10 px-4 sm:px-6 md:px-24">
                <h2 className="text-center text-[19px] md:text-[38px] font-light text-black mb-5 font-['Open_Sans']">
                    Book a meeting with us
                </h2>
                <div className="flex justify-center w-full">
                    <form className="w-full max-w-2xl space-y-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="w-full sm:w-1/2">
                                <input
                                    type="text"
                                    name="name"
                                    className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                    placeholder="Name*"
                                    required
                                />
                            </div>
                            <div className="w-full sm:w-1/2">
                                <input
                                    type="text"
                                    name="company"
                                    className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                    placeholder="Company*"
                                    required
                                />
                            </div>
                        </div>
                        <div className="w-full ">
                            <input
                                type="email"
                                name="email"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Email*"
                                required
                            />
                        </div>
                        <div className="w-full">
                            <input
                                type="text"
                                name="job_title"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Job Title"
                            />
                        </div>
                        <div className="w-full">
                            <input
                                type="tel"
                                name="contact_number"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Contact Number"
                            />
                        </div>
                        <div className="w-full">
                            <textarea
                                name="message"
                                rows="4"
                                className="w-full p-3 border border-[#6D6D6D] rounded-none text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                                placeholder="Message"
                            ></textarea>
                        </div>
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
        </div>
    );
};

export default page;