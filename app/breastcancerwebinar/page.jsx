// "use client";

// import React, { useState } from "react";
// import Navbar from "../CommonComponent/Navbar";
// import Footer from "../CommonComponent/Footer";

// const Page = () => {
//     const [isPopupOpen, setIsPopupOpen] = useState(false);

//     const togglePopup = () => {
//         setIsPopupOpen(!isPopupOpen);
//     };

//     const iconSvg = (
//         <svg
//             xmlns="http://www.w3.org/2000/svg"
//             xmlnsXlink="http://www.w3.org/1999/xlink"
//             width="34"
//             height="33"
//             viewBox="0 0 34 33"
//             fill="none"
//         >
//             <rect width="34" height="33" fill="url(#pattern0)" />
//             <defs>
//                 <pattern
//                     id="pattern0"
//                     patternContentUnits="objectBoundingBox"
//                     width="1"
//                     height="1"
//                 >
//                     <use
//                         xlinkHref="#image0_204_905"
//                         transform="scale(0.0294118 0.030303)"
//                     />
//                 </pattern>
//                 <image
//                     id="image0_204_905"
//                     width="34"
//                     height="33"
//                     xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAhCAYAAAC803lsAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjM0OEM5NTg0NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjM0OEM5NTg1NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MzQ4Qzk1ODI0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MzQ4Qzk1ODM0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5hy2l1AAADSElEQVR42rTYS0hUURzHcV85PpOiEAsrB7PSDLTUEo1aFGQUtsiwNm0ySIiCKDDEsKJcuIlwE7QpsBAzQQwqikrosbDSMqkswh6aiY8s8oV9//S/MA0zd+5V74XPDM49985vzjlz/mcMnpqaCrJxxGEpMpGMxYjCAD6hEy/RjXE7Nw6z2G4Vdqpcfa0P3zGKWCQgBj9xF41q0MobBAfoEemBMuzTT38PN9GKfgzpJ4/EPCxCPoqRhHacQ23AJBLEjzx0YBS1yES4SXtPMdiN9ql/x2W4TNrH+TuxVwO8wXaLb+5LJE7jImL9tNmDR75OFGMMd5A4gxBW7MAI7vsaDglxG/MdDlGg79WC+P/GCZ14hySHQ2zRoX9m9LrnyWqdWFsdDrEZ/WjFMuN142Q6BnHF4RCbMIQXWOJ5Th5kLTmLSaxwMEQuhtEGt/d5eViIt6hHiEMhctCj61KKrzbGmMlR5FCIbPTqh0321y6ExTUbv9BhsgCfQmWQ/SMDTVqPduG9WdFL1ar51eSGUkuOS0XQUFZKdhoaMIZCvA5Uax6iGXNMujcMF3QIKywMxxp8wGdkWBlCeXilEzVQ4xCtGXKUm7RbqSH6kGXSbgEaUWgEka/TDYsTLxQ1Guakj/NuXZ0lxPoA93Lrfcrkb5kjvYiGSyeV2TGJIwjHGUygSs+loF73JbKBehLgXlH6/M2YrF26mZEb9FiYhDL5DiEU5/EHzaiDGwV4bOE+ifrcbUzWUkxgnc31IQJXtXt/aDm3U6cqtOasNuZIlgYpmcZiJZudazo5C2xe+xQPEG0EidUXW/RrajeMbAuX27wmXWtbpXf1PapdnOdw9TXU6FCmeQeRzclH2bJNs1fs9saQ95bDs8Fh7ZUSB0NE6SI24L0L9F7GZa/6GxscClKuH/agryXee7X7gi7P8ZslBzTEJV2hTYMYX+duDZM/CwFkB3hCQzT4+3Xg7+K1+uNqWGuBa5ohpADWaQiZnHPNqq8/CbiOcQ21X18L9OYSOhVVeq1syo8F2oYGW/i3RBFKsVEL5C08193WgBa+CMTrJitH682w/mCvRttM/xtgHFKd87SqbtNf+nKMaBCX7uKCtOo2aeBWq3vKvwIMAJoFSA8ksYNJAAAAAElFTkSuQmCC"
//                 />
//             </defs>
//         </svg>
//     );

