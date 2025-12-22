<<<<<<< HEAD
// "use client";

// import React, { useState } from 'react';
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
//             title: 'Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modeling Fundamentals',
//             description: 'Join us for an in-depth webinar where we’ll explore the dynamic landscape of vaccine forecasting. We will examine the current and future market trends, share insights into the complexities of predicting vaccine demand, and break down the essential fundamentals of developing effective vaccine forecasting models. Don’t miss out on this opportunity to deepen your understanding of vaccine forecasts.',
//         },
//         // Other webinars omitted for brevity
//     ];

//     const webinar = webinars[0]; // Define webinar as the first item in the webinars array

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
//                 <div
//                     className="flex w-full md:w-1/2 bg-[url('https://viscadia.com/wp-content/uploads/2024/11/VIS_Q4_webinarPage_Thumbnail_Png.png')] bg-no-repeat bg-[top_right] bg-contain min-h-[300px]"
//                 ></div>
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
//                                     UNDERSTAND CURRENT AND FUTURE TRENDS IN THE VACCINE MARKET LANDSCAPE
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
//                                     IDENTIFY KEY DRIVERS INFLUENCING VACCINE DEMAND INCLUDING VACCINE TYPES, RECOMMENDATION SCHEDULES, AND VACCINATION UPTAKE/HESITANCY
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
//                                             xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAhCAYAAAC803lsAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21mLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjM0OEM5NTg0NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjM0OEM5NTg1NEEzRTExRUQ4RUEwRjRERjQ2RjY4MEU2Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MzQ4Qzk1ODI0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MzQ4Qzk1ODM0QTNFMTFFRDhFQTBGNERGNDZGNjgwRTYiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5hy2l1AAADSElEQVR42rTYS0hUURzHcV85PpOiEAsrB7PSDLTUEo1aFGQUtsiwNm0ySIiCKDDEsKJcuIlwE7QpsBAzQQwqikrosbDSMqkswh6aiY8s8oV9//S/MA0zd+5V74XPDM49985vzjlz/mcMnpqaCrJxxGEpMpGMxYjCAD6hEy/RjXE7Nw6z2G4Vdqpcfa0P3zGKWCQgBj9xF41q0MobBAfoEemBMuzTT38PN9GKfgzpJ4/EPCxCPoqRhHacQ23AJBLEjzx0YBS1yES4SXtPMdiN9ql/x2W4TNrH+TuxVwO8wXaLb+5LJE7jImL9tNmDR75OFGMMd5A4gxBW7MAI7vsaDglxG/MdDlGg79WC+P/GCZ14hySHQ2zRoX9m9LrnyWqdWFsdDrEZ/WjFMuN142Q6BnHF4RCbMIQXWOJ5Th5kLTmLSaxwMEQuhtEGt/d5eViIt6hHiEMhctCj61KKrzbGmMlR5FCIbPTqh0321y6ExTUbv9BhsgCfQmWQ/SMDTVqPduG9WdFL1ar51eSGUkuOS0XQUFZKdhoaMIZCvA5Uax6iGXNMujcMF3QIKywMxxp8wGdkWBlCeXilEzVQ4xCtGXKUm7RbqSH6kGXSbgEaUWgEka/TDYsTLxQ1Guakj/NuXZ0lxPoA93Lrfcrkb5kjvYiGSyeV2TGJIwjHGUygSs+loF73JbKBehLgXlH6/M2YrF26mZEb9FiYhDL5DiEU5/EHzaiDGwV4bOE+ifrcbUzWUkxgnc31IQJXtXt/aDm3U6cqtOasNuZIlgYpmcZiJZudazo5C2xe+xQPEG0EidUXW/RrajeMbAuX27wmXWtbpXf1PapdnOdw9TXU6FCmeQeRzclH2bJNs1fs9saQ95bDs8Fh7ZUSB0NE6SI24L0L9F7GZa/6GxscClKuH/agryXee7X7gi7P8ZslBzTEJV2hTYMYX+duDZM/CwFkB3hCQzT4+3Xg7+K1+uNqWGuBa5ohpADWaQiZnHPNqq8/CbiOcQ21X18L9OYSOhVVeq1syo8F2oYGW/i3RBFKsVEL5C08193WgBa+CMTrJitH682w/mCvRttM/xtgHFKd87SqbtNf+nKMaBCX7uKCtOo2aeBWq3vKvwIMAJoFSA8ksYNJAAAAAElFTkSuQmCC"
//                                         ></image>
//                                     </defs>
//                                 </svg>
//                                 <span className="text-white text-base">
//                                     LEARN THE MODELLING FUNDAMENTALS ESSENTIAL FOR SUCCESSFUL VACCINE DEMAND FORECASTING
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
//                     <div className="min-h-screen bg-gray-100 flex items-center justify-center">
//                         {/* Trigger Image */}
//                         <div
//                             className="cursor-pointer"
//                             onClick={togglePopup}
//                         >
//                             <img
//                                 src="https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-681x367.png"
//                                 alt="Webinar Cover"
//                                 className="max-w-full h-auto"
//                                 srcSet="https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-681x367.png 681w, https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-768x414.png 768w, https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-1536x828.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-2048x1103.png 2048w"
//                                 sizes="(max-width: 681px) 100vw, 681px"
//                             />
//                         </div>

