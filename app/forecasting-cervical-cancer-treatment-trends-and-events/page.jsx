<<<<<<< HEAD
// "use client";

// import React, { useState } from "react";
// import Navbar from "../CommonComponent/Navbar";
// import Footer from "../CommonComponent/Footer";

// const Page = () => {
//     const [isPopupOpen, setIsPopupOpen] = useState(false);

//     const togglePopup = () => {
//         setIsPopupOpen(!isPopupOpen);
//     };

//     return (
//         <div className="font-arial">
//             <Navbar />
//             <div
//                 className="hidden md:flex flex-row bg-white bg-no-repeat bg-top-right bg-contain max-w-[1440px] mx-auto xl:bg-[url('https://viscadia.com/wp-content/uploads/2024/01/Frame-25-4.webp')] md:bg-[url('https://viscadia.com/wp-content/uploads/2023/11/Frame-23-2.webp')]"
//             >
//                 <div className="flex flex-col px-5 py-5 md:px-20 md:py-12 xl:px-24 xl:py-12">
//                     <span className="text-[#133D65] font-open-sans font-bold text-2xl md:text-2xl xl:text-4xl">
//                         Forecasting Cervical Cancer: Treatment, Trends, and Events
//                     </span>
//                     <p className="text-[#133D65] font-sans text-sm md:text-sm xl:text-base mt-4">
//                         Cervical cancer continues to impose a significant burden on women, underscoring the importance of widespread awareness regarding prevention, screening, and treatment. Recent advancements show promise in addressing unmet needs. This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.
//                     </p>
//                     <a
//                         href="#webinar_in"
//                         className="hidden md:block mt-4 text-[#163D66] bg-[#F4D35E] font-sans font-semibold text-sm md:text-sm xl:text-[18px] py-2 px-4 text-left w-fit"
//                     >
//                         View Webinar
//                     </a>
//                 </div>
//             </div>