//     return (
//         <div className="font-arial">
//             <Navbar />
//             <div
//                 className="hidden md:flex flex-row bg-white bg-no-repeat bg-top-right bg-contain max-w-[1440px] mx-auto mix-blend-screen"
//                 style={{
//                     backgroundImage:
//                         "url('https://viscadia.com/wp-content/uploads/2022/10/banner-image.png')",
//                 }}
//             >
//                 <div className="flex flex-col px-5 py-5 md:px-20 md:py-12 gap-2.5 xl:max-w-[100%]">
//                     <span className="text-[#133D65] font-open-sans font-bold text-2xl md:text-2xl xl:text-[40px]">
//                         Key patient flow constructs in BREAST CANCER
//                     </span>
//                     <span className="text-[#252424] font-open-sans font-semibold text-lg md:text-lg xl:text-[26px]">
//                         FORECAST MODELING
//                     </span>
//                     <div className="text-[#133D65] font-sans text-sm md:text-sm xl:text-base mt-4">
//                         <p>Breast Cancer is a complex disease. There are several disease types and subtypes making every patient’s journey unique.</p>
//                         <p>It is critical to design a patient flow model that is comprehensive, dynamic, and clear.</p>
//                     </div>
//                     <a
//                         href="#webinar_in"
//                         className="hidden md:block mt-4 text-[#163D66] bg-[#F4D35E] font-sans font-semibold text-sm md:text-sm xl:text-[18px] py-2 px-4 text-left w-fit md:text-left text-center"
//                     >
//                         View Webinar
//                     </a>
//                 </div>
//             </div>

//             <div
//                 className="flex flex-row min-h-[400px] bg-transparent bg-no-repeat bg-top-left bg-cover max-w-[1440px] mx-auto md:bg-center md:min-h-[0px] py-5 px-5 md:py-10 md:px-5"
//                 style={{
//                     backgroundImage:
//                         "url('https://viscadia.com/wp-content/uploads/2022/10/section2.png')",
//                 }}
//             >
//                 <div className="flex flex-col justify-center w-full">
//                     <h2 className="text-white text-xl md:text-2xl xl:text-[32px] font-semibold leading-[20px] md:leading-[35px] text-center mb-4">
//                         KEY POINTS DISCUSSED:
//                     </h2>
//                     <ul className="flex flex-col gap-2.5 mx-auto max-w-[600px]">
//                         <li className="flex items-start gap-2">
//                             <span className="w-[34px] h-[33px] mt-1">{iconSvg}</span>
//                             <span className="text-white font-sans text-sm md:text-sm xl:text-base">
//                                 Breast Cancer treatment journey
//                             </span>
//                         </li>
//                         <li className="flex items-start gap-2">
//                             <span className="w-[34px] h-[33px] mt-1">{iconSvg}</span>
//                             <span className="text-white font-sans text-sm md:text-sm xl:text-base">
//                                 Key patient flow model design constructs
//                             </span>
//                         </li>
//                         <li className="flex items-start gap-2">
//                             <span className="w-[34px] h-[33px] mt-1">{iconSvg}</span>
//                             <span className="text-white font-sans text-sm md:text-sm xl:text-base">
//                                 Identification of risk within Breast Cancer commercial assessments
//                             </span>
//                         </li>
//                     </ul>
//                 </div>
//             </div>

//             <div className="flex flex-col mb-10 transition-all duration-300">
//                 <div className="flex flex-col items-center">
//                     <div id="webinar_in"></div>
//                     <h2 className="text-[#133D65] font-['Inter'] text-[38px] font-semibold mt-[35px] mb-[15px] max-[767px]:text-[24px]">
//                         Webinar Video
//                     </h2>
//                     <div className="font-sans">
//                         {/* Image Section */}
//                         <div className="cursor-pointer max-w-[681px] mx-auto" onClick={togglePopup}>
//                             <img decoding="async" width="509" height="384" src="https://viscadia.com/wp-content/uploads/2023/08/Group-82-2.png" class="attachment-large size-large wp-image-16468" alt="" srcset="https://viscadia.com/wp-content/uploads/2023/08/Group-82-2.png 898w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-2-300x226.png 300w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-2-768x579.png 768w" sizes="(max-width: 509px) 100vw, 509px" />
//                         </div>