//                         {/* Popup Overlay */}
//                         {isPopupOpen && (
//                             <div className="fixed inset-0 bg-black bg-opacity-0 flex items-center justify-center z-[1999999999] transition-opacity duration-150">
//                                 {/* Popup Container */}
//                                 <div className="relative bg-white p-12 rounded-lg shadow-[0_0_30px_rgba(2,2,2,1)] w-full max-w-[40%] min-w-[300px] max-h-[95%] overflow-y-auto">
//                                     {/* Popup Title */}
//                                     <h2 className="text-center text-[#bd302b] font-['Roboto'] font-light text-3xl leading-10 mb-2">
//                                         To watch the video, please submit the form below:
//                                     </h2>

//                                     {/* Popup Content (Form) */}
//                                     <div className="text-[#63666a] font-['Roboto'] font-extralight">
//                                         <form
//                                             className="flex flex-col gap-4"
//                                             onSubmit={(e) => {
//                                                 e.preventDefault();
//                                                 alert('Form submitted!');
//                                             }}
//                                         >
//                                             {/* Name Field (First and Last) */}
//                                             <div className="flex flex-col">
//                                                 <legend className="font-bold mb-1">
//                                                     Name <span className="text-red-500">*</span>
//                                                 </legend>
//                                                 <div className="flex flex-col md:flex-row gap-4">
//                                                     <div className="flex-1">
//                                                         <input
//                                                             type="text"
//                                                             className="w-full border border-[#69727d] rounded-sm p-2 text-[#1f2124] focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
//                                                             placeholder="First"
//                                                             required
//                                                         />
//                                                     </div>
//                                                     <div className="flex-1">
//                                                         <input
//                                                             type="text"
//                                                             className="w-full border border-[#69727d] rounded-sm p-2 text-[#1f2124] focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
//                                                             placeholder="Last"
//                                                             required
//                                                         />
//                                                     </div>
//                                                 </div>
//                                             </div>

//                                             {/* Work Email Field */}
//                                             <div className="flex flex-col">
//                                                 <label className="font-bold mb-1">
//                                                     Work Email <span className="text-red-500">*</span>
//                                                 </label>
//                                                 <input
//                                                     type="email"
//                                                     className="w-full border border-[#69727d] rounded-sm p-2 text-[#1f2124] focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
//                                                     required
//                                                 />
//                                             </div>

//                                             {/* Company Name Field */}
//                                             <div className="flex flex-col">
//                                                 <label className="font-bold mb-1">
//                                                     Company Name <span className="text-red-500">*</span>
//                                                 </label>
//                                                 <input
//                                                     type="text"
//                                                     className="w-full border border-[#69727d] rounded-sm p-2 text-[#1f2124] focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
//                                                     required
//                                                 />
//                                             </div>

//                                             {/* Telephone Field */}
//                                             <div className="flex flex-col">
//                                                 <label className="font-bold mb-1">
//                                                     Telephone <span className="text-red-500">*</span>
//                                                 </label>
//                                                 <input
//                                                     type="tel"
//                                                     className="w-full border border-[#69727d] rounded-sm p-2 text-[#1f2124] focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
//                                                     required
//                                                 />
//                                             </div>

