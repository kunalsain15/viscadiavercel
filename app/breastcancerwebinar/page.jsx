"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const page = () => {
    const formRef = useRef(null);

    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: "smooth" }); // smooth scroll
    };
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        title: "",
        telephone: "",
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
            window.open("https://your-video-link.com", "_blank");
            setIsOpen(false);
        }, 1000);
    };

    const webinars = [
        {
            id: 6,
            title: "Key patient flow constructs in BREAST CANCER",
            slug: "estimating-bolus-patients",
            bgimageone: "/webinars/banner-image.png",
            titleone: "FORECAST MODELING",
            titlethree:
                "Breast Cancer is a complex disease. There are several disease types and subtypes making every patient’s journey unique.",
            titlefour: "It is critical to design a patient flow model that is comprehensive, dynamic, and clear.",
            buttonview: 'View Webinar',

            buttonLink: "https://viscadia.com/begin-with-the-end-in-mind/#video",

            about: {
                title: "KEY POINTS DISCUSSED:",
                points: [
                    "Breast Cancer treatment journey​",
                    "Key patient flow model design constructs​",
                    "Identification of risk within Breast Cancer commercial assessments​",
                ],
                image: "/webinars/section2.png",
            },
            forecasting: [
                { header: "SPEAKERS" },

                {
                    id: 1,
                    image: "/casestudies/SKK-LinkedIn-1-1.webp",
                    name: "Satish K. Kauta",
                    role: "Founder & CEO",
                    description: "Satish guides Viscadia’s teams in corporate development and strategy, new product planning, and forecasting from our Washington, DC office. He has more than 25 years of experience working at and with large, mid-size, and specialty pharmaceutical companies.",
                    click: 'Click to learn more >',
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
                    image: '/casestudies/anindya.webp',
                    name: 'Anindya Roy',
                    role: 'Prinicple',
                    description: 'Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.',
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
    ];


    const slugify = (text) =>
        text.toString().toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").replace(/^-+/, "").replace(/-+$/, "");

    return (
        <div>
            {webinars.map((webinar, index) => (
                <div key={webinar.id || index}>
                    <div className="flex flex-col md:flex-row bg-white overflow-hidden relative">
                        {/* Text Content Section */}
                        <div className="flex-1 p-8 md:p-20 max-w-[640px] text-black font-light">
                            <h3 className="text-xl md:text-[40px] text-black font-light mb-4">{webinar.title}</h3>
                            <h3 className="text-xl md:text-[28px] text-black font-light leading-8 mb-4">{webinar.titleone}</h3>
                            <p className="text-base text-[#63666A] font-light leading-tight">
                                {webinar.titlethree}
                            </p>
                            <p className="text-base text-[#63666A] pt-4 font-light leading-tight">
                                {webinar.titlefour}
                            </p>

                            {webinar.buttonview && (
                                <button
                                    onClick={scrollToForm}
                                    className="mt-8 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-[18px] px-[23px] py-[7px]"
                                    type="button"
                                >
                                    {webinar.buttonview}
                                </button>
                            )}

                        </div>

                        {/* Image Section */}
                        <div className="flex-1 relative">
                            <img
                                src={webinar.image || webinar.bgimageone}
                                alt={webinar.title}
                                className="w-full h-full "
                            />
                        </div>
                    </div>

                    <div className="font-sans text-[#2e2e2e]">


                        <section
                            key={webinar.id}
                            className="relative min-h-[400px] bg-white bg-cover bg-no-repeat bg-left-top flex items-center"
                            style={{ backgroundImage: `url(${webinar.about?.image})` }}
                        >
                            <div className="container mx-auto py-12 md:py-16">
                                <div className="max-w-2xl ml-auto text-left">
                                    <h2 className="text-white text-[32px] font-light leading-tight">
                                        {webinar.about?.title}
                                    </h2>
                                    <ul className="mt-6 space-y-5">
                                        {webinar.about?.points?.map((point, idx) => (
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
                                        )) || []}
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div ref={formRef} className="webinarvideo mt-15 mb-15 text-center">
                        <h2 className="text-black text-[18px] sm:text-[34px] font-light">
                            {webinar.webinarVideo.text}
                        </h2>
                        <h2 className="text-[#133D65] pb-6 text-[18px] sm:text-[34px] font-light">
                            {webinar.webinarVideo.textone}
                        </h2>
                        {webinar.webinarVideo.image ? (
                            <img
                                src={webinar.webinarVideo.image}
                                className="w-[681px] h-[481px] mx-auto cursor-pointer"
                                alt={webinar.webinarVideo.alt}
                                onClick={() => setIsOpen(true)}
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
                                                    value={formData.firstName}
                                                    onChange={handleChange}
                                                    className="w-1/2 border px-3 py-2 focus:outline-none border-gray-300"
                                                />
                                                <input
                                                    type="text"
                                                    name="lastName"
                                                    value={formData.lastName}
                                                    onChange={handleChange}
                                                    className="w-1/2 border px-3 py-2 border-gray-300 focus:outline-none"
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
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full border px-3 py-2 border-gray-300 focus:outline-none"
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
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="w-full border px-3 py-2 border-gray-300 focus:outline-none"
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
                                                value={formData.telephone}
                                                onChange={handleChange}
                                                className="w-full border px-3 py-2 border-gray-300 focus:outline-none"
                                            />
                                        </div>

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
                        <h2 className="text-black text-[18px] text-center sm:text-[34px] font-light mb-6">
                            {webinar.forecasting[0].header}
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-24 sm:mb-48">
                            {webinar.forecasting
                                ?.filter((person) => person.id)
                                .map((person) => (
                                    <Link key={person.id} href={`/forecasting/${slugify(person.name)}`}>
                                        <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                                            <div className="relative w-full h-[260px] group overflow-hidden">
                                                <img
                                                    src={person.image}
                                                    alt={person.name}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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
            ))}
        </div>
    );
};

export default page;