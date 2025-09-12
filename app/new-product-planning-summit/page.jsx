

"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaCalendar, FaMapMarkerAlt } from "react-icons/fa";

const events = [
    {
        id: 8,
        title: "New Product Planning Summit",
        slug: "new-product-planning-summit",
        bgimagethree: "/events/NPP-2024.png",
        logosizefour: "/events/Frame-46.webp", // left side logo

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
                "/events/anindy.webp",
            headerone: "Anindya Roy",
            headertwo: "Principal, Viscadia",
            headerthree:
                "Topic: Translating Research to Revenue: Forecasting for Clinical Development Planning and Go-to-Market Strategy.",
            headerfour: "Date: 9/30 at 12:15 pm",
            // headerfive: "Time: 3:40 PM-4:10 PM (EST",
            button: "Learn More",
            linkone: "/forecasting/anindya-roy", // dynamic slug link
            linktwo: "/forecasting/doug-willson",
            buttonLink: "https://newproductplanning2024.sched.com/event/1ei00?iframe=no",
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
                description: 'Vipul works as a Manager, Strategic Forecasting in our Cambridge office. He has more than 8 years of consulting experience in the pharmaceutical industry. ',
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
        HighlightsoftheEvent: [
            {
                text: "Highlights of the Event",
                imgone: "/events/NPP_1-1000x934.png",
                imgtwo: "/events/NPP_4-1000x9601.png",
                imgthree: "/events/Intellus3-Medium.png",
                imgfour: "/events/Intellus2-Medium.png",
                linkone: "/events/intellus-3",
                linktwo: "/events/intellus-2",
            },
        ],


    },
];

const page = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const openPopup = (imageSrc, altText) => {
        setSelectedImage({ src: imageSrc, alt: altText });
    };

    const closePopup = () => {
        setSelectedImage(null);
    };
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
                                    src={event.logosizefour}
                                    alt="event logo"
                                    className="mb-4 w-full h-56 mt-7 "
                                />

                                {/* Title */}
                                <h1 className="text-[#133D66] text-[25px] font-light">{event.title}</h1>
                                <h2 className="text-[#133D66] text-[28px]  font-light leading-none">{event.titletwo}</h2>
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

                            </div>
                        </div>
                    </div>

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
                    {event.forecasting && event.forecasting.length > 0 && (
                        <>
                            <div className="forcastingspeacialist mt-4">
                                <h1 className="text-black md:text-[38px] text-[19px] text-center font-light">
                                    Our Forecasting Specialists at the Event
                                </h1>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-[20px] mb-[30px] gap-10 max-w-[1100px] mx-auto">
                                {event.forecasting.map((person, index) => (
                                    <Link key={`${person.id}-${index}`} href={`/forecasting/${slugify(person.name)}`}>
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
                                                <div
                                                    className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden cursor-pointer"
                                                    onClick={() => openPopup(highlight.imgone, "Event highlight 1")}
                                                >
                                                    <img
                                                        src={highlight.imgone}
                                                        alt="Event highlight 1"
                                                        className="w-full h-full object-cover" // Fixed height for consistency
                                                    />
                                                    <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
                                                </div>
                                            )}
                                            {highlight.imgtwo && (
                                                <div
                                                    className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden cursor-pointer"
                                                    onClick={() => openPopup(highlight.imgtwo, "Event highlight 2")}
                                                >
                                                    <img
                                                        src={highlight.imgtwo}
                                                        alt="Event highlight 2"
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
                                                </div>
                                            )}
                                            {highlight.imgthree && (
                                                <div
                                                    className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden cursor-pointer"
                                                    onClick={() => openPopup(highlight.imgthree, "Event highlight 3")}
                                                >
                                                    <img
                                                        src={highlight.imgthree}
                                                        alt="Event highlight 3"
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
                                                </div>
                                            )}
                                            {highlight.imgfour && (
                                                <div
                                                    className="relative w-full sm:w-[48%] rounded-lg shadow-md overflow-hidden cursor-pointer"
                                                    onClick={() => openPopup(highlight.imgfour, "Event highlight 4")}
                                                >
                                                    <img
                                                        src={highlight.imgfour}
                                                        alt="Event highlight 4"
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute inset-0 bg-black opacity-0 hover:opacity-40 transition duration-500 ease-in-out"></div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Popup Modal */}
                    {selectedImage && (
                        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                            <div className="relative max-w-4xl max-h-[90vh] overflow-auto">
                                <button
                                    onClick={closePopup}
                                    className="absolute top-4 right-4 text-white text-3xl font-bold z-10"
                                >
                                    ×
                                </button>
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.alt}
                                    className="w-full h-auto max-h-[90vh] object-contain"
                                />
                            </div>
                        </div>
                    )}
                </div>


            ))}


        </div>
    );
};

export default page;    