//                         {/* Popup Container */}
//                         {isPopupOpen && (
//                             <div className="pum-overlay fixed inset-0 bg-white/0 z-[1999999999] flex items-center justify-center transition-opacity duration-150">
//                                 <div
//                                     id="popmake-30113"
//                                     className="pum-container bg-white p-[50px] rounded-[7px] shadow-[0_0_30px_0_rgba(2,2,2,1)] max-w-[40%] w-[95%] relative mx-auto"
//                                     style={{ top: '4px' }}
//                                 >
//                                     {/* Popup Title */}
//                                     <div
//                                         id="pum_popup_title_30113"
//                                         className="pum-title text-[#bd302b] text-center font-['Roboto'] font-light text-[32px] leading-[39px] mb-[0.5em]"
//                                     >
//                                         To watch the video, please submit the form below:
//                                     </div>

//                                     {/* Popup Content */}
//                                     <div className="pum-content text-[#63666a] font-['Roboto'] font-extralight">
//                                         <div className="wpforms-container w-full">
//                                             <form
//                                                 id="wpforms-form-30109"
//                                                 className="wpforms-validate w-full"
//                                                 noValidate
//                                             >
//                                                 <div className="wpforms-field-container">
//                                                     {/* Name Field */}
//                                                     <div
//                                                         id="wpforms-30109-field_0-container"
//                                                         className="wpforms-field mb-[1em]"
//                                                     >
//                                                         <fieldset>
//                                                             <legend className="wpforms-field-label font-bold">
//                                                                 Name <span className="wpforms-required-label text-[#bd302b]">*</span>
//                                                             </legend>
//                                                             <div className="wpforms-field-row flex flex-wrap gap-4">
//                                                                 <div className="wpforms-field-row-block w-[calc(50%-0.5rem)]">
//                                                                     <input
//                                                                         type="text"
//                                                                         id="wpforms-30109-field_0"
//                                                                         className="wpforms-field-name-first w-full p-[10px_8px] bg-[#f8f7f7] text-[14px] border border-[#6D6D6D]"
//                                                                         name="wpforms[fields][0][first]"
//                                                                         required
//                                                                     />
//                                                                     <label
//                                                                         htmlFor="wpforms-30109-field_0"
//                                                                         className="wpforms-field-sublabel block mt-1 text-[14px] font-bold"
//                                                                     >
//                                                                         First
//                                                                     </label>
//                                                                 </div>
//                                                                 <div className="wpforms-field-row-block w-[calc(50%-0.5rem)]">
//                                                                     <input
//                                                                         type="text"
//                                                                         id="wpforms-30109-field_0-last"
//                                                                         className="wpforms-field-name-last w-full p-[10px_8px] bg-[#f8f7f7] text-[14px] border border-[#6D6D6D]"
//                                                                         name="wpforms[fields][0][last]"
//                                                                         required
//                                                                     />
//                                                                     <label
//                                                                         htmlFor="wpforms-30109-field_0-last"
//                                                                         className="wpforms-field-sublabel block mt-1 text-[14px] font-bold"
//                                                                     >
//                                                                         Last
//                                                                     </label>
//                                                                 </div>
//                                                             </div>
//                                                         </fieldset>
//                                                     </div>

//                                                     {/* Work Email Field */}
//                                                     <div
//                                                         id="wpforms-30109-field_1-container"
//                                                         className="wpforms-field mb-[1em]"
//                                                     >
//                                                         <label
//                                                             className="wpforms-field-label font-bold"
//                                                             htmlFor="wpforms-30109-field_1"
//                                                         >
//                                                             Work Email <span className="wpforms-required-label text-[#bd302b]">*</span>
//                                                         </label>
//                                                         <input
//                                                             type="email"
//                                                             id="wpforms-30109-field_1"
//                                                             className="w-full p-[10px_8px] bg-[#f8f7f7] text-[14px] border border-[#6D6D6D]"
//                                                             name="wpforms[fields][1]"
//                                                             spellCheck="false"
//                                                             required
//                                                         />
//                                                     </div>

//                                                     {/* Company Name Field */}
//                                                     <div
//                                                         id="wpforms-30109-field_8-container"
//                                                         className="wpforms-field mb-[1em]"
//                                                     >
//                                                         <label
//                                                             className="wpforms-field-label font-bold"
//                                                             htmlFor="wpforms-30109-field_8"
//                                                         >
//                                                             Company Name <span className="wpforms-required-label text-[#bd302b]">*</span>
//                                                         </label>
//                                                         <input
//                                                             type="text"
//                                                             id="wpforms-30109-field_8"
//                                                             className="w-full p-[10px_8px] bg-[#f8f7f7] text-[14px] border border-[#6D6D6D]"
//                                                             name="wpforms[fields][8]"
//                                                             required
//                                                         />
//                                                     </div>

