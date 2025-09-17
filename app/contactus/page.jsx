

// "use client";
// import React, { useState } from 'react';
// import axios from 'axios';
// import ReCAPTCHA from "react-google-recaptcha";

// const ContactPage = () => {
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [verified, setVerified] = useState('');
//     const [success, setSuccess] = useState('');
//     const [captchaError, setCaptchaError] = useState(false);
//     const [messageError, setMessageError] = useState('');
//     const [formData, setFormData] = useState({
//         name: '',
//         company: '',
//         email: '',
//         phone: '',
//         message: ''
//     });

//     const handleInputChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//         setError("");
//     };

//     // const handleSubmit = async (e) => {
//     //     e.preventDefault();

//     //     // Check if any required field is empty
//     //     if (!formData.name || !formData.email || !formData.message || !formData.phone || !formData.captcha) {
//     //         setError("Please correct any issues noted below and resubmit the form.");
//     //         return;
//     //     }

//     //     // if (!verified) {
//     //     //     setError("Please complete the reCAPTCHA.");
//     //     //     return;
//     //     // }

//     //     try {
//     //         setLoading(true);
//     //         setError("");
//     //         const delay = new Promise((resolve) => setTimeout(resolve, 3000));

//     //         const form = axios.post("http://192.168.0.191:4005/api/forms/contact", {
//     //             name: formData.name,
//     //             email: formData.email,
//     //             phone: formData.phone,
//     //             company: formData.company,
//     //             message: formData.message,
//     //             file_urls: "null",
//     //         });

//     //         const [formRes] = await Promise.all([form, delay]);

//     //         setSuccess("Your responses were successfully submitted. Thank you!");
//     //         console.log(formRes.data, "data store");
//     //         setFormData({ name: "", company: "", email: "", phone: "", message: "" });
//     //         // setVerified(false);
//     //     } catch (err) {
//     //         console.error(err);

//     //         if (err.response?.data?.errors) {
//     //             const errors = err.response.data.errors;

//     //             if (errors.message) {
//     //                 setMessageError(errors.message[0]);
//     //                 setTimeout(() => {
//     //                     setMessageError("");
//     //                 }, 3000);
//     //             } else {
//     //                 const firstKey = Object.keys(errors)[0];
//     //                 setError(errors[firstKey][0]);
//     //             }
//     //         }
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };


//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         // Check required fields
//         if (!formData.name || !formData.email || !formData.message || !formData.phone) {
//             setError("Please correct any issues noted below and resubmit the form.");
//             setCaptchaError(true); // show red border
//             return;
//         }

//         // Check reCAPTCHA
//         if (!verified) {
//             setError("Please complete the reCAPTCHA.");
//             setCaptchaError(true);
//             return;
//         }

//         // If everything is fine
//         setCaptchaError(false);
//         setError("");
//         setLoading(true);

//         try {
//             await axios.post("http://192.168.0.191:4005/api/forms/contact", {
//                 name: formData.name,
//                 email: formData.email,
//                 phone: formData.phone,
//                 company: formData.company,
//                 message: formData.message,
//                 file_urls: "null",
//             });
//             setSuccess("Your responses were successfully submitted. Thank you!");
//             setFormData({ name: "", company: "", email: "", phone: "", message: "" });
//             setVerified(false);
//         } catch (err) {
//             console.error(err);

//             if (err.response?.data?.errors) {
//                 const errors = err.response.data.errors;

//                 if (errors.message) {
//                     setMessageError(errors.message[0]);
//                     setTimeout(() => {
//                         setMessageError("");
//                     }, 3000);
//                 } else {
//                     const firstKey = Object.keys(errors)[0];
//                     setError(errors[firstKey][0]);
//                 }
//             }
//         } finally {
//             setLoading(false);
//         }
//     };


