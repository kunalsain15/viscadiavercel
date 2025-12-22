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