//                                                     {/* Telephone Field */}
//                                                     <div
//                                                         id="wpforms-30109-field_6-container"
//                                                         className="wpforms-field mb-[1em]"
//                                                     >
//                                                         <label
//                                                             className="wpforms-field-label font-bold"
//                                                             htmlFor="wpforms-30109-field_6"
//                                                         >
//                                                             Telephone <span className="wpforms-required-label text-[#bd302b]">*</span>
//                                                         </label>
//                                                         <input
//                                                             type="number"
//                                                             id="wpforms-30109-field_6"
//                                                             className="w-full p-[10px_8px] bg-[#f8f7f7] text-[14px] border border-[#6D6D6D]"
//                                                             name="wpforms[fields][6]"
//                                                             step="any"
//                                                             required
//                                                         />
//                                                     </div>
//                                                 </div>

//                                                 {/* Hidden Fields */}
//                                                 <div className="wpforms-recaptcha-container">
//                                                     <input type="hidden" name="wpforms[recaptcha]" value="" />
//                                                 </div>
//                                                 <div className="wpforms-submit-container">
//                                                     <input type="hidden" name="wpforms[id]" value="30109" />
//                                                     <input
//                                                         type="hidden"
//                                                         name="page_title"
//                                                         value="The Devil is in the Details – A Checklist for Developing Successful EU Pharma and MedTech Forecasts"
//                                                     />
//                                                     <input
//                                                         type="hidden"
//                                                         name="page_url"
//                                                         value="https://viscadia.com/developing_successful_eu_pharma_and_medtech_forecasts/"
//                                                     />
//                                                     <input
//                                                         type="hidden"
//                                                         name="url_referer"
//                                                         value="https://viscadia.com/webinars/"
//                                                     />
//                                                     <input type="hidden" name="page_id" value="29449" />
//                                                     <input type="hidden" name="wpforms[post_id]" value="29449" />
//                                                     <button
//                                                         type="submit"
//                                                         name="wpforms[submit]"
//                                                         id="wpforms-submit-30109"
//                                                         className="wpforms-submit webinar-submit-btn bg-[#BD302B] text-white text-[18px] font-medium py-[10px] px-[5px] mt-[10px] w-full hover:bg-[#8b0e0a] cursor-pointer"
//                                                     >
//                                                         Submit
//                                                     </button>
//                                                 </div>
//                                                 <input type="hidden" name="pum_form_popup_id" value="30113" />
//                                             </form>
//                                         </div>
//                                     </div>

//                                     {/* Close Button */}
//                                     <button
//                                         type="button"
//                                         className="pum-close absolute h-[26px] w-[26px] right-[-13px] top-[-13px] text-white font-['Arial'] font-extralight text-[19px] leading-[24px] border-2 border-white rounded-full shadow-[0_0_15px_1px_rgba(2,2,2,0.75)] bg-black flex items-center justify-center"
//                                         aria-label="Close"
//                                         onClick={togglePopup}
//                                     >
//                                         ×
//                                     </button>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//             <div className="bg-white py-10 px-6 md:px-24 lg:px-48">
//                 {/* Speakers Heading */}
//                 <div className="text-center mb-10">
//                     <h2 className="text-[#133D65] font-['Open_Sans'] text-3xl md:text-4xl font-semibold">
//                         Speakers
//                     </h2>
//                 </div>

//                 {/* Speaker Cards Container */}
//                 {/* <div className="bg-white">
//                     <div className="flex flex-col items-center px-4 sm:px-20 py-12 md:py-16"> */}
//                 <div className="">
//                     <div className="flex flex-row flex-nowrap justify-center gap-10">
//                         {/* Satish K. Kauta Card */}
//                         <a ascend
//                             href="/leadership-satish-k-kauta/"
//                             className="lead flex flex-col w-[100%] group relative"
//                         >
//                             <div
//                                 className="flex min-h-[250px] bg-cover bg-no-repeat bg-top overflow-hidden"
//                                 style={{
//                                     backgroundImage:
//                                         "url('https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1-1.webp')",
//                                 }}
//                             >
//                                 <div className="lead_text hidden group-hover:flex flex-col min-h-[250px] justify-between bg-[#163D66C9] p-5 animate-fadeIn">
//                                     <p className="text-white font-['Roboto'] font-light text-sm md:text-sm xl:text-base">
//                                         Satish is the Founder and CEO of Viscadia, with a career spanning
//                                         more than 25 years in the life sciences industry. Having held
//                                         forecasting leadership roles in global life science companies such
//                                         as Pfizer and Abbvie, Satish also has deep experience in market
//                                         research, new product planning, and business development.
//                                     </p>
//                                     <p className="text-white font-['Roboto'] font-light text-sm md:text-sm xl:text-base">
//                                         Click to learn more &gt;
//                                     </p>
//                                 </div>
//                             </div>
//                             <div className="flex flex-col gap-2.5 pt-2.5">
//                                 <h4 className="text-[#163D66] text-center font-sans font-normal text-base md:text-base xl:text-lg group-hover:text-[#E6BD2D]">
//                                     Satish K. Kauta
//                                 </h4>
//                                 <p className="text-[#163D66] text-center font-sans font-normal text-sm md:text-sm xl:text-base">
//                                     Founder &amp; CEO
//                                 </p>
//                             </div>
//                         </a>