//     const offices = [
//         { id: 1, city: 'Boston', icon: '/contact/home.png', address1: '185 Alewife Brook Pkwy, Suite 205', address2: 'Cambridge, MA 02138' },
//         { id: 2, city: 'Washington, D.C.', icon: '/contact/washintondc.png', address1: '4250 North Fairfax Drive, Suite 600', address2: 'Arlington, VA 22203' },
//         { id: 3, city: 'Lucerne', icon: '/contact/icon-switzerland.png', address1: 'Platz 10, 6039 Root D4', address2: 'Lucerne, Switzerland' },
//         { id: 4, city: 'Delhi', icon: '/contact/indiagate.png', address1: 'JMD Regent Square, MG Road', address2: 'Gurgaon, Haryana 122002' }
//     ];

//     return (
//         <>
//             <div className='grid grid-cols-12 xl:px-0 px-5 justify-center pt-[50px] sm:pt-[110px] pb-[50px] sm:pb-[110px] items-start max-w-[1200px] mx-auto gap-4 min-h-screen bg-white'>
//                 {/* Left Side */}
//                 <div className='md:col-span-5 col-span-12'>
//                     <div className="mb-8">
//                         <img src='/contact/VIS-map.png' alt="World Map" className="w-full h-auto" />
//                     </div>
//                     <div className="mt-8 sm:text-left text-center">
//                         <h1 className="text-2xl sm:text-4xl lg:text-[34px] font-light text-black mb-6">
//                             Contact Viscadia today!
//                         </h1>
//                         <p className="text-[#63666A] text-[14px] leading-relaxed">
//                             To contact us, please complete this form or send an email to{' '}
//                             <a href="mailto:info@viscadia.com" className="text-[#3452FF] font-light hover:underline">
//                                 info@viscadia.com
//                             </a>.
//                         </p>
//                     </div>
//                 </div>

//                 {/* Right Side - Form */}
//                 <div className='md:col-span-7 col-span-12'>
//                     <div className="max-w-2xl">
//                         {success ? (
//                             <p
//                                 className="
//           text-[14px]
//           text-[#63666A]
//           mt-[5px]
//           mb-[15px]
//           bg-[#DFF0D8]
//           rounded-[var(--border-radius)]
//           pt-3 pb-10
//           p-5
//           font-light
//         "
//                             >
//                                 {success}
//                             </p>
//                         ) : (
//                             <form onSubmit={handleSubmit}>
//                                 {error && <p className='bg-[#f2DEDE] p-5 text-[14px]  text-[#B94A48] font-light'>{error}</p>}

//                                 <div className="grid grid-cols-2 gap-x-4 gap-y-5">
//                                     {/* Name */}
//                                     <div className="col-span-1">
//                                         <input
//                                             type="text"
//                                             name="name"
//                                             placeholder="Name*"
//                                             value={formData.name}
//                                             onChange={handleInputChange}
//                                             className="w-full px-4 py-3 border-2 focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] border-[#717073] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
//                                         />
//                                         {error && <p className='text-[#444444] font-medium pt-3 text-[12px]'>Enter your name.</p>}
//                                     </div>
//                                     {/* Company */}
//                                     <div className="col-span-1">
//                                         <input
//                                             type="text"
//                                             name="company"
//                                             placeholder="Company"
//                                             value={formData.company}
//                                             onChange={handleInputChange}
//                                             className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] bg-white text-gray-800 placeholder-gray-500 text-base"
//                                         />
//                                     </div>
//                                     {/* Email */}
//                                     <div className="col-span-1">
//                                         <input
//                                             type="email"
//                                             name="email"
//                                             placeholder="Email*"
//                                             value={formData.email}
//                                             onChange={handleInputChange}
//                                             className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none  bg-white text-gray-800 placeholder-gray-500 text-base
//                focus:shadow-[0_0_5px_rgba(189,48,43,0.6)]"
//                                         />
//                                         {error && (
//                                             <p className="text-[#444444] font-medium pt-3 text-[12px]">
//                                                 Enter your email address.
//                                             </p>
//                                         )}
//                                     </div>

