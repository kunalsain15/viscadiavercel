"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const page = () => {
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

    // ✅ ek hi object rakha
    const webinars = {
        id: 1,
        title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modelling Fundamentals",
        slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
        bgimageone: "/webinars/VIS_Q4_webinarPage_Thumbnail.png",
        titlethree:
            "Join us for an in-depth webinar where we’ll explore the dynamic landscape of vaccine forecasting. We will examine the current and future market trends, share insights into the complexities of predicting vaccine demand, and break down the essential fundamentals of developing effective vaccine forecasting models. Don’t miss out on this opportunity to deepen your understanding of vaccine forecasts.",
        titletwo: "",
        titlefive: "",
        buttonview: "",
        buttonLink: "",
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
            textone: "",
            image: "/webinars/Webinar-Cover-1536x828.png",
            imgageone: "",
            alt: "Cover image for vaccine forecasting webinar",
        },
    };

    // ✅ slugify function add kiya
    const slugify = (text) =>
        text.toString().toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").replace(/^-+/, "").replace(/-+$/, "");

    return (
        <div>
            <div className="flex flex-col md:flex-row bg-white overflow-hidden relative">
                {/* Text Content Section */}
                <div className="flex-1 p-8 md:p-20 max-w-[640px] text-black font-light">
                    <h2 className="text-xl md:text-[28px] mb-4">{webinars.title}</h2>
                    <p className="text-xl md:text-[28px] mb-4">{webinars.titletwo}</p>
                    <p className="text-base text-[#63666A] leading-tight">
                        {webinars.titlethree}
                    </p>
                    <p className="text-base text-[#63666A] mt-3 leading-tight">
                        {webinars.titlefive}
                    </p>

                    {webinars.buttonview && webinars.buttonLink && (
                        <a
                            href={webinars.buttonLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <button
                                className="mt-6 cursor-pointer bg-[#BD302B] text-white font-sans font-light text-[18px] px-[23px] py-[7px]"
                                type="button"
                            >
                                {webinars.buttonview}
                            </button>
                        </a>
                    )}
                </div>

                {/* Image Section */}
                <div className="flex-1 relative">
                    <img
                        src={webinars.bgimageone}
                        alt={webinars.title}
                        className="w-full h-full "
                    />
                </div>
            </div>

            <div className="font-sans text-[#2e2e2e]">
                <section
                    key={webinars.id}
                    className="relative min-h-[400px] bg-white bg-cover bg-no-repeat bg-left-top flex items-center"
                    style={{ backgroundImage: `url(${webinars.about.image})` }}
                >
                    <div className="container mx-auto py-12 md:py-16">
                        <div className="max-w-2xl ml-auto text-left">
                            <h2 className="text-white text-[32px] font-light leading-tight">
                                {webinars.about.title}
                            </h2>
                            <ul className="mt-6 space-y-5">
                                {webinars.about.points.map((point, idx) => (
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

            <div className="webinarvideo mt-15 mb-15 text-center">
                <h2 className="text-black text-[18px] sm:text-[34px] font-light">
                    {webinars.webinarVideo.text}
                </h2>
                <h2 className="text-[#133D65] pb-6 text-[18px] sm:text-[34px] font-light">
                    {webinars.webinarVideo.textone}
                </h2>
                {webinars.webinarVideo.image && (
                    <img
                        src={webinars.webinarVideo.image}
                        className="w-[681px] h-[481px] mx-auto cursor-pointer"
                        alt={webinars.webinarVideo.alt}
                        onClick={() => setIsOpen(true)}
                    />
                )}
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
                                {/* Form fields remain unchanged */}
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
                    {webinars.forecasting[0].header}
                </h2>

                <div className="flex flex-wrap justify-center gap-10 mb-24 sm:mb-48">
                    {webinars.forecasting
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
    );
};

export default page;