//                                             {/* Submit Button */}
//                                             <div className="flex justify-center mt-4">
//                                                 <button
//                                                     type="submit"
//                                                     className="bg-[#69727d] text-white px-6 py-3 rounded-sm hover:bg-[#5a6069] transition-colors"
//                                                 >
//                                                     Submit
//                                                 </button>
//                                             </div>
//                                         </form>
//                                     </div>

//                                     {/* Close Button */}
//                                     <button
//                                         className="absolute -top-3 -right-3 w-6 h-6 bg-black text-white rounded-full border-2 border-white shadow-[0_0_15px_1px_rgba(2,2,2,0.75)] flex items-center justify-center text-lg font-['Arial'] font-extralight"
//                                         onClick={togglePopup}
//                                         aria-label="Close"
//                                     >
//                                         ×
//                                     </button>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//             <div className="flex flex-col bg-white pt-0 pb-10 px-[100px] transition-all duration-300 max-w-[1440px] mx-auto">
//                 <div className="text-center">
//                     <span className="text-[#133D65] font-['Open_Sans'] text-[38px] font-semibold max-[1300px]:text-[24px]">
//                         Speaker
//                     </span>
//                 </div>
//                 <div className="flex flex-col gap-10 pt-0 pb-[200px] px-[200px] bg-white transition-all duration-300 max-[1300px]:px-5 max-[1300px]:pb-5 max-[767px]:px-5 max-[767px]:pb-5">
//                     <div className="flex flex-row justify-center gap-10 flex-wrap">
//                         <a
//                             href="/krittika-tokas-associate-principal/"
//                             className="group flex flex-col w-[100%] max-w-[400px] hover:shadow-[0_2px_10px_rgba(0,0,0,0.5)] transition-all duration-300"
//                         >
//                             <div className="relative flex min-h-[250px] max-[1300px]:min-h-[254px] overflow-hidden bg-[url('https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot.png')] bg-cover bg-no-repeat bg-top transition-all duration-300">
//                                 {/* Note: Overlay opacity (0.76) is handled by the child div's bg-[#163D66C9]. If a separate overlay is needed, add a ::before pseudo-element with bg-[#163D66] opacity-75 */}
//                                 <div className="hidden group-hover:flex flex-col justify-between min-h-[250px] bg-[#163D66C9] p-5 transition-opacity duration-200">
//                                     <p className="text-white font-['Open_Sans'] text-base max-[1300px]:text-sm">
//                                         Krittika is an Associate Principal located in our Delhi, India office. She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.
//                                         {/* Note: Font weight assumed as 400. Adjust to font-semibold if design requires 600 */}
//                                     </p>
//                                     <p className="text-white font-['Open_Sans'] text-base max-[1300px]:text-sm">
//                                         Click to learn more &gt;
//                                     </p>
//                                 </div>
//                             </div>
//                             <div className="flex flex-col gap-[10px] text-center">
//                                 <h4 className="text-[#163D66] font-['Open_Sans'] group-hover:text-[#E6BD2D] transition-colors duration-300">
//                                     Krittika Tokas
//                                 </h4>
//                                 <p className="text-black font-['Open_Sans'] pb-[5px]">
//                                     Associate Principal
//                                 </p>
//                             </div>
//                         </a>
//                     </div>
//                 </div>
//             </div>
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
  const webinars = {
    id: 1,
    title:
      "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modelling Fundamentals",
    slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
    bgimageone: "/webinars/vaccine.png",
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
      image: "/webinars/pharmacysite.png",
    },
    forecasting: [
      { header: "Speaker" },
      {
        id: 1,
        image: "/casestudies/KT-Headshot.png",
        name: "Krittika Tokas",
        role: "Associate principal",
        description:
          "Krittika is an Associate Principal located in our Delhi, India office.  She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.",
        click: "Click to learn more >",
        link: "/krittika-tokas-associate-principal",
      },
    ],
    webinarVideo: {
      text: "Webinar Video",
      textone: "",
      image: "/webinars/Webinar-Cover-1536x828.png",
      imgageone: "",
      alt: "Cover image for vaccine forecasting webinar",
    },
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
      <div className="flex 2xl:max-w-[2100px] mx-auto flex-col-reverse sm:flex-row mt-20">
        <div className="p-6 xl:mb-0 mb-3 xl:p-20 unpakingwebinar lg:p-12  max-w-[640px] ">
          <h2 className="text-xl md:text-[28px] font-light leading-8 lg:leading-9 mb-4">
            Unpacking Vaccine Forecasting: Key Market Insights and Forecast
            Modelling Fundamentals
          </h2>
          <p className="text-xl md:text-[28px] font-light text-[#63666A] mb-4">
            {webinars.titletwo}
          </p>
          <p className="text-base text-[#63666A] font-light leading-tight">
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
        <div>
          <img
            src={webinars.bgimageone}
            alt={webinars.title}
            className="w-full h-full sm:border-none border-2 border-gray-200 "
          />
        </div>
      </div>

      <div className="font-sans text-[#2e2e2e]">
        <img src="/BIO_About.png" className="w-full block sm:hidden" />
        <section
          key={webinars.id}
          className="relative sm:min-h-[350px] h-[280px]  bg-white bg-cover bg-no-repeat bg-right-top sm:bg-left-top flex items-center"
          style={{ backgroundImage: `url(${webinars.about.image})` }}
        >
          <div className="container p-2 mx-auto py-8 md:py-16 ">
            <div className="max-w-2xl ml-auto text-left">
              <h2 className="text-white text-2xl sm:text-[32px] font-light leading-tight">
                {webinars.about.title}
              </h2>
              <ul className="mt-6 space-y-5 px-6 sm:px-0">
                {webinars.about.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-center  text-white font-light text-base leading-snug"
                  >
                    <img
                      src="/webinars/check-removebg-preview.png"
                      className=" w-10 h-10 mr-3 sm:block hidden"
                      alt="check"
                    />
                    <span className="text-[12px] sm:text-[14px]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <div ref={formRef} className="webinarvideo mt-15 mb-15 text-center">
        <h2 className="text-black text-[24px] sm:text-[34px] font-light">
          {webinars.webinarVideo.text}
        </h2>
        <h2 className="text-[#133D65] pb-6 text-[18px] sm:text-[34px] font-light">
          {webinars.webinarVideo.textone}
        </h2>
        {webinars.webinarVideo.image && (
          <img
            src={webinars.webinarVideo.image}
            className="w-[731px] sm:h-[481px] px-3 h-[200px] mx-auto cursor-pointer"
            alt={webinars.webinarVideo.alt}
            onClick={() => setIsOpen(true)}
          />
        )}
        {/* Popup Form */}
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
                          <span className="text-gray-500 text-sm">Last</span>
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
                    onBlur={(e) => validateField(e.target.name, e.target.value)}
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
                    onBlur={(e) => validateField(e.target.name, e.target.value)}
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
                    onBlur={(e) => validateField(e.target.name, e.target.value)}
                    className={`w-full border px-3 py-2 focus:outline-none ${
                      errors.phoneNumber ? "border-red-500" : "border-gray-300"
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

      <div className="mt-[20px] mb-[20px] max-w-[1100px] mx-auto">
        <h2 className="text-black text-[24px] text-center sm:text-[34px] font-light mb-6">
          {webinars.forecasting[0].header}
        </h2>

        <div className="flex flex-wrap px-3 sm:px-0 justify-center gap-10 mb-2 sm:mb-48">
          {webinars.forecasting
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

          {webinars.agendaforecasting?.map((item, index) => (
            <div
              key={index}
              className="col-span-full cursor-pointer flex justify-center w-full mt-4"
            >
              <a href={item.agendaLink || "#"}>
                <button className="bg-[#BD302B] cursor-pointer font-light text-white px-6 py-2">
                  {item.agenda}
                </button>
              </a>
            </div>
          ))}
        </div>
      </div>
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
                href="https://www.youtube.com/embed/FxEj8bAcY_g?si=3U_jktgXchX34hqx"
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
