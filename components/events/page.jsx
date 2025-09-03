

import React from "react";
import Link from 'next/link';

const Page = () => {
    const events = [
        {
            id: 1,
            title: "Intellus Institute 2025",
            slug: "intellus-institute-2025",
            image: "/events/Tile-Banner-512x384.png",
            description:
                "The Intellus Institute 2025 is a premier gathering for healthcare insights and analytics professionals..."
        },
        {
            id: 2,
            title: "Fierce Pharma Week 2025",
            slug: "fierce-pharma-week-2025",
            image: "/events/fpw2025_tile.png",
            description:
                "Fierce Pharma Week is where the most influential minds in life sciences come together..."
        },
        {
            id: 3,
            title: "BIO International Convention 2025",
            slug: "bio-international-convention-2025",
            image: "/events/BIO_Boston.png",
            description:
                "The BIO International Convention is the largest and most comprehensive event for biotechnology..."
        },
        {
            id: 4,
            title: "PMSA USA 2025",
            slug: "pmsa-usa-2025",
            image: "/events/Hollywood.png",
            description:
                "The PMSA Annual Conference is a leading event for analytics professionals..."
        }
    ];

    return (
        <>
            <div
                className="relative w-full h-[400px] bg-center bg-no-repeat bg-cover transition-all duration-300"
                style={{
                    backgroundImage:
                        "url('/events/vis_hero_interior_EVENTS-WEBINARS2.gif')",
                }}
            >
                <div className="absolute Canon inset-0 flex flex-col text-left items-start justify-center px-6 sm:px-28 space-y-4">
                    <h2 className="text-white text-2xl sm:text-5xl font-light tracking-wide">
                        Events
                    </h2>
                </div>
            </div>

            <div className="grid grid-cols-4 pt-24 pb-7 gap-6 justify-center 2xl:max-w-[1400px] md:max-w-[85%] mx-auto">
                {events.map((event) => (
                    <div key={event.id} className="flex flex-col space-y-3">
                        <img
                            src={event.image}
                            className="w-[300px] h-[210px] transition-transform duration-300 ease-in-out hover:scale-105"
                            alt={event.title}
                        />
                        <h2 className="text-[34px] font-light leading-none pt-1">
                            {event.title}
                        </h2>
                        <p className="text-black font-light text-sm leading-relaxed flex-grow">
                            {event.description}
                        </p>
                        <Link href={`/events/${event.slug}`}>
                            <button className="frm_button_submit bg-[#BD302B] text-white font-sans font-light text-base px-[23px] py-[7px] frm_final_submit w-fit">
                                APPLY NOW
                            </button>
                        </Link>
                    </div>
                ))}
            </div>
        </>
    );
};

export default Page;