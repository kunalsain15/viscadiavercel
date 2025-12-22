// "use client";

// import React, { useState } from "react";
// import Navbar from "../CommonComponent/Navbar";
// import Footer from "../CommonComponent/Footer";

// const Page = () => {
//     const [isPopupOpen, setIsPopupOpen] = useState(false);

//     const togglePopup = () => {
//         setIsPopupOpen(!isPopupOpen);
//     };
//     const webinars = [
//         {
//             id: 1,
//             image: 'https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-557x384.png',
//             srcset: 'https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-557x384.png 557w, https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-558x385.png 558w, https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-768x530.png 768w, https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307.png 790w',
//             sizes: '(max-width: 557px) 100vw, 557px',
//             alt: '',
//             link: '/unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals/',
//             title: 'THE DEVIL IS IN THE DETAILS - A CHECKLIST FOR DEVELOPING SUCCESSFUL EU PHARMA AND MEDTECH FORECASTS',
//             description: 'Forecasting the value of biopharmaceutical and Med Tech assets often begins with the US market due to its size and significance. However, successfully transitioning these forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise, often leading to redefinition of forecast structures and assumptions. Drawing on examples from our extensive forecasting experience, we outline a comprehensive checklist that highlights the critical differences between the US and European markets and forecasts.',
//         },
//         // Other webinars omitted for brevity
//     ];

//     const webinar = webinars[0];