//             <div className="flex flex-col min-h-screen bg-white">
//                 <div className="flex flex-row w-full max-w-[1440px] mx-auto min-h-[400px] sm:min-h-[300px] bg-[#133D6600] bg-[url('https://viscadia.com/wp-content/uploads/2024/01/Frame-13-4-scaled.webp')] bg-no-repeat bg-cover bg-left-top sm:bg-center">
//                     <div className="flex flex-col items-center justify-center w-full p-0">
//                         {/* Heading */}
//                         <h2 className="text-white text-[20px] sm:text-[32px] font-semibold leading-[1em] sm:leading-[35px] text-center mb-6">
//                             KEY TAKEAWAYS:
//                         </h2>
//                         {/* Icon List */}
//                         <ul className="flex flex-col items-start gap-3">
//                             <li className="flex items-start gap-3">
//                                 <img
//                                     src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAhCAYAAAC803lsAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjM0OEM5NTg0NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjM0OEM5NTg1NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MzQ4Qzk1ODI0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MzQ4Qzk1ODM0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5hy2l1AAADSElEQVR42rTYS0hUURzHcV85PpOiEAsrB7PSDLTUEo1aFGQUtsiwNm0ySIiCKDDEsKJcuIlwE7QpsBAzQQwqikrosbDSMqkswh6aiY8s8oV9//S/MA0zd+5V74XPDM49985vzjlz/mcMnpqaCrJxxGEpMpGMxYjCAD6hEy/RjXE7Nw6z2G4Vdqpcfa0P3zGKWCQgBj9xF41q0MobBAfoEemBMuzTT38PN9GKfgzpJ4/EPCxCPoqRhHacQ23AJBLEjzx0YBS1yES4SXtPMdiN9ql/x2W4TNrH+TuxVwO8wXaLb+5LJE7jImL9tNmDR75OFGMMd5A4gxBW7MAI7vsaDglxG/MdDlGg79WC+P/GCZ14hySHQ2zRoX9m9LrnyWqdWFsdDrEZ/WjFMuN142Q6BnHF4RCbMIQXWOJ5Th5kLTmLSaxwMEQuhtEGt/d5eViIt6hHiEMhctCj61KKrzbGmMlR5FCIbPTqh0321y6ExTUbv9BhsgCfQmWQ/SMDTVqPduG9WdFL1ar51eSGUkuOS0XQUFZKdhoaMIZCvA5Uax6iGXNMujcMF3QIKywMxxp8wGdkWBlCeXilEzVQ4xCtGXKUm7RbqSH6kGXSbgEaUWgEka/TDYsTLxQ1Guakj/NuXZ0lxPoA93Lrfcrkb5kjvYiGSyeV2TGJIwjHGUygSs+loF73JbKBehLgXlH6/M2YrF26mZEb9FiYhDL5DiEU5/EHzaiDGwV4bOE+ifrcbUzWUkxgnc31IQJXtXt/aDm3U6cqtOasNuZIlgYpmcZiJZudazo5C2xe+xQPEG0EidUXW/RrajeMbAuX27wmXWtbpXf1PapdnOdw9TXU6FCmeQeRzclH2bJNs1fs9saQ95bDs8Fh7ZUSB0NE6SI24L0L9F7GZa/6GxscClKuH/agryXee7X7gi7P8ZslBzTEJV2hTYMYX+duDZM/CwFkB3hCQzT4+3Xg7+K1+uNqWGuBa5ohpADWaQiZnHPNqq8/CbiOcQ21X18L9OYSOhVVeq1syo8F2oYGW/i3RBFKsVEL5C08193WgBa+CMTrJitH682w/mCvRttM/xtgHFKd87SqbtNf+nKMaBCX7uKCtOo2aeBWq3vKvwIMAJoFSA8ksYNJAAAAAElFTkSuQmCC"
//                                     alt="List Icon"
//                                     className="w-[31px] h-[31px] mt-1"
//                                 />
//                                 <span className="text-white font-sans text-base">Understanding treatment modalities</span>
//                             </li>
//                             <li className="flex items-start gap-3">
//                                 <img
//                                     src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAhCAYAAAC803lsAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjM0OEM5NTg0NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjM0OEM5NTg1NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MzQ4Qzk1ODI0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MzQ4Qzk1ODM0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5hy2l1AAADSElEQVR42rTYS0hUURzHcV85PpOiEAsrB7PSDLTUEo1aFGQUtsiwNm0ySIiCKDDEsKJcuIlwE7QpsBAzQQwqikrosbDSMqkswh6aiY8s8oV9//S/MA0zd+5V74XPDM49985vzjlz/mcMnpqaCrJxxGEpMpGMxYjCAD6hEy/RjXE7Nw6z2G4Vdqpcfa0P3zGKWCQgBj9xF41q0MobBAfoEemBMuzTT38PN9GKfgzpJ4/EPCxCPoqRhHacQ23AJBLEjzx0YBS1yES4SXtPMdiN9ql/x2W4TNrH+TuxVwO8wXaLb+5LJE7jImL9tNmDR75OFGMMd5A4gxBW7MAI7vsaDglxG/MdDlGg79WC+P/GCZ14hySHQ2zRoX9m9LrnyWqdWFsdDrEZ/WjFMuN142Q6BnHF4RCbMIQXWOJ5Th5kLTmLSaxwMEQuhtEGt/d5eViIt6hHiEMhctCj61KKrzbGmMlR5FCIbPTqh0321y6ExTUbv9BhsgCfQmWQ/SMDTVqPduG9WdFL1ar51eSGUkuOS0XQUFZKdhoaMIZCvA5Uax6iGXNMujcMF3QIKywMxxp8wGdkWBlCeXilEzVQ4xCtGXKUm7RbqSH6kGXSbgEaUWgEka/TDYsTLxQ1Guakj/NuXZ0lxPoA93Lrfcrkb5kjvYiGSyeV2TGJIwjHGUygSs+loF73JbKBehLgXlH6/M2YrF26mZEb9FiYhDL5DiEU5/EHzaiDGwV4bOE+ifrcbUzWUkxgnc31IQJXtXt/aDm3U6cqtOasNuZIlgYpmcZiJZudazo5C2xe+xQPEG0EidUXW/RrajeMbAuX27wmXWtbpXf1PapdnOdw9TXU6FCmeQeRzclH2bJNs1fs9saQ95bDs8Fh7ZUSB0NE6SI24L0L9F7GZa/6GxscClKuH/agryXee7X7gi7P8ZslBzTEJV2hTYMYX+duDZM/CwFkB3hCQzT4+3Xg7+K1+uNqWGuBa5ohpADWaQiZnHPNqq8/CbiOcQ21X18L9OYSOhVVeq1syo8F2oYGW/i3RBFKsVEL5C08193WgBa+CMTrJitH682w/mCvRttM/xtgHFKd87SqbtNf+nKMaBCX7uKCtOo2aeBWq3vKvwIMAJoFSA8ksYNJAAAAAElFTkSuQmCC"
//                                     alt="List Icon"
//                                     className="w-[31px] h-[31px] mt-1"
//                                 />
//                                 <span className="text-white font-sans text-base">Reviewing key trends and market events</span>
//                             </li>
//                         </ul>
//                     </div>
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
//                             <img decoding="async" width="651" height="384" src="https://viscadia.com/wp-content/uploads/2024/02/image-73-651x384.webp" class="attachment-large size-large wp-image-23606" alt="" srcset="https://viscadia.com/wp-content/uploads/2024/02/image-73-651x384.webp 651w, https://viscadia.com/wp-content/uploads/2024/02/image-73-652x385.webp 652w, https://viscadia.com/wp-content/uploads/2024/02/image-73-768x453.webp 768w, https://viscadia.com/wp-content/uploads/2024/02/image-73.webp 1059w" sizes="(max-width: 651px) 100vw, 651px" />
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
//                      <div className="flex flex-col md:flex-row justify-center gap-10 max-w-6xl mx-auto">
//                             {/* Leadership Card 1 - Satish K. Kauta */}
//                             <a
//                                 href="/leadership-satish-k-kauta/"
//                                 className="lead flex flex-col w-full group hover:shadow-lg transition-shadow duration-300"
//                             >
//                                 <div className="relative min-h-[250px] overflow-hidden">
//                                     <div
//                                         className="absolute inset-0 bg-cover bg-top"
//                                         style={{
//                                             backgroundImage: `url("https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1-1.webp")`,
//                                         }}
//                                     />
//                                     <div className="absolute inset-0 bg-[#163D66] opacity-80 group-hover:bg-[#163D66C9] transition-all duration-300" />
//                                     <div className="lead_text absolute inset-0 hidden group-hover:flex flex-col justify-between min-h-[250px] p-5 transition-all duration-300">
//                                         <p className="text-white font-roboto font-light text-base">
//                                             Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and Abbvie, Satish also has deep experience in market research, new product planning, and business development.
//                                         </p>
//                                         <p className="text-white font-roboto font-light text-base">
//                                             Click to learn more &gt;
//                                         </p>
//                                     </div>
//                                 </div>
//                                 <div className="flex flex-col gap-2.5 text-center py-2">
//                                     <h4 className="text-[#163D66] font-open-sans font-semibold text-2xl group-hover:text-[#E6BD2D] transition-colors duration-300">
//                                         Satish K. Kauta
//                                     </h4>
//                                     <p className="text-[#163D66] font-open-sans text-base">
//                                         Founder & CEO
//                                     </p>
//                                 </div>
//                             </a>

