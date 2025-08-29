"use client";
import React, { useState } from 'react';
import CommonNavbar from '@/component/CommonNavbar';
import Footer from '@/component/Footer';
const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        contactNumber: '',
        message: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <>
            <CommonNavbar />
            <div className='grid grid-cols-12 justify-center pt-[110px] pb-[110px]  items-start max-w-[1200px] mx-auto gap-4 min-h-screen bg-white'>
                <div className='col-span-5 '>
                    <div className="mb-8">
                        <img src='/contact/VIS-map.png' alt="World Map" className="w-full h-auto" />
                    </div>
                    <div className="mt-8">
                        <h1 className="text-4xl lg:text-[34px] font-light text-black mb-6">
                            Contact Viscadia today!
                        </h1>
                        <p className="text-[#63666A] text-[14px] leading-relaxed">
                            To contact us, please complete this form or send an email to{' '}
                            <a href="mailto:info@viscadia.com" className="text-[#3452FF] font-light hover:underline">
                                info@viscadia.com
                            </a>
                            .
                        </p>
                    </div>
                </div>
                <div className='col-span-7 '>
                    <div className="max-w-2xl">
                        {/* Form Grid Container */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                            {/* First Row - Name and Company */}
                            <div className="col-span-1">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Name*"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
                                />
                            </div>
                            <div className="col-span-1">

                                <input
                                    type="text"
                                    name="company"
                                    placeholder="Company"
                                    value={formData.company}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
                                />
                            </div>

                            {/* Second Row - Email and Contact Number */}
                            <div className="col-span-1">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email*"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
                                />
                            </div>
                            <div className="col-span-1">
                                <input
                                    type="tel"
                                    name="contactNumber"
                                    placeholder="Contact Number"
                                    value={formData.contactNumber}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
                                />
                            </div>

                            {/* Message Field - Full Width */}
                            <div className="col-span-2">
                                <textarea
                                    name="message"
                                    placeholder="Message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={8}
                                    className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 resize-none text-base"
                                />
                            </div>

                            {/* reCAPTCHA - Left Aligned */}
                            <div className="col-span-2">
                                <iframe
                                    title="reCAPTCHA"
                                    width="304"
                                    height="78"
                                    role="presentation"
                                    name="a-6pzjew6p77rf"
                                    frameBorder="0"
                                    scrolling="no"
                                    sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation allow-modals allow-popups-to-escape-sandbox allow-storage-access-by-user-activation"
                                    src="https://www.google.com/recaptcha/api2/anchor?ar=1&amp;k=6LeVakwpAAAAALk4Ijq6jp0nHMRQdotd2_snrKjS&amp;co=aHR0cHM6Ly92aXNjYWRpYS5jb206NDQz&amp;hl=en&amp;v=_mscDd1KHr60EWWbt2I_ULP0&amp;theme=light&amp;size=normal&amp;anchor-ms=20000&amp;execute-ms=15000&amp;cb=qazxd5eynl4g"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="frm_submit justify-end flex gap-4">
                        <button
                            className="frm_button_submit bg-[#BD302B] text-white font-sans text-[20px] px-[30px] py-[10px] rounded-sm frm_final_submit"
                            type="submit">
                            Submit
                        </button>

                    </div>

                </div>
            </div>
            <Footer />
        </>
    );
};

export default ContactPage;