//     return (
//         <div className="font-arial">
//             <Navbar />
//             <div
//                 className="flex flex-col md:flex-row w-full bg-white bg-[url('https://viscadia.com/wp-content/uploads/2024/09/Pills-Map.png')] bg-no-repeat bg-[top_right] bg-contain transition-all duration-300 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8"
//                 style={{ '--tw-bg-opacity': 1 }}
//             >
//                 {/* Left Content Container */}
//                 <div className="flex flex-col w-full md:w-1/2 py-[50px] px-[100px] md:py-[50px] md:px-[100px] sm:py-[20px] sm:px-[20px] xs:py-[20px] xs:px-[20px]">
//                     <h2 className="text-black text-[28px] font-light leading-tight sm:text-[24px] xs:text-[24px] xs:text-left">
//                         {webinar.title}
//                     </h2>
//                     <p className="text-[#63666A] text-[16px] mt-4 sm:text-[14px] font-light xs:text-[14px]">
//                         {webinar.description}
//                     </p>
//                 </div>
//                 {/* Right Image Container */}
//                 {/* <div
//                     className="flex w-full md:w-1/2 bg-[url('https://viscadia.com/wp-content/uploads/2024/11/VIS_Q4_webinarPage_Thumbnail_Png.png')] bg-no-repeat bg-[top_right] bg-contain min-h-[300px]"
//                 ></div> */}
//             </div>
//             <div
//                 className="flex flex-row flex-wrap min-h-[400px] bg-[url('https://viscadia.com/wp-content/uploads/2024/09/Pharmacy.png')] bg-no-repeat bg-cover bg-[top_left] max-w-[1440px] mx-auto transition-all duration-300 max-[767px]:bg-[top_right] max-[767px]:min-h-0 max-[767px]:py-10 max-[767px]:px-5 max-[1300px]:bg-[top_center] min-[768px]:max-w-[1440px]"
//             >
//                 <div className="flex justify-center w-full">
//                     <div className="flex flex-col items-center">
//                         <h2 className="text-white text-[32px] font-semibold leading-[35px] max-[767px]:text-[20px] max-[767px]:leading-[1em] max-[767px]:text-center">
//                             KEY TAKEAWAYS
//                         </h2>
//                         <ul className="flex flex-col gap-[11px]">
//                             <li className="flex items-start gap-2">
//                                 <svg
//                                     xmlns="http://www.w3.org/2000/svg"
//                                     xmlnsXlink="http://www.w3.org/1999/xlink"
//                                     width="31"
//                                     height="31"
//                                     viewBox="0 0 34 33"
//                                     fill="none"
//                                     className="mt-1 transition-all duration-300"
//                                 >
//                                     <rect width="34" height="33" fill="url(#pattern0)"></rect>
//                                     <defs>
//                                         <pattern id="pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
//                                             <use xlinkHref="#image0_204_905" transform="scale(0.0294118 0.030303)"></use>
//                                         </pattern>
//                                         <image
//                                             id="image0_204_905"
//                                             width="34"
//                                             height="33"
//                                             xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAhCAYAAAC803lsAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjM0OEM5NTg0NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjM0OEM5NTg1NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MzQ4Qzk1ODI0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MzQ4Qzk1ODM0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2kldCBlbmQ9InIiPz5hy2l1AAADSElEQVR42rTYS0hUURzHcV85PpOiEAsrB7PSDLTUEo1aFGQUtsiwNm0ySIiCKDDEsKJcuIlwE7QpsBAzQQwqikrosbDSMqkswh6aiY8s8oV9//S/MA0zd+5V74XPDM49985vzjlz/mcMnpqaCrJxxGEpMpGMxYjCAD6hEy/RjXE7Nw6z2G4Vdqpcfa0P3zGKWCQgBj9xF41q0MobBAfoEemBMuzTT38PN9GKfgzpJ4/EPCxCPoqRhHacQ23AJBLEjzx0YBS1yES4SXtPMdiN9ql/x2W4TNrH+TuxVwO8wXaLb+5LJE7jImL9tNmDR75OFGMMd5A4gxBW7MAI7vsaDglxG/MdDlGg79WC+P/GCZ14hySHQ2zRoX9m9LrnyWqdWFsdDrEZ/WjFMuN142Q6BnHF4RCbMIQXWOJ5Th5kLTmLSaxwMEQuhtEGt/d5eViIt6hHiEMhctCj61KKrzbGmMlR5FCIbPTqh0321y6ExTUbv9BhsgCfQmWQ/SMDTVqPduG9WdFL1ar51eSGUkuOS0XQUFZKdhoaMIZCvA5Uax6iGXNMujcMF3QIKywMxxp8wGdkWBlCeXilEzVQ4xCtGXKUm7RbqSH6kGXSbgEaUWgEka/TDYsTLxQ1Guakj/NuXZ0lxPoA93Lrfcrkb5kjvYiGSyeV2TGJIwjHGUygSs+loF73JbKBehLgXlH6/M2YrF26mZEb9FiYhDL5DiEU5/EHzaiDGwV4bOE+ifrcbUzWUkxgnc31IQJXtXt/aDm3U6cqtOasNuZIlgYpmcZiJZudazo5C2xe+xQPEG0EidUXW/RrajeMbAuX27wmXWtbpXf1PapdnOdw9TXU6FCmeQeRzclH2bJNs1fs9saQ95bDs8Fh7ZUSB0NE6SI24L0L9F7GZa/6GxscClKuH/agryXee7X7gi7P8ZslBzTEJV2hTYMYX+duDZM/CwFkB3hCQzT4+3Xg7+K1+uNqWGuBa5ohpADWaQiZnHPNqq8/CbiOcQ21X18L9OYSOhVVeq1syo8F2oYGW/i3RBFKsVEL5C08193WgBa+CMTrJitH682w/mCvRttM/xtgHFKd87SqbtNf+nKMaBCX7uKCtOo2aeBWq3vKvwIMAJoFSA8ksYNJAAAAAElFTkSuQmCC"
//                                         ></image>
//                                     </defs>
//                                 </svg>
//                                 <span className="text-white text-base">
//                                     EXPLORE KEY MARKET DIFFERENCES: UNDERSTAND HOW VARIATIONS IN MARKET LANDSCAPES, PATIENT AND PRESCRIBER ATTITUDES AND BEHAVIORS, REGULATION, AND MARKET ACCESS AND PRICING ENVIRONMENTS INFLUENCE THE STRUCTURE AND ASSUMPTIONS UNDERLYING EU FORECASTS.
//                                 </span>
//                             </li>
//                             <li className="flex items-start gap-2">
//                                 <svg
//                                     xmlns="http://www.w3.org/2000/svg"
//                                     xmlnsXlink="http://www.w3.org/1999/xlink"
//                                     width="31"
//                                     height="31"
//                                     viewBox="0 0 34 33"
//                                     fill="none"
//                                     className="mt-1 transition-all duration-300"
//                                 >
//                                     <rect width="34" height="33" fill="url(#pattern0)"></rect>
//                                     <defs>
//                                         <pattern id="pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
//                                             <use xlinkHref="#image0_204_905" transform="scale(0.0294118 0.030303)"></use>
//                                         </pattern>
//                                         <image
//                                             id="image0_204_905"
//                                             width="34"
//                                             height="33"
//                                             xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAhCAYAAAC803lsAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjM0OEM5NTg0NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjM0OEM5NTg1NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhnmNlSUQ9InhtcC5paWQ6MzQ4Qzk1ODI0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MzQ4Qzk1ODM0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5hy2l1AAADSElEQVR42rTYS0hUURzHcV85PpOiEAsrB7PSDLTUEo1aFGQUtsiwNm0ySIiCKDDEsKJcuIlwE7QpsBAzQQwqikrosbDSMqkswh6aiY8s8oV9//S/MA0zd+5V74XPDM49985vzjlz/mcMnpqaCrJxxGEpMpGMxYjCAD6hEy/RjXE7Nw6z2G4Vdqpcfa0P3zGKWCQgBj9xF41q0MobBAfoEemBMuzTT38PN9GKfgzpJ4/EPCxCPoqRhHacQ23AJBLEjzx0YBS1yES4SXtPMdiN9ql/x2W4TNrH+TuxVwO8wXaLb+5LJE7jImL9tNmDR75OFGMMd5A4gxBW7MAI7vsaDglxG/MdDlGg79WC+P/GCZ14hySHQ2zRoX9m9LrnyWqdWFsdDrEZ/WjFMuN142Q6BnHF4RCbMIQXWOJ5Th5kLTmLSaxwMEQuhtEGt/d5eViIt6hHiEMhctCj61KKrzbGmMlR5FCIbPTqh0321y6ExTUbv9BhsgCfQmWQ/SMDTVqPduG9WdFL1ar51eSGUkuOS0XQUFZKdhoaMIZCvA5Uax6iGXNMujcMF3QIKywMxxp8wGdkWBlCeXilEzVQ4xCtGXKUm7RbqSH6kGXSbgEaUWgEka/TDYsTLxQ1Guakj/NuXZ0lxPoA93Lrfcrkb5kjvYiGSyeV2TGJIwjHGUygSs+loF73JbKBehLgXlH6/M2YrF26mZEb9FiYhDL5DiEU5/EHzaiDGwV4bOE+ifrcbUzWUkxgnc31IQJXtXt/aDm3U6cqtOasNuZIlgYpmcZiJZudazo5C2xe+xQPEG0EidUXW/RrajeMbAuX27wmXWtbpXf1PapdnOdw9TXU6FCmeQeRzclH2bJNs1fs9saQ95bDs8Fh7ZUSB0NE6SI24L0L9F7GZa/6GxscClKuH/agryXee7X7gi7P8ZslBzTEJV2hTYMYX+duDZM/CwFkB3hCQzT4+3Xg7+K1+uNqWGuBa5ohpADWaQiZnHPNqq8/CbiOcQ21X18L9OYSOhVVeq1syo8F2oYGW/i3RBFKsVEL5C08193WgBa+CMTrJitH682w/mCvRttM/xtgHFKd87SqbtNf+nKMaBCX7uKCtOo2aeBWq3vKvwIMAJoFSA8ksYNJAAAAAElFTkSuQmCC"
//                                         ></image>
//                                     </defs>
//                                 </svg>
//                                 <span className="text-white text-base">
//                                     IDENTIFY SUCCESS FACTORS: PINPOINT THE MOST IMPORTANT ELEMENTS THAT CONTRIBUTE TO SUCCESSFUL FORECASTING IN EUROPEAN MARKETS.
//                                 </span>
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
//                     {/* <div className="cursor-pointer">
//                         <img decoding="async" width="681" height="384" src="https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x384.png" class="attachment-large size-large wp-image-30116" alt="" srcset="https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x383.png 681w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-768x432.png 768w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-1536x863.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details.png 1708w" sizes="(max-width: 681px) 100vw, 681px" />
//                     </div> */}
//                     <div className="font-sans">
//                         {/* Image Section */}
//                         <div className="cursor-pointer max-w-[681px] mx-auto" onClick={togglePopup}>
//                             <img
//                                 decoding="async"
//                                 width="681"
//                                 height="384"
//                                 src="https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x384.png"
//                                 className="w-full h-auto"
//                                 alt=""
//                                 srcSet="https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x383.png 681w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-768x432.png 768w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-1536x863.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details.png 1708w"
//                                 sizes="(max-width: 681px) 100vw, 681px"
//                             />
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
//       {/* Speakers Heading */}
//       <div className="text-center mb-10">
//         <h2 className="text-[#133D65] font-['Open_Sans'] text-3xl md:text-4xl font-semibold">
//           Speakers
//         </h2>
//       </div>

