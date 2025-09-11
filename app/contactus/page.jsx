"use client";
import React, { useState } from 'react';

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

    
    const offices = [
        {
            id: 1,
            city: 'Boston',
            icon: '/contact/home.png',
            address1: '185 Alewife Brook Pkwy, Suite 205',
            address2: 'Cambridge, MA 02138'
        },
        {
            id: 2,
            city: 'Washington, D.C.',
            icon: '/contact/washintondc.png',
            address1: '4250 North Fairfax Drive, Suite 600',
            address2: 'Arlington, VA 22203'
        },
        {
            id: 3,
            city: 'Lucerne',
            icon: '/contact/icon-switzerland.png',
            address1: 'Platz 10, 6039 Root D4',
            address2: 'Lucerne, Switzerland'
        },
        {
            id: 4,
            city: 'Delhi',
            icon: '/contact/indiagate.png',
            address1: 'JMD Regent Square, MG Road',
            address2: 'Gurgaon, Haryana 122002'
        }
    ]
    return (
        <>
            <div className='grid grid-cols-12 xl:px-0 px-5 justify-center pt-[50px] sm:pt-[110px] pb-[50px] sm:pb-[110px]  items-start max-w-[1200px] mx-auto gap-4 min-h-screen bg-white'>
                <div className='md:col-span-5  col-span-12'>
                    <div className="mb-8">
                        <img src='/contact/VIS-map.png' alt="World Map" className="w-full h-auto" />
                    </div>
                    <div className="mt-8 sm:text-left text-center">
                        <h1 className="text-2xl   sm:text-4xl lg:text-[34px] font-light text-black mb-6">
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
                <div className='md:col-span-7 col-span-12'>
                    <div className="max-w-2xl">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-5">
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
                    <div className="frm_submit justify-end flex gap-4 md:mt-0 mt-5">
                        <button
                            className="frm_button_submit bg-[#BD302B] text-white font-sans text-[20px] px-[30px] py-[10px] rounded-sm frm_final_submit"
                            type="submit">
                            Submit
                        </button>

                    </div>
                </div>
            </div>
            <div className="bg-[#f1f1f1] py-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {offices.map((office) => (
                        <div
                            key={office.id}
                            className="flex flex-col items-center justify-between h-40 space-y-2"
                        >
                            <img src={office.icon} alt={office.city} />
                            <h3 className="text-[24px] text-black font-light">{office.city}</h3>
                            <div className="flex flex-col">
                                <p className="text-[#63666A] text-base font-light">{office.address1}</p>
                                <p className="text-[#63666A] text-base font-light">{office.address2}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default ContactPage;