//                         {/* Shruti Gupta Card */}
//                         <a
//                             href="/leadership-shruti-gupta/"
//                             className="lead flex flex-col w-[100%] group relative"
//                         >
//                             <div
//                                 className="flex min-h-[250px] bg-cover bg-no-repeat bg-top overflow-hidden"
//                                 style={{
//                                     backgroundImage:
//                                         "url('https://viscadia.com/wp-content/uploads/2019/02/Shruti-Gupta_WEB_large.jpg')",
//                                 }}
//                             >
//                                 <div className="lead_text hidden group-hover:flex flex-col min-h-[250px] justify-between bg-[#163D66C9] p-5 animate-fadeIn">
//                                     <p className="text-white font-['Roboto'] font-light text-sm md:text-sm xl:text-base">
//                                         Shruti leads forecasting and commercial assessment teams in our
//                                         New Delhi, India office. She has more than 13 years of analytical
//                                         consulting experience for the pharmaceutical and biotech industry.
//                                     </p>
//                                     <p className="text-white font-['Roboto'] font-light text-sm md:text-sm xl:text-base">
//                                         Click to learn more &gt;
//                                     </p>
//                                 </div>
//                             </div>
//                             <div className="flex flex-col gap-2.5 pt-2.5">
//                                 <h4 className="text-[#163D66] text-center font-sans font-normal text-base md:text-base xl:text-lg group-hover:text-[#E6BD2D]">
//                                     Shruti Gupta
//                                 </h4>
//                                 <p className="text-[#163D66] text-center font-sans font-normal text-sm md:text-sm xl:text-base">
//                                     Director, Viscadia India
//                                 </p>
//                             </div>
//                         </a>

//                         {/* Anindya Roy Card */}
//                         <a
//                             href="/leadership-anindya-roy/"
//                             className="lead flex flex-col w-[100%] group relative"
//                         >
//                             <div
//                                 className="flex min-h-[250px] bg-cover bg-no-repeat bg-top overflow-hidden"
//                                 style={{
//                                     backgroundImage:
//                                         "url('https://viscadia.com/wp-content/uploads/2023/07/Anindya-Roy_WEB_large-398x238-1.webp')",
//                                 }}
//                             >
//                                 <div className="lead_text hidden group-hover:flex flex-col min-h-[250px] justify-between bg-[#163D66C9] p-5 animate-fadeIn">
//                                     <p className="text-white font-['Roboto'] font-light text-sm md:text-sm xl:text-base">
//                                         Anindya leads the forecasting and business strategy team in our
//                                         Cambridge office. He has more than 15 years of analytical
//                                         consulting experience for the pharmaceutical and biotechnology
//                                         industry.
//                                     </p>
//                                     <p className="text-white font-['Roboto'] font-light text-sm md:text-sm xl:text-base">
//                                         Click to learn more &gt;
//                                     </p>
//                                 </div>
//                             </div>
//                             <div className="flex flex-col gap-2.5 pt-2.5">
//                                 <h4 className="text-[#163D66] text-center font-sans font-normal text-base md:text-base xl:text-lg group-hover:text-[#E6BD2D]">
//                                     Anindya Roy
//                                 </h4>
//                                 <p className="text-[#163D66] text-center font-sans font-normal text-sm md:text-sm xl:text-base">
//                                     Principal
//                                 </p>
//                             </div>
//                         </a>
//                     </div>
//                 </div>
//             </div>
//             {/* </div>
//             </div> */}
//             {/* </div>
//             </div> */}
//             <Footer />
//         </div>
//     );
// };

// export default Page;