//                                     {/* Phone */}
//                                     <div className="col-span-1">
//                                         <input
//                                             type="tel"
//                                             name="phone"
//                                             placeholder="Contact Number"
//                                             value={formData.phone}
//                                             onChange={handleInputChange}
//                                             className="w-full px-4 py-3 border-2 border-[#717073] focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
//                                         />
//                                     </div>
//                                     {/* Message */}
//                                     <div className="col-span-2">
//                                         <textarea
//                                             name="message"
//                                             placeholder="Message"
//                                             value={formData.message}
//                                             onChange={handleInputChange}
//                                             rows={8}
//                                             className="w-full px-4 py-3 border-2 focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] border-[#717073]
//                  focus:border-gray-600 focus:outline-none
//                  bg-white text-gray-800 placeholder-gray-500
//                  resize-none text-base"
//                                         />
//                                         {messageError && (
//                                             <p className='text-[#B94A48] font-light pt-2 text-[14px]'>
//                                                 {messageError}
//                                                 Message Error
//                                             </p>
//                                         )}
//                                         {error && (
//                                             <p className="text-[#444444] font-medium pt-3 text-[12px]">
//                                                 Enter your message.
//                                             </p>
//                                         )}
//                                     </div>

//                                     <div className="col-span-2 relative w-max">
//                                         <ReCAPTCHA
//                                             sitekey="6LdoPMwrAAAAAEFunhMnfi4zs_428gNXrY8SpBum"
//                                             onChange={() => setVerified(true)}
//                                         />
//                                         {captchaError && (
//                                             <span className="absolute top-0 left-0 w-[304px] h-[78px] border border-[#BD3028] rounded-md pointer-events-none"></span>
//                                         )}

//                                     </div>


//                                 </div>

//                                 {/* Submit button */}
//                                 <div className="frm_submit justify-end cursor-pointer flex gap-4 md:mt-0 mt-5">
//                                     <button
//                                         className="frm_button_submit cursor-pointer bg-[#BD302B] text-white font-sans text-[20px] px-[30px] py-[10px] rounded-sm frm_final_submit flex items-center justify-center"
//                                         type="submit"
//                                         disabled={loading}
//                                     >
//                                         {loading ? (
//                                             <div role="status" className="flex  px-[20px] items-center justify-center">
//                                                 <svg
//                                                     aria-hidden="true"
//                                                     className="w-6 h-6 spin-slow"
//                                                     viewBox="0 0 100 101"
//                                                     xmlns="http://www.w3.org/2000/svg"
//                                                 >
//                                                     {/* Outer circle transparent */}
//                                                     <path
//                                                         d="M100 50.5908C100 78.2051 77.6142
//                    100.591 50 100.591C22.3858 100.591
//                    0 78.2051 0 50.5908C0 22.9766 22.3858
//                    0.59082 50 0.59082C77.6142 0.59082
//                    100 22.9766 100 50.5908ZM9.08144
//                    50.5908C9.08144 73.1895 27.4013
//                    91.5094 50 91.5094C72.5987 91.5094
//                    90.9186 73.1895 90.9186
//                    50.5908C90.9186 27.9921 72.5987
//                    9.67226 50 9.67226C27.4013
//                    9.67226 9.08144 27.9921 9.08144
//                    50.5908Z"
//                                                         fill="transparent"
//                                                     />
//                                                     {/* Spinning part white */}
//                                                     <path
//                                                         d="M93.9676 39.0409C96.393
//                    38.4038 97.8624 35.9116
//                    97.0079 33.5539C95.2932
//                    28.8227 92.871 24.3692
//                    89.8167 20.348C85.8452
//                    15.1192 80.8826 10.7238
//                    75.2124 7.41289C69.5422
//                    4.10194 63.2754 1.94025
//                    56.7698 1.05124C51.7666
//                    0.367541 46.6976 0.446843
//                    41.7345 1.27873C39.2613
//                    1.69328 37.813 4.19778
//                    38.4501 6.62326C39.0873
//                    9.04874 41.5694 10.4717
//                    44.0505 10.1071C47.8511
//                    9.54855 51.7191 9.52689
//                    55.5402 10.0491C60.8642
//                    10.7766 65.9928 12.5457
//                    70.6331 15.2552C75.2735
//                    17.9648 79.3347 21.5619
//                    82.5849 25.841C84.9175
//                    28.9121 86.7997 32.2913
//                    88.1811 35.8758C89.083
//                    38.2158 91.5421 39.6781
//                    93.9676 39.0409Z"
//                                                         fill="white"
//                                                     />
//                                                 </svg>
//                                             </div>
//                                         ) : (
//                                             "Submit"
//                                         )}