//                             {/* Leadership Card 2 - Anindya Roy */}
//                             <a
//                                 href="/leadership-anindya-roy/"
//                                 className="lead flex flex-col w-full group hover:shadow-lg transition-shadow duration-300"
//                             >
//                                 <div className="relative min-h-[250px] overflow-hidden">
//                                     <div
//                                         className="absolute inset-0 bg-cover bg-top"
//                                         style={{
//                                             backgroundImage: `url("https://viscadia.com/wp-content/uploads/2023/12/anindya.webp")`,
//                                         }}
//                                     />
//                                     <div className="absolute inset-0 bg-[#163D66] opacity-80 group-hover:bg-[#163D66C9] transition-all duration-300" />
//                                     <div className="lead_text absolute inset-0 hidden group-hover:flex flex-col justify-between min-h-[250px] p-5 transition-all duration-300">
//                                         <p className="text-white font-roboto font-light text-base">
//                                             Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.
//                                         </p>
//                                         <p className="text-white font-roboto font-light text-base">
//                                             Click to learn more &gt;
//                                         </p>
//                                     </div>
//                                 </div>
//                                 <div className="flex flex-col gap-2.5 text-center py-2">
//                                     <h4 className="text-[#163D66] font-open-sans font-semibold text-2xl group-hover:text-[#E6BD2D] transition-colors duration-300">
//                                         Anindya Roy
//                                     </h4>
//                                     <p className="text-[#163D66] font-open-sans text-base">
//                                         Principal
//                                     </p>
//                                 </div>
//                             </a>
//                         </div>
//                     </div>
//                 {/* </div>
//             </div> */}
//             <Footer />
//         </div>
//     );
// };