//       {/* Speaker Cards Container */}
//       <div className="flex flex-col md:flex-row justify-center gap-10 max-w-6xl mx-auto">
//         {/* Speaker Card 1 */}
//         <a
//           href="/leadership-doug-wilson/"
//           className="lead group relative flex flex-col w-[100%] max-w-[400px] bg-white hover:shadow-[0_2px_10px_rgba(0,0,0,0.5)] transition-shadow duration-300"
//         >
//           {/* Speaker Image */}
//           <div
//             className="min-h-[250px] bg-cover bg-center bg-no-repeat"
//             style={{ backgroundImage: "url('https://viscadia.com/wp-content/uploads/2023/12/doug.webp')" }}
//           >
//             {/* Hover Text Overlay */}
//             <div className="lead_text hidden group-hover:flex min-h-[250px] bg-[#163D66C9] flex-col justify-between p-5 text-white animate-fadeIn">
//               <p className="text-sm">
//                 Douglas “Doug” Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.
//               </p>
//               <p className="text-sm">Click to learn more &gt;</p>
//             </div>
//           </div>
//           {/* Speaker Name and Title */}
//           <div className="flex flex-col gap-2 text-center py-2">
//             <h4 className="lead_txt text-[#163D66] font-['Open_Sans'] text-xl font-semibold group-hover:text-[#E6BD2D] transition-colors duration-300">
//               Doug Willson
//             </h4>
//             <p className="text-black text-base">Principal</p>
//           </div>
//         </a>