//                                     </button>
//                                 </div>
//                             </form>
//                         )}
//                     </div>
//                 </div>

//             </div >

//             {/* Office Locations */}
//             < div className="bg-[#f1f1f1] py-16" >
//                 <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
//                     {offices.map((office) => (
//                         <div key={office.id} className="flex flex-col items-center justify-between h-40 space-y-2">
//                             <img src={office.icon} alt={office.city} />
//                             <h3 className="text-[24px] text-black font-light">{office.city}</h3>
//                             <div className="flex flex-col">
//                                 <p className="text-[#63666A] text-base font-light">{office.address1}</p>
//                                 <p className="text-[#63666A] text-base font-light">{office.address2}</p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div >
//         </>
//     );
// };

// export default ContactPage;





"use client";
import React, { useState } from 'react';
import axios from 'axios';
import ReCAPTCHA from "react-google-recaptcha";

const ContactPage = () => {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [verified, setVerified] = useState('');
    const [success, setSuccess] = useState('');
    const [captchaError, setCaptchaError] = useState(false);
    const [messageError, setMessageError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError("");
    };


    //     e.preventDefault();

    //     // Check required fields
    //     if (!formData.name || !formData.email || !formData.message || !formData.phone) {
    //         setError("Please correct any issues noted below and resubmit the form.");
    //         setCaptchaError(true); // show red border
    //         return;
    //     }

    //     // Check reCAPTCHA
    //     if (!verified) {
    //         setError("Please complete the reCAPTCHA.");
    //         setCaptchaError(true);
    //         return;
    //     }

    //     // If everything is fine
    //     setCaptchaError(false);
    //     setError("");
    //     setLoading(true);

    //     try {
    //         await axios.post("http://192.168.0.191:4005/api/forms/contact", {
    //             name: formData.name,
    //             email: formData.email,
    //             phone: formData.phone,
    //             company: formData.company,
    //             message: formData.message,
    //             file_urls: "null",
    //         });
    //         setSuccess("Your responses were successfully submitted. Thank you!");
    //         setFormData({ name: "", company: "", email: "", phone: "", message: "" });
    //         setVerified(false);
    //     } catch (err) {
    //         console.error(err);

    //         if (err.response?.data?.errors) {
    //             const errors = err.response.data.errors;

    //             if (errors.message) {
    //                 setMessageError(errors.message[0]);
    //                 setTimeout(() => {
    //                     setMessageError("");
    //                 }, 3000);
    //             } else {
    //                 const firstKey = Object.keys(errors)[0];
    //                 setError(errors[firstKey][0]);
    //             }
    //         }
    //     } finally {
    //         setLoading(false);
    //     }
    // };
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Start loading immediately
        setLoading(true);
        setError("");
        setCaptchaError(false);

        // Small delay so loading animation shows
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Validate required fields
        if (!formData.name || !formData.email || !formData.message || !formData.phone) {
            setError("Please correct any issues noted below and resubmit the form.");
            setCaptchaError(true);
            setLoading(false); // stop loading
            return;
        }

        // Validate reCAPTCHA
        if (!verified) {
            setError("Please complete the reCAPTCHA.");
            setCaptchaError(true);
            setLoading(false); // stop loading
            return;
        }

        // All validations passed → submit form
        try {
            await axios.post("http://192.168.0.191:4005/api/forms/contact", {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                company: formData.company,
                message: formData.message,
                file_urls: "null",
            });

            setSuccess("Your responses were successfully submitted. Thank you!");
            setFormData({ name: "", company: "", email: "", phone: "", message: "" });
            setVerified(false);
        } catch (err) {
            console.error(err);

            if (err.response?.data?.errors) {
                const errors = err.response.data.errors;

                if (errors.message) {
                    setMessageError(errors.message[0]);
                    setTimeout(() => setMessageError(""), 3000);
                } else {
                    const firstKey = Object.keys(errors)[0];
                    setError(errors[firstKey][0]);
                }
            }
        } finally {
            setLoading(false); // stop loading after submission or error
        }
    };


    const offices = [
        { id: 1, city: 'Boston', icon: '/contact/home.png', address1: '185 Alewife Brook Pkwy, Suite 205', address2: 'Cambridge, MA 02138' },
        { id: 2, city: 'Washington, D.C.', icon: '/contact/washintondc.png', address1: '4250 North Fairfax Drive, Suite 600', address2: 'Arlington, VA 22203' },
        { id: 3, city: 'Lucerne', icon: '/contact/icon-switzerland.png', address1: 'Platz 10, 6039 Root D4', address2: 'Lucerne, Switzerland' },
        { id: 4, city: 'Delhi', icon: '/contact/indiagate.png', address1: 'JMD Regent Square, MG Road', address2: 'Gurgaon, Haryana 122002' }
    ];

    return (
        <>
            <div className='grid grid-cols-12 xl:px-0 px-5 justify-center pt-[50px] sm:pt-[110px] pb-[50px] sm:pb-[110px] items-start max-w-[1200px] mx-auto gap-4 min-h-screen bg-white'>
                {/* Left Side */}
                <div className='md:col-span-5 col-span-12'>
                    <div className="mb-8">
                        <img src='/contact/VIS-map.png' alt="World Map" className="w-full h-auto" />
                    </div>
                    <div className="mt-8 sm:text-left text-center">
                        <h1 className="text-2xl sm:text-4xl lg:text-[34px] font-light text-black mb-6">
                            Contact Viscadia today!
                        </h1>
                        <p className="text-[#63666A] text-[14px] leading-relaxed">
                            To contact us, please complete this form or send an email to{' '}
                            <a href="mailto:info@viscadia.com" className="text-[#3452FF] font-light hover:underline">
                                info@viscadia.com
                            </a>.
                        </p>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className='md:col-span-7 col-span-12'>
                    <div className="max-w-2xl">
                        {success ? (
                            <p
                                className="
          text-[14px]
          text-[#63666A]
          mt-[5px]
          mb-[15px]
          bg-[#DFF0D8]
          rounded-[var(--border-radius)]
          pt-3 pb-10
          p-5
          font-light
        "
                            >
                                {success}
                            </p>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                {error && <p className='bg-[#f2DEDE] p-5 text-[14px]  text-[#B94A48] font-light'>{error}</p>}

                                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                                    {/* Name */}
                                    <div className="col-span-1">
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Name*"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border-2 focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] border-[#717073] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
                                        />
                                        {error && <p className='text-[#444444] font-medium pt-3 text-[12px]'>Enter your name.</p>}
                                    </div>
                                    {/* Company */}
                                    <div className="col-span-1">
                                        <input
                                            type="text"
                                            name="company"
                                            placeholder="Company"
                                            value={formData.company}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] bg-white text-gray-800 placeholder-gray-500 text-base"
                                        />
                                    </div>
                                    {/* Email */}
                                    <div className="col-span-1">
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email*"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border-2 border-[#717073] focus:border-gray-600 focus:outline-none  bg-white text-gray-800 placeholder-gray-500 text-base
               focus:shadow-[0_0_5px_rgba(189,48,43,0.6)]"
                                        />
                                        {error && (
                                            <p className="text-[#444444] font-medium pt-3 text-[12px]">
                                                Enter your email address.
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone */}
                                    <div className="col-span-1">
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Contact Number"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border-2 border-[#717073] focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] focus:border-gray-600 focus:outline-none bg-white text-gray-800 placeholder-gray-500 text-base"
                                        />
                                    </div>
                                    {/* Message */}
                                    <div className="col-span-2">
                                        <textarea
                                            name="message"
                                            placeholder="Message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            rows={8}
                                            className="w-full px-4 py-3 border-2 focus:shadow-[0_0_5px_rgba(189,48,43,0.6)] border-[#717073]
                 focus:border-gray-600 focus:outline-none
                 bg-white text-gray-800 placeholder-gray-500
                 resize-none text-base"
                                        />
                                        {messageError && (
                                            <p className='text-[#B94A48] font-light pt-2 text-[14px]'>
                                                {messageError}
                                                Message Error
                                            </p>
                                        )}
                                        {error && (
                                            <p className="text-[#444444] font-medium pt-3 text-[12px]">
                                                Enter your message.
                                            </p>
                                        )}
                                    </div>

                                    <div className="col-span-2 relative w-max">
                                        <ReCAPTCHA
                                            sitekey="6LdoPMwrAAAAAEFunhMnfi4zs_428gNXrY8SpBum"
                                            onChange={() => setVerified(true)}
                                        />
                                        {captchaError && (
                                            <span className="absolute top-0 left-0 w-[304px] h-[78px] border border-[#BD3028] rounded-md pointer-events-none"></span>
                                        )}

                                    </div>


                                </div>

                                {/* Submit button */}
                                <div className="frm_submit justify-end cursor-pointer flex gap-4 md:mt-0 mt-5">
                                    <button
                                        className="frm_button_submit cursor-pointer bg-[#BD302B] text-white font-sans text-[20px] px-[30px] py-[10px] rounded-sm frm_final_submit flex items-center justify-center"
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <div role="status" className="flex  px-[20px] items-center justify-center">
                                                <svg
                                                    aria-hidden="true"
                                                    className="w-6 h-6 spin-slow"
                                                    viewBox="0 0 100 101"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    {/* Outer circle transparent */}
                                                    <path
                                                        d="M100 50.5908C100 78.2051 77.6142
                   100.591 50 100.591C22.3858 100.591
                   0 78.2051 0 50.5908C0 22.9766 22.3858
                   0.59082 50 0.59082C77.6142 0.59082
                   100 22.9766 100 50.5908ZM9.08144
                   50.5908C9.08144 73.1895 27.4013
                   91.5094 50 91.5094C72.5987 91.5094
                   90.9186 73.1895 90.9186
                   50.5908C90.9186 27.9921 72.5987
                   9.67226 50 9.67226C27.4013
                   9.67226 9.08144 27.9921 9.08144
                   50.5908Z"
                                                        fill="transparent"
                                                    />
                                                    {/* Spinning part white */}
                                                    <path
                                                        d="M93.9676 39.0409C96.393
                   38.4038 97.8624 35.9116
                   97.0079 33.5539C95.2932
                   28.8227 92.871 24.3692
                   89.8167 20.348C85.8452
                   15.1192 80.8826 10.7238
                   75.2124 7.41289C69.5422
                   4.10194 63.2754 1.94025
                   56.7698 1.05124C51.7666
                   0.367541 46.6976 0.446843
                   41.7345 1.27873C39.2613
                   1.69328 37.813 4.19778
                   38.4501 6.62326C39.0873
                   9.04874 41.5694 10.4717
                   44.0505 10.1071C47.8511
                   9.54855 51.7191 9.52689
                   55.5402 10.0491C60.8642
                   10.7766 65.9928 12.5457
                   70.6331 15.2552C75.2735
                   17.9648 79.3347 21.5619
                   82.5849 25.841C84.9175
                   28.9121 86.7997 32.2913
                   88.1811 35.8758C89.083
                   38.2158 91.5421 39.6781
                   93.9676 39.0409Z"
                                                        fill="white"
                                                    />
                                                </svg>
                                            </div>
                                        ) : (
                                            "Submit"
                                        )}

                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>

            </div >

            {/* Office Locations */}
            < div className="bg-[#f1f1f1] py-16" >
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {offices.map((office) => (
                        <div key={office.id} className="flex flex-col items-center justify-between h-40 space-y-2">
                            <img src={office.icon} alt={office.city} />
                            <h3 className="text-[24px] text-black font-light">{office.city}</h3>
                            <div className="flex flex-col">
                                <p className="text-[#63666A] text-base font-light">{office.address1}</p>
                                <p className="text-[#63666A] text-base font-light">{office.address2}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div >
        </>
    );
};

export default ContactPage;