// export default Page;
=======
"use client";
import axios from "axios";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { API_ENDPOINTS } from "@/endpoint";
const page = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [Add, setAdd] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let errorMsg = "";

    if (!value.trim()) {
      errorMsg = "This field is required.";
    } else {
      if (name === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errorMsg = "Enter a valid email address.";
        }
      }
      if (name === "phoneNumber") {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value)) {
          errorMsg = "Enter a valid 10-digit phone number.";
        }
      }
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    Object.keys(formData).forEach((field) =>
      validateField(field, formData[field])
    );
    if (!formData.firstName || !formData.lastName || !formData.email) {
      console.log("Required fields missing");
      return;
    }
    if (Object.values(errors).some((err) => err)) return;

    setLoading(true);
    try {
      const response = await axios.post(
        "https://api.viscadia.com/api/forms/common-form/webinar",
        {
          ...formData,
        }
      );
      setAdd(response.data);
      toast.success("Form submitted successfully!");
      setIsOpen(false);
      setIsConfirmationOpen(true);
    } catch (err) {
      console.error(
        "Submission error:",
        err?.response?.data || err.message || err
      );
      toast.error("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const webinars = [
    {
      id: 4,
      title: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
      slug: "forecasting-cervical-cancer-treatment-trends-and-events",
      bgimageone: "/webinars/webinar-nurse.png",
      titlethree:
        "Cervical cancer continues to impose a significant burden on women, underscoring the importance of widespread awareness regarding prevention, screening, and treatment. Recent advancements show promise in addressing unmet needs. This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.",
      buttonview: "View Webinar",

      about: {
        title: "KEY TAKEAWAYS:",
        points: [
          "Understanding treatment modalities​",
          "Reviewing key trends and market events​",
        ],
        image: "/webinars/Frame-scaled.webp",
      },
      forecasting: [
        { header: "Speaker" },

        {
          id: 1,
          image: "/casestudies/SKK-LinkedIn-1-1.webp",
          name: "Satish K. Kauta",
          role: "Founder & CEO",
          description:
            "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and Abbvie, Satish also has deep experience in market research, new product planning, and business development.",
          click: "Click to learn more >",
          link: "/leadership-satish-k-kauta",
        },
        {
          id: 2,
          image: "/casestudies/anindya.webp",
          name: "Anindya Roy",
          role: "Principal",
          description:
            "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
          click: "Click to learn more >",
          link: "/leadership-anindya-roy",
        },
      ],
      webinarVideo: {
        text: "Webinar Video",
        image: "/webinars/image-73.webp",
        alt: "Cover image for vaccine forecasting webinar",
      },
    },
  ];
  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" }); // smooth scroll
  };
  const slugify = (text) =>
    text
      .toString()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");

  return (
    <div>
      {webinars.map((webinar, index) => (
        <div key={webinar.id || index}>
          <div className="flex mt-20 flex-col-reverse md:grid md:grid-cols-12 ">
            {/* Text Content Section */}
            <div className="col-span-6 ">
              <div className="forecastingwebinar space-y-6  max-w-[610px] text-black font-light">
                <h2 className="text-2xl xl:text-[41px] sm:mt-0 mt-7 mb-4 xl:leading-[2.75rem]">
                  Forecasting Cervical Cancer: Treatment, Trends, and Events
                </h2>
                <p className="text-base text-[#63666A] leading-tight">
                  Cervical cancer continues to impose a significant burden on
                  women, underscoring the importance of widespread awareness
                  regarding prevention, screening, and treatment. Recent
                  advancements show promise in addressing unmet needs. This
                  webinar aims to increase awareness of the changing landscape
                  in cervical cancer treatment, focusing on predicting the
                  impact of key trends and events on product adoption.
                </p>
                <button
                  onClick={scrollToForm}
                  className="mt-6  cursor-pointer bg-[#BD302B] text-white font-sans font-light text-[18px] px-[23px] py-[7px] hover:bg-[#CF2E2E] transition-colors"
                  type="button"
                >
                  View Webinar
                </button>
              </div>
            </div>

            {/* Image Section */}

            <div className="col-span-6 flex items-center justify-end">
              <img
                src={webinars[0].bgimageone}
                alt={webinars[0].title}
                className="w-full sm:border-none border-2 border-gray-200 h-[300px] sm:h-[400px] xl:h-[480px]"
              />
            </div>
          </div>

          <div className="font-sans text-[#2e2e2e]">
            <section
              key={webinar.id}
              className="relative sm:min-h-[350px] h-[280px] bg-white bg-cover bg-no-repeat bg-right-top sm:bg-left-top flex items-center"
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
                className="w-[731px] sm:px-0 px-10 h-[200px] sm:h-[481px] mx-auto cursor-pointer"
                alt={webinar.webinarVideo.alt}
                onClick={() => setIsOpen(true)}
              />
            ) : null}

            {isOpen && (
              <div className="w-full h-full fixed top-0 left-0 z-50 flex justify-center items-center ">
                <div className="h-[600px] max-h-[96vh] overflow-y-auto scrollbar-hide relative w-[90%] max-w-[560px] bg-white shadow-lg rounded-lg p-4 sm:p-8 flex flex-col items-center mx-4">
                  <style jsx>{`
                    .scrollbar-hide {
                      -ms-overflow-style: none;
                      scrollbar-width: none;
                    }
                    .scrollbar-hide::-webkit-scrollbar {
                      display: none;
                    }
                  `}</style>
                  <i
                    onClick={() => setIsOpen(false)}
                    className="ri-close-line absolute top-0 right-0 bg-black text-md text-white h-[25px] m-2 cursor-pointer w-[25px] flex justify-center items-center rounded-full"
                  ></i>

                  <form
                    className="w-full px-2 sm:px-6 space-y-4 sm:space-y-6 mt-4"
                    onSubmit={handleSubmit}
                  >
                    <p className="text-center text-[#BD302B] max-w-[400px] mx-auto text-[16px] sm:text-[20px] md:text-[32px] font-light">
                      To watch the video, please submit the form below:
                    </p>
                    <div className="mx-auto">
                      {/* Name */}
                      <div className="gap-3">
                        <label className="block text-left text-black font-medium mb-1">
                          Name <span className="text-red-600">*</span>
                        </label>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                          {/* First Name */}
                          <div className="w-full">
                            <input
                              type="text"
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleChange}
                              onBlur={(e) =>
                                validateField(e.target.name, e.target.value)
                              }
                              className={`w-full border px-3 py-2 focus:outline-none ${
                                errors.firstName
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            <div className="flex justify-start">
                              <span className="text-gray-500 mt-1 text-sm">
                                First
                              </span>
                            </div>
                            {errors.firstName && (
                              <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
                                <img
                                  src="/webinars/caution.png"
                                  alt="error"
                                  className=""
                                />
                                <p className="pt-1"> {errors.firstName}</p>
                              </div>
                            )}
                          </div>

                          {/* Last Name */}
                          <div className="w-full">
                            <input
                              type="text"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleChange}
                              onBlur={(e) =>
                                validateField(e.target.name, e.target.value)
                              }
                              className={`w-full border px-3 py-2 focus:outline-none ${
                                errors.lastName
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            <div className="flex mt-1 justify-start">
                              <span className="text-gray-500 text-sm">
                                Last
                              </span>
                            </div>

                            {errors.lastName && (
                              <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
                                <img
                                  src="/webinars/caution.png"
                                  alt="error"
                                  className=""
                                />
                                <p className="pt-1"> {errors.lastName}</p>
                              </div>
                            )}
                          </div>
                        </div>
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
                        onBlur={(e) =>
                          validateField(e.target.name, e.target.value)
                        }
                        className={`w-full border px-3 py-2 focus:outline-none ${
                          errors.email ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                      {errors.email && (
                        <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
                          <img
                            src="/webinars/caution.png"
                            alt="error"
                            className=""
                          />
                          <p className="pt-1">{errors.email}</p>
                        </div>
                      )}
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
                        onBlur={(e) =>
                          validateField(e.target.name, e.target.value)
                        }
                        className={`w-full border px-3 py-2 focus:outline-none ${
                          errors.company ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                      {errors.company && (
                        <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
                          <img
                            src="/webinars/caution.png"
                            alt="error"
                            className=""
                          />
                          <p className="pt-1"> {errors.company}</p>
                        </div>
                      )}
                    </div>

                    {/* Telephone */}
                    <div className="text-left">
                      <label className="block text-black font-medium mb-1">
                        Telephone <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        onBlur={(e) =>
                          validateField(e.target.name, e.target.value)
                        }
                        className={`w-full border px-3 py-2 focus:outline-none ${
                          errors.phoneNumber
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                      />
                      {errors.phoneNumber && (
                        <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
                          <img
                            src="/webinars/caution.png"
                            alt="error"
                            className=""
                          />
                          <p className="pt-1"> {errors.phoneNumber}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-center">
                      <button
                        type="submit"
                        className="bg-[#BD302B] text-white px-8 py-2 rounded hover:bg-[#972622] transition duration-300 flex items-center justify-center"
                        disabled={loading}
                      >
                        {loading ? (
                          <svg
                            aria-hidden="true"
                            className="w-5 h-5 spin-slow"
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
                        ) : (
                          "Submit"
                        )}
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

            <div className="flex flex-wrap px-3 sm:px-0 justify-center gap-10 mb-2 sm:mb-48">
              {webinar.forecasting
                ?.filter((person) => person.id)
                .map((person) =>
                  person.link ? (
                    <Link key={person.id} href={person.link}>
                      <div className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-pointer">
                        <div className="relative w-full h-[260px] group overflow-hidden">
                          <img
                            src={person.image}
                            alt={person.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-[#BD302BB3] bg-opacity-70 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
                            <p className="text-[14px] leading-4">
                              {person.description}
                            </p>
                            {person.click && (
                              <span className="mt-4 text-[14px]">
                                {person.click}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="mt-2 text-center">
                          <h2 className="text-[#BD302B] font-roboto text-[20px] font-normal hover:text-[#E6BD2D]">
                            {person.name}
                          </h2>
                          <p className="text-black text-[14px] px-1 font-light">
                            {person.role}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div
                      key={person.id}
                      className="flex pb-3 hover:shadow-[0px_3px_6px_2px_rgba(0,_0,_0,_0.1)] flex-col items-center cursor-default"
                    >
                      <div className="relative w-full h-[260px] group overflow-hidden">
                        <img
                          src={person.image}
                          alt={person.name}
                          className="w-full h-full object-cover"
                        />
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
                  )
                )}
            </div>
          </div>
        </div>
      ))}

      {isConfirmationOpen && (
        <div className="h-full w-full fixed top-0 left-0 bg-[#00000080] z-50 flex justify-center items-center">
          <div className="relative w-[560px] bg-white shadow-lg rounded-lg p-8 flex flex-col items-center">
            <i
              onClick={() => setIsConfirmationOpen(false)}
              className="ri-close-line absolute top-0 right-0 bg-black text-md text-white h-[25px] m-2 cursor-pointer w-[25px] flex justify-center items-center rounded-full"
            ></i>
            <h2
              className="text-[#bd302b] mb-2 text-center font-light text-[32px] leading-[39px] font-roboto"
              style={{ textShadow: "0px 0px 0px rgba(2, 2, 2, 0.23)" }}
            >
              To watch the video, please <br /> submit the form below:
            </h2>

            <div className="bg-[#e0ffc7] border border-[#b4d39b] w-[500px] p-6 mx-auto flex flex-col items-center">
              <p className="text-[#63666A] text-base font-light mb-4 text-center">
                Thank you for submitting.
              </p>
              <a
                href="https://www.youtube.com/embed/6hqXFnFt1CQ?si=7f04cUrOW3SUQoF2"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#BD302B] text-white px-6 py-2 rounded  transition duration-300"
              >
                Please click here to watch webinar
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
>>>>>>> 9b05e43e57ec0c4eb1b0c1ace5848bf1fa11f8e6
