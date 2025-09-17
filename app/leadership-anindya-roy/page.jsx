
"use client";
import React from "react";
import Link from "next/link";

const leaders = [
    {
        id: 6,
        image: "/casestudies/anindya.webp",
        name: 'Anindya Roy',
        role: "Principal", // Fixed typo
        description: "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
        linkedIn: "https://www.linkedin.com/in/anindyaaroy",
        paraone: "Experience",
        paratwo: "For over eight years at Viscadia, Anindya has led, designed and implemented forecasting solutions and best practices for clients with multibillion-dollar portfolios, as well as for emerging drug-classes in previously underserved oncologies. Anindya has deep expertise in business strategy, promotional analytics and sales force design.",
        parafour: "Prior to Viscadia, Anindya held a variety of sales and marketing analytics roles at:",
        imgone: "/casestudies/Expertise.png",
        paranine: "BUSINESS EXPERTISE",
        paraten: "THERAPEUTIC EXPERTISED",
        imgtwo: "/casestudies/Therapuetic.png",
        paraeleven: "THERAPEUTIC EXPERTISE",
        paratweleve: "Cardiology",
        imgthree: "/casestudies/Education.png",
        paratwnetyfour: "EDUCATION",
        paratwelve: "Great Leaks Institute of Management",
        parathirteen: "Global Asset Forecasting",
        parafouteen: "Specialty Distribution Networks",
        parafifteen: "Sales and Marketing Analytics",
        parasixteen: "Forecasting",
        paraseventteen: "Market Research",
        paraeighteen: "Immunology",
        paranineteen: "Women’s Health",
        paratwenty: "BA in Economics",
        paratwentyone: "Ramapo College of New Jersey",
        paratwentytwo: "MS in Mathematics & Computing",
        paratwentythree: "Women’s Health",
        paratwentyfour: "MBA, Olin Business School",
        paratwentynineteen: "Indian Institute of Technology, Kharagpur",
        paratwnetyseven: "BS in Mathematics & Computing",
        paratwentyeight: "Indian Institute of Technology, Kharagpur",
        parathirtyone: "ZS Associates",
        parathiryfive: "Oncology",
        parathirtysix: "Segmentation and Targeting",

        parathirtyfourtyone: "Rare and Orphan Diseases",
        paraseven: "Deloitte Consulting",
    },
];

function Leadership() {
    const leader = leaders[0]; // pick first leader

    return (
        <section className="bg-white text-gray-900 py-12 min-h-screen">
            <div className="max-w-[1028px] mx-auto">
                <div className="mb-16 xl:px-0 px-2">
                    <Link href="/leadership" className="inline-block">
                        <p className="text-base text-[#13D66] font-light hover:text-black cursor-pointer transition-colors">
                            &lt; Back
                        </p>
                    </Link>
                </div>

                <div className="grid grid-cols-12 xl:px-0 px-5 gap-12 items-center">
                    {/* Left */}
                    <div className="space-y-6 col-span-12 md:col-span-7 order-2 md:order-1">
                        <div>
                            <h1 className="text-4xl lg:text-6xl font-light text-black mb-3 leading-tight">
                                {leader.name}
                            </h1>
                            <h2 className="text-xl lg:text-2xl font-light text-black mb-6">
                                {leader.role}
                            </h2>
                        </div>
                        <p className="text-[#63666A] font-light leading-6 text-base lg:text-base mb-8">
                            {leader.description}
                        </p>
                        <div className="flex items-center">
                            <a
                                href={leader.linkedIn}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block hover:opacity-80 transition-opacity"
                            >
                                <img
                                    src="/casestudies/linkedin.png"
                                    alt="LinkedIn Profile"
                                    className="h-8 w-auto"
                                />
                            </a>
                        </div>
                    </div>

                    {/* Right - Image */}
                    <div className="flex justify-center lg:justify-end col-span-12 md:col-span-5 order-1 md:order-2">
                        <div className="relative overflow-hidden shadow-lg">
                            <img
                                src={leader.image}
                                alt={leader.name}
                                className="w-full max-w-[430px] h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Experience */}
            <div className="bg-[#ECECEC] pt-17 pb-17 pl-5 pr-5 mt-14">
                <div className="max-w-[1028px] mx-auto">
                    {/* Heading */}
                    <h2 className="text-[34px] font-light text-black">{leader.paraone}</h2>

                    <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-15">
                        {/* Left Section */}
                        <div className="space-y-4 mt-4 col-span-7">
                            <p className="text-[#63666A] font-light text-[14px] leading-relaxed">
                                {leader.paratwo}
                            </p>
                        </div>

                        {/* Right Section */}
                        <div className="mt-4 col-span-5">
                            <p className="font-light text-base text-black">{leader.parafour}</p>
                            <div className="space-y-4 justify-between flex mt-6">
                                <p className="text-base font-light text-black">
                                    {leader.parathirtyone}
                                </p>

                                <p className="text-base font-light text-black">
                                    {leader.paraseven}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            {/* Expertise */}
            <div className="grid grid-cols-1 sm:gap-0 gap-8 md:grid-cols-3 xl:px-0 px-5 mt-15 mb-9 max-w-[1028px] justify-center mx-auto">
                {/* Business Expertise */}
                <div className="text-center space-y-5">
                    <img src={leader.imgone} className="mx-auto rotate-270" />
                    <p className="text-xl font-light">{leader.paranine}</p>
                    <p className="text-base font-light">{leader.parathirteen}</p>
                    <p className="text-base font-light">{leader.parafive}</p>
                    <p className="text-base font-light">{leader.parafifteen}</p>
                    <p className="text-base font-light">{leader.parafouteen}</p>
                    <p className="text-base font-light">{leader.parathirtysix}</p>
                    <p className="text-base font-light">{leader.parathirtyseven}</p>
                    <p className="text-base font-light">{leader.parathirtyeight}</p>
                    <p className="text-base font-light">{leader.parathirtyfourty}</p>
                </div>

                {/* Therapeutic Expertise */}
                <div className="text-center space-y-5">
                    <img src={leader.imgtwo} className="mx-auto" />
                    <p className="text-xl font-light">{leader.paraten}</p>
                    <p className="text-base font-light">{leader.paraeighteen}</p>
                    <p className="text-base font-light">{leader.parathiryfive}</p>
                    <p className="text-base font-light">{leader.parathirtyfourtyone}</p>
                </div>

                {/* Education */}
                <div className="text-center space-y-5">
                    <img src={leader.imgthree} className="mx-auto" />
                    <p className="text-xl font-light">{leader.paratwnetyfour}</p>
                    <p className="text-base text-[#000000] font-light ">
                        {leader.paratwentytwo} <br />
                        <i className="text-[12px] text-[#63666A] font-light">{leader.paratwentynineteen}</i>
                    </p>
                    <p className="text-base text-[#000000] font-light mt-6">
                        {leader.paratwnetyseven} <br />
                        <i className="text-[12px] text-[#63666A] font-light">{leader.paratwentyeight}</i>
                    </p>

                </div>
            </div>
        </section>
    );
}

export default Leadership;