//         {/* Speaker Card 2 */}
//         <a
//           href="/leadership-rajat-parmar/"
//           className="lead group relative flex flex-col w-[100%] max-w-[400px] bg-white hover:shadow-[0_2px_10px_rgba(0,0,0,0.5)] transition-shadow duration-300"
//         >
//           {/* Speaker Image */}
//           <div
//             className="min-h-[250px] bg-cover bg-center bg-no-repeat"
//             style={{
//               backgroundImage: "url('https://viscadia.com/wp-content/uploads/2023/08/Parmar-Rajat-landscape_454x224_acf_cropped.png')",
//             }}
//           >
//             {/* Hover Text Overlay */}
//             <div className="lead_text hidden group-hover:flex min-h-[250px] bg-[#163D66C9] flex-col justify-between p-5 text-white animate-fadeIn">
//               <p className="text-sm">
//                 Rajat works as a Manager, Strategic Forecasting in our New Delhi, India office. He has more than 7 years of consulting experience in the pharmaceutical industry.
//               </p>
//               <p className="text-sm">Click to learn more &gt;</p>
//             </div>
//           </div>
//           {/* Speaker Name and Title */}
//           <div className="flex flex-col gap-2 text-center py-2">
//             <h4 className="lead_txt text-[#163D66] font-['Open_Sans'] text-xl font-semibold group-hover:text-[#E6BD2D] transition-colors duration-300">
//               Rajat Pamar
//             </h4>
//             <p className="text-black text-base">Manager, Strategic Forecasting</p>
//           </div>
//         </a>
//       </div>
//     </div>
//             <Footer />
//         </div>
//     );
// };

// export default Page;