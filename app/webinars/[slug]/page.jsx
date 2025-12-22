"use client";

import React, { useState } from "react";
import Navbar from "@/app/CommonComponent/Navbar";
import Footer from "@/app/CommonComponent/Footer";
import { useParams } from "next/navigation";

const webinars = [
    {
        id: 1,
        slug: "unpacking-vaccine-forecasting-key-market-insights-and-forecast-modeling-fundamentals",
        title: "Unpacking Vaccine Forecasting: Key Market Insights and Forecast Modeling Fundamentals",
        description:
            "Join us for an in-depth webinar where we’ll explore the dynamic landscape of vaccine forecasting. We will examine the current and future market trends, share insights into the complexities of predicting vaccine demand, and break down the essential fundamentals of developing effective vaccine forecasting models. Don’t miss out on this opportunity to deepen your understanding of vaccine forecasts.",
        image: "https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-557x384.png",
        srcset:
            "https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-557x384.png 557w, https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-558x385.png 558w, https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307-768x530.png 768w, https://viscadia.com/wp-content/uploads/2024/11/Vaccine-Image-1-e1731524644307.png 790w",
        sizes: "(max-width: 557px) 100vw, 557px",
        alt: "Vaccine Forecasting Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2024/11/VIS_Q4_webinarPage_Thumbnail_Png.png",
        videoCover: "https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-681x367.png",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-681x367.png 681w, https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-768x414.png 768w, https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-1536x828.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/Webinar-Cover-2048x1103.png 2048w",
        videoCoverSizes: "(max-width: 681px) 100vw, 681px",
        keyTakeaways: [
            "Understand current and future trends in the vaccine market landscape",
            "Identify key drivers influencing vaccine demand including vaccine types, recommendation schedules, and vaccination uptake/hesitancy",
            "Learn the modelling fundamentals essential for successful vaccine demand forecasting",
        ],
        speakers: [
            {
                name: "Krittika Tokas",
                title: "Associate Principal",
                link: "/krittika-tokas-associate-principal/",
                image: "https://viscadia.com/wp-content/uploads/2024/07/KT-Headshot.png",
                description:
                    "Krittika is an Associate Principal located in our Delhi, India office. She has 9+ years of consulting experience, specializing in forecasting for the pharmaceutical industry.",
            },
        ],
    },
    {
        id: 2,
        slug: "developing_successful_eu_pharma_and_medtech_forecasts",
        title: "The Devil is in the Details - A Checklist for Developing Successful EU Pharma and MedTech Forecasts",
        description:
            "Forecasting the value of biopharmaceutical and MedTech assets often begins with the US market due to its size and significance. However, successfully transitioning these forecasts to European markets or beginning with a Europe-first strategy requires careful consideration and expertise, often leading to redefinition of forecast structures and assumptions. Drawing on examples from our extensive forecasting experience, we outline a comprehensive checklist that highlights the critical differences between the US and European markets and forecasts.",
        image: "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x384.png",
        srcset:
            "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x383.png 681w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-768x432.png 768w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-1536x863.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details.png 1708w",
        sizes: "(max-width: 681px) 100vw, 681px",
        alt: "EU Pharma and MedTech Forecasting Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2024/11/VIS_Q4_webinarPage_Thumbnail_Png.png",
        videoCover: "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x384.png",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x383.png 681w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-768x432.png 768w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-1536x863.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details.png 1708w",
        videoCoverSizes: "(max-width: 681px) 100vw, 681px",
        keyTakeaways: [
            "Explore key market differences: Understand how variations in market landscapes, patient and prescriber attitudes and behaviors, regulation, and market access and pricing environments influence the structure and assumptions underlying EU forecasts.",
            "Identify success factors: Pinpoint the most important elements that contribute to successful forecasting in European markets.",
        ],
        speakers: [
            {
                name: "Doug Willson",
                title: "Principal",
                link: "/leadership-doug-wilson/",
                image: "https://viscadia.com/wp-content/uploads/2023/12/doug.webp",
                description:
                    "Douglas 'Doug' Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
            },
            {
                name: "Rajat Parmar",
                title: "Manager, Strategic Forecasting",
                link: "/leadership-rajat-parmar/",
                image: "https://viscadia.com/wp-content/uploads/2023/08/Parmar-Rajat-landscape_454x224_acf_cropped.png",
                description:
                    "Rajat works as a Manager, Strategic Forecasting in our New Delhi, India office. He has more than 7 years of consulting experience in the pharmaceutical industry.",
            },
        ],
    },
    {
        id: 3,
        slug: "strategies-for-developing-successful-global-med-tech-forecasts",
        title: "Strategies for Developing Successful Global Med Tech Forecasts",
        description:
            "Join us as we discuss the unique challenges in global forecasting for new medical technologies.",
        backgroundImage:
            "https://viscadia.com/wp-content/uploads/2024/06/new-webinar3.png",
        alt: "Global Med Tech Forecasting Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2024/11/VIS_Q4_webinarPage_Thumbnail_Png.png",
        videoCover: "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x384.png",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x383.png 681w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-768x432.png 768w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-1536x863.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details.png 1708w",
        videoCoverSizes: "(max-width: 681px) 100vw, 681px",
        keyTakeaways: [
            "Building a long run forecast – capturing the role of market shaping investments on product adoption and peak market shares.",
            "Identify the key factors for developing a successful med tech forecast in global markets.",
        ],
        webinarVideo: {
            image: {
                src: "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x384.png",
                alt: "Global Med Tech Forecasting Webinar Video",
                width: 681,
                height: 384,
                srcSet:
                    "https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-681x383.png 681w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-768x432.png 768w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details-1536x863.png 1536w, https://viscadia.com/wp-content/uploads/2024/11/The-Devil-is-in-the-Details.png 1708w",
                sizes: "(max-width: 681px) 100vw, 681px",
            },
            form: {
                id: "wpforms-form-30109",
                fields: [
                    {
                        type: "name",
                        label: "Name",
                        required: true,
                        subfields: [
                            {
                                id: "wpforms-30109-field_0",
                                name: "wpforms[fields][0][first]",
                                label: "First",
                                type: "text",
                            },
                            {
                                id: "wpforms-30109-field_0-last",
                                name: "wpforms[fields][0][last]",
                                label: "Last",
                                type: "text",
                            },
                        ],
                    },
                    {
                        type: "email",
                        id: "wpforms-30109-field_1",
                        name: "wpforms[fields][1]",
                        label: "Work Email",
                        required: true,
                    },
                    {
                        type: "text",
                        id: "wpforms-30109-field_8",
                        name: "wpforms[fields][8]",
                        label: "Company Name",
                        required: true,
                    },
                    {
                        type: "number",
                        id: "wpforms-30109-field_6",
                        name: "wpforms[fields][6]",
                        label: "Telephone",
                        required: true,
                    },
                ],
                hiddenFields: {
                    recaptcha: "",
                    formId: "30109",
                    pageTitle: "Strategies for Developing Successful Global Med Tech Forecasts",
                    pageUrl: "https://viscadia.com/strategies-for-developing-successful-global-med-tech-forecasts/",
                    urlReferer: "https://viscadia.com/webinars/",
                    pageId: "29449",
                    postId: "29449",
                    popupId: "30113",
                },
            },
        },
        speakers: [
            {
                name: "Doug Willson",
                title: "Principal",
                image: "https://viscadia.com/wp-content/uploads/2023/12/doug.webp",
                description:
                    "Douglas 'Doug' Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
                link: "/leadership-doug-wilson/",
            },
        ],
    },
    {
        id: 4,
        slug: "forecasting-cervical-cancer-treatment-trends-and-events",
        title: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
        description:
            "Cervical cancer continues to impose a significant burden on women, underscoring the importance of widespread awareness regarding prevention, screening, and treatment. Recent advancements show promise in addressing unmet needs. This webinar aims to increase awareness of the changing landscape in cervical cancer treatment, focusing on predicting the impact of key trends and events on product adoption.",
        backgroundImage: {
            default:
                "https://viscadia.com/wp-content/uploads/2024/01/Frame-13-4-scaled.webp",
            md: "https://viscadia.com/wp-content/uploads/2023/11/Frame-23-2.webp",
            xl: "https://viscadia.com/wp-content/uploads/2024/01/Frame-25-4.webp",
        },
        alt: "Cervical Cancer Forecasting Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2024/11/VIS_Q4_webinarPage_Thumbnail_Png.png",
        videoCover: "https://viscadia.com/wp-content/uploads/2024/02/image-73-651x384.webp",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2024/02/image-73-651x384.webp 651w, https://viscadia.com/wp-content/uploads/2024/02/image-73-652x385.webp 652w, https://viscadia.com/wp-content/uploads/2024/02/image-73-768x453.webp 768w, https://viscadia.com/wp-content/uploads/2024/02/image-73.webp 1059w",
        videoCoverSizes: "(max-width: 651px) 100vw, 651px",
        keyTakeaways: [
            "Understanding treatment modalities",
            "Reviewing key trends and market events",
        ],
        webinarVideo: {
            image: {
                src: "https://viscadia.com/wp-content/uploads/2024/02/image-73-651x384.webp",
                alt: "Cervical Cancer Forecasting Webinar Video",
                width: 651,
                height: 384,
                srcSet:
                    "https://viscadia.com/wp-content/uploads/2024/02/image-73-651x384.webp 651w, https://viscadia.com/wp-content/uploads/2024/02/image-73-652x385.webp 652w, https://viscadia.com/wp-content/uploads/2024/02/image-73-768x453.webp 768w, https://viscadia.com/wp-content/uploads/2024/02/image-73.webp 1059w",
                sizes: "(max-width: 651px) 100vw, 651px",
            },
            form: {
                id: "wpforms-form-30109",
                fields: [
                    {
                        type: "name",
                        label: "Name",
                        required: true,
                        subfields: [
                            {
                                id: "wpforms-30109-field_0",
                                name: "wpforms[fields][0][first]",
                                label: "First",
                                type: "text",
                            },
                            {
                                id: "wpforms-30109-field_0-last",
                                name: "wpforms[fields][0][last]",
                                label: "Last",
                                type: "text",
                            },
                        ],
                    },
                    {
                        type: "email",
                        id: "wpforms-30109-field_1",
                        name: "wpforms[fields][1]",
                        label: "Work Email",
                        required: true,
                    },
                    {
                        type: "text",
                        id: "wpforms-30109-field_8",
                        name: "wpforms[fields][8]",
                        label: "Company Name",
                        required: true,
                    },
                    {
                        type: "number",
                        id: "wpforms-30109-field_6",
                        name: "wpforms[fields][6]",
                        label: "Telephone",
                        required: true,
                    },
                ],
                hiddenFields: {
                    recaptcha: "",
                    formId: "30109",
                    pageTitle: "Forecasting Cervical Cancer: Treatment, Trends, and Events",
                    pageUrl: "https://viscadia.com/forecasting-cervical-cancer-treatment-trends-and-events/",
                    urlReferer: "https://viscadia.com/webinars/",
                    pageId: "29449",
                    postId: "29449",
                    popupId: "30113",
                },
            },
        },
        speakers: [
            {
                name: "Satish K. Kauta",
                title: "Founder & CEO",
                image:
                    "https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1-1.webp",
                description:
                    "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and Abbvie, Satish also has deep experience in market research, new product planning, and business development.",
                link: "/leadership-satish-k-kauta/",
            },
            {
                name: "Anindya Roy",
                title: "Principal",
                image: "https://viscadia.com/wp-content/uploads/2023/12/anindya.webp",
                description:
                    "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
                link: "/leadership-anindya-roy/",
            },
        ],
    },
    {
        id: 5,
        slug: "incorporating-risk-in-early-stage-forecasts",
        title: "Incorporating Risk in Early-Stage Forecasts",
        description:
            "Uncertain future clinical performance and environmental risk factors (e.g., competitive, regulatory, pricing, and market access) combine to raise the level of difficulty in developing product forecasts. In these situations, rather than focusing on point forecast estimates, communicating the range of possible forecast outcomes and their likelihood provides a more useful foundation for decision-making. In this webinar we outline approaches for incorporating risk in early-stage forecasts.",
        backgroundImage: {
            default: "https://viscadia.com/wp-content/uploads/2023/10/Frame-13-3-scaled.webp",
            md: "https://viscadia.com/wp-content/uploads/2023/11/Frame-23-2.webp",
            xl: "https://viscadia.com/wp-content/uploads/2023/10/Frame-17-6.webp",
        },
        alt: "Risk in Early-Stage Forecasts Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-570x384.webp",
        videoCover: "https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-570x384.webp",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-570x384.webp 570w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-571x385.webp 571w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-768x518.webp 768w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-900x604.webp 900w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-600x403.webp 600w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-400x269.webp 400w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695.webp 1280w",
        videoCoverSizes: "(max-width: 570px) 100vw, 570px",
        keyTakeaways: [
            "New machine learning tools for quantifying clinical uncertainty",
            "Primary research methods to fill information gaps for novel molecules and market situations",
            "Strategies for effectively communicating forecast risk to internal stakeholders",
        ],
        webinarVideo: {
            image: {
                src: "https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-570x384.webp",
                alt: "Risk in Early-Stage Forecasts Webinar Video",
                width: 570,
                height: 384,
                srcSet:
                    "https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-570x384.webp 570w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-571x385.webp 571w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-768x518.webp 768w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-900x604.webp 900w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-600x403.webp 600w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695-400x269.webp 400w, https://viscadia.com/wp-content/uploads/2023/11/photo1700213695.webp 1280w",
                sizes: "(max-width: 570px) 100vw, 570px",
            },
            form: {
                id: "wpforms-form-30109",
                fields: [
                    {
                        type: "name",
                        label: "Name",
                        required: true,
                        subfields: [
                            {
                                id: "wpforms-30109-field_0",
                                name: "wpforms[fields][0][first]",
                                label: "First",
                                type: "text",
                            },
                            {
                                id: "wpforms-30109-field_0-last",
                                name: "wpforms[fields][0][last]",
                                label: "Last",
                                type: "text",
                            },
                        ],
                    },
                    {
                        type: "email",
                        id: "wpforms-30109-field_1",
                        name: "wpforms[fields][1]",
                        label: "Work Email",
                        required: true,
                    },
                    {
                        type: "text",
                        id: "wpforms-30109-field_8",
                        name: "wpforms[fields][8]",
                        label: "Company Name",
                        required: true,
                    },
                    {
                        type: "number",
                        id: "wpforms-30109-field_6",
                        name: "wpforms[fields][6]",
                        label: "Telephone",
                        required: true,
                    },
                ],
                hiddenFields: {
                    recaptcha: "",
                    formId: "30109",
                    pageTitle: "Incorporating Risk in Early-Stage Forecasts",
                    pageUrl: "https://viscadia.com/incorporating-risk-in-early-stage-forecasts/",
                    urlReferer: "https://viscadia.com/webinars/",
                    pageId: "29449",
                    postId: "29449",
                    popupId: "30113",
                },
            },
        },
        speakers: [
            {
                name: "Satish K. Kauta",
                title: "Founder & CEO",
                image: "https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1-1.webp",
                description:
                    "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and Abbvie, Satish also has deep experience in market research, new product planning, and business development.",
                link: "/leadership-satish-k-kauta/",
            },
            {
                name: "Doug Willson",
                title: "Principal",
                image: "https://viscadia.com/wp-content/uploads/2023/12/doug.webp",
                description:
                    "Douglas 'Doug' Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
                link: "/leadership-doug-wilson/",
            },
        ],
    },
    {
        id: 6,
        slug: "begin-with-the-end-in-mind",
        title: "Begin with the End in Mind",
        description:
            "Join us for an insightful webinar as we delve into the art and science of demand research, designed to empower your forecasting endeavors. Our webinar will equip you with essential strategies to align your demand research with your forecasting objectives.",
        backgroundImage:
            "https://viscadia.com/wp-content/uploads/2023/08/Frame-47.webp",
        alt: "Demand Research Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2023/10/image-31-512x384.webp",
        videoCover: "https://viscadia.com/wp-content/uploads/2023/10/image-31-512x384.webp",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2023/10/image-31-512x384.webp 512w, https://viscadia.com/wp-content/uploads/2023/10/image-31-514x385.webp 514w, https://viscadia.com/wp-content/uploads/2023/10/image-31-768x576.webp 768w, https://viscadia.com/wp-content/uploads/2023/10/image-31.webp 927w",
        videoCoverSizes: "(max-width: 512px) 100vw, 512px",
        keyTakeaways: [
            "Aligning demand research methods with forecasting objectives",
            "Using demand research to inform dynamic forecast modeling, multi-stakeholder integration, risk analyses and other advanced topics",
            "Tips for avoiding common pitfalls, supercharging demand research for forecast success",
        ],
        webinarVideo: {
            image: {
                src: "https://viscadia.com/wp-content/uploads/2023/10/image-31-512x384.webp",
                alt: "Demand Research Webinar Video",
                width: 512,
                height: 384,
                srcSet:
                    "https://viscadia.com/wp-content/uploads/2023/10/image-31-512x384.webp 512w, https://viscadia.com/wp-content/uploads/2023/10/image-31-514x385.webp 514w, https://viscadia.com/wp-content/uploads/2023/10/image-31-768x576.webp 768w, https://viscadia.com/wp-content/uploads/2023/10/image-31.webp 927w",
                sizes: "(max-width: 512px) 100vw, 512px",
            },
            form: {
                id: "wpforms-form-30109",
                fields: [
                    {
                        type: "name",
                        label: "Name",
                        required: true,
                        subfields: [
                            {
                                id: "wpforms-30109-field_0",
                                name: "wpforms[fields][0][first]",
                                label: "First",
                                type: "text",
                            },
                            {
                                id: "wpforms-30109-field_0-last",
                                name: "wpforms[fields][0][last]",
                                label: "Last",
                                type: "text",
                            },
                        ],
                    },
                    {
                        type: "email",
                        id: "wpforms-30109-field_1",
                        name: "wpforms[fields][1]",
                        label: "Work Email",
                        required: true,
                    },
                    {
                        type: "text",
                        id: "wpforms-30109-field_8",
                        name: "wpforms[fields][8]",
                        label: "Company Name",
                        required: true,
                    },
                    {
                        type: "number",
                        id: "wpforms-30109-field_6",
                        name: "wpforms[fields][6]",
                        label: "Telephone",
                        required: true,
                    },
                ],
                hiddenFields: {
                    recaptcha: "",
                    formId: "30109",
                    pageTitle: "Begin with the End in Mind",
                    pageUrl: "https://viscadia.com/begin-with-the-end-in-mind/",
                    urlReferer: "https://viscadia.com/webinars/",
                    pageId: "29449",
                    postId: "29449",
                    popupId: "30113",
                },
            },
        },
        speakers: [
            {
                name: "Satish K. Kauta",
                title: "Founder & CEO",
                image: "https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1-1.webp",
                description:
                    "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and Abbvie, Satish also has deep experience in market research, new product planning, and business development.",
                link: "/leadership-satish-k-kauta/",
            },
            {
                name: "Doug Willson",
                title: "Principal",
                image: "https://viscadia.com/wp-content/uploads/2023/12/doug.webp",
                description:
                    "Douglas 'Doug' Willson, Ph.D., leads the forecasting and business strategy team in our Cambridge office. He has over 30 years of forecasting and quantitative market research experience within the life sciences industry.",
                link: "/leadership-doug-wilson/",
            },
        ],
    },
    {
        id: 7,
        slug: "estimating-bolus-patients",
        title: "Estimating Bolus Patients",
        description:
            "Bolus demand in the pharmaceutical industry represents a sudden and substantial increase in demand that occurs during the drug’s launch. This surge is primarily driven by physicians prescribing the therapy to a group of patients who have eagerly anticipated the drug’s availability.",
        backgroundImage:
            "https://viscadia.com/wp-content/uploads/2024/01/Frame-24-1.webp",
        alt: "Bolus Patients Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2023/08/Group-82-1.png",
        videoCover: "https://viscadia.com/wp-content/uploads/2023/08/Group-82-1.png",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2023/08/Group-82-1.png 923w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-1-300x224.png 300w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-1-768x574.png 768w",
        videoCoverSizes: "(max-width: 514px) 100vw, 514px",
        keyTakeaways: [
            "Introduction to forecast methods",
            "Factors contributing to bolus demand",
            "Types of bolus demand",
        ],
        webinarVideo: {
            image: {
                src: "https://viscadia.com/wp-content/uploads/2023/08/Group-82-1.png",
                alt: "Bolus Patients Webinar Video",
                width: 514,
                height: 384,
                srcSet:
                    "https://viscadia.com/wp-content/uploads/2023/08/Group-82-1.png 923w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-1-300x224.png 300w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-1-768x574.png 768w",
                sizes: "(max-width: 514px) 100vw, 514px",
            },
            form: {
                id: "wpforms-form-30109",
                fields: [
                    {
                        type: "name",
                        label: "Name",
                        required: true,
                        subfields: [
                            {
                                id: "wpforms-30109-field_0",
                                name: "wpforms[fields][0][first]",
                                label: "First",
                                type: "text",
                            },
                            {
                                id: "wpforms-30109-field_0-last",
                                name: "wpforms[fields][0][last]",
                                label: "Last",
                                type: "text",
                            },
                        ],
                    },
                    {
                        type: "email",
                        id: "wpforms-30109-field_1",
                        name: "wpforms[fields][1]",
                        label: "Work Email",
                        required: true,
                    },
                    {
                        type: "text",
                        id: "wpforms-30109-field_8",
                        name: "wpforms[fields][8]",
                        label: "Company Name",
                        required: true,
                    },
                    {
                        type: "number",
                        id: "wpforms-30109-field_6",
                        name: "wpforms[fields][6]",
                        label: "Telephone",
                        required: true,
                    },
                ],
                hiddenFields: {
                    recaptcha: "",
                    formId: "30109",
                    pageTitle: "Estimating Bolus Patients",
                    pageUrl: "https://viscadia.com/estimating-bolus-patients/",
                    urlReferer: "https://viscadia.com/webinars/",
                    pageId: "29449",
                    postId: "29449",
                    popupId: "30113",
                },
            },
        },
        speakers: [
            {
                name: "Satish K. Kauta",
                title: "Founder & CEO",
                image: "https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1-1.webp",
                description:
                    "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and Abbvie, Satish also has deep experience in market research, new product planning, and business development.",
                link: "/leadership-satish-k-kauta/",
            },
            {
                name: "Anindya Roy",
                title: "Principal",
                image: "https://viscadia.com/wp-content/uploads/2023/12/anindya.webp",
                description:
                    "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
                link: "/leadership-anindya-roy/",
            },
        ],
    },
    {
        id: 8,
        slug: "key-patient-flow-constructs-in-breast-cancer",
        title: "Key Patient Flow Constructs in Breast Cancer",
        description:
            "Breast Cancer is a complex disease. There are several disease types and subtypes making every patient’s journey unique. It is critical to design a patient flow model that is comprehensive, dynamic, and clear.",
        backgroundImage:
            "https://viscadia.com/wp-content/uploads/2022/10/banner-image.png",
        alt: "Breast Cancer Patient Flow Webinar",
        thumbnail: "https://viscadia.com/wp-content/uploads/2023/08/Group-82-2.png",
        videoCover: "https://viscadia.com/wp-content/uploads/2023/08/Group-82-2.png",
        videoCoverSrcset:
            "https://viscadia.com/wp-content/uploads/2023/08/Group-82-2.png 898w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-2-300x226.png 300w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-2-768x579.png 768w",
        videoCoverSizes: "(max-width: 509px) 100vw, 509px",
        keyTakeaways: [
            "Breast Cancer treatment journey",
            "Key patient flow model design constructs",
            "Identification of risk within Breast Cancer commercial assessments",
        ],
        webinarVideo: {
            image: {
                src: "https://viscadia.com/wp-content/uploads/2023/08/Group-82-2.png",
                alt: "Breast Cancer Patient Flow Webinar Video",
                width: 509,
                height: 384,
                srcSet:
                    "https://viscadia.com/wp-content/uploads/2023/08/Group-82-2.png 898w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-2-300x226.png 300w, https://viscadia.com/wp-content/uploads/2023/08/Group-82-2-768x579.png 768w",
                sizes: "(max-width: 509px) 100vw, 509px",
            },
            form: {
                id: "wpforms-form-30109",
                fields: [
                    {
                        type: "name",
                        label: "Name",
                        required: true,
                        subfields: [
                            {
                                id: "wpforms-30109-field_0",
                                name: "wpforms[fields][0][first]",
                                label: "First",
                                type: "text",
                            },
                            {
                                id: "wpforms-30109-field_0-last",
                                name: "wpforms[fields][0][last]",
                                label: "Last",
                                type: "text",
                            },
                        ],
                    },
                    {
                        type: "email",
                        id: "wpforms-30109-field_1",
                        name: "wpforms[fields][1]",
                        label: "Work Email",
                        required: true,
                    },
                    {
                        type: "text",
                        id: "wpforms-30109-field_8",
                        name: "wpforms[fields][8]",
                        label: "Company Name",
                        required: true,
                    },
                    {
                        type: "number",
                        id: "wpforms-30109-field_6",
                        name: "wpforms[fields][6]",
                        label: "Telephone",
                        required: true,
                    },
                ],
                hiddenFields: {
                    recaptcha: "",
                    formId: "30109",
                    pageTitle: "Key Patient Flow Constructs in Breast Cancer",
                    pageUrl: "https://viscadia.com/key-patient-flow-constructs-in-breast-cancer/",
                    urlReferer: "https://viscadia.com/webinars/",
                    pageId: "29449",
                    postId: "29449",
                    popupId: "30113",
                },
            },
        },
        speakers: [
            {
                name: "Satish K. Kauta",
                title: "Founder & CEO",
                image: "https://viscadia.com/wp-content/uploads/2024/02/SKK-LinkedIn-1-1.webp",
                description:
                    "Satish is the Founder and CEO of Viscadia, with a career spanning more than 25 years in the life sciences industry. Having held forecasting leadership roles in global life science companies such as Pfizer and Abbvie, Satish also has deep experience in market research, new product planning, and business development.",
                link: "/leadership-satish-k-kauta/",
            },
            {
                name: "Shruti Gupta",
                title: "Director, Viscadia India",
                image: "https://viscadia.com/wp-content/uploads/2019/02/Shruti-Gupta_WEB_large.jpg",
                description:
                    "Shruti leads forecasting and commercial assessment teams in our New Delhi, India office. She has more than 13 years of analytical consulting experience for the pharmaceutical and biotech industry.",
                link: "/leadership-shruti-gupta/",
            },
            {
                name: "Anindya Roy",
                title: "Principal",
                image: "https://viscadia.com/wp-content/uploads/2023/07/Anindya-Roy_WEB_large-398x238-1.webp",
                description:
                    "Anindya leads the forecasting and business strategy team in our Cambridge office. He has more than 15 years of analytical consulting experience for the pharmaceutical and biotechnology industry.",
                link: "/leadership-anindya-roy/",
            },
        ],
    },
];

export default function WebinarPage() {
    const { slug } = useParams();
    const [selectedSlug] = useState(slug); // Removed setSelectedSlug as it's unused
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const togglePopup = () => {
        setIsPopupOpen(!isPopupOpen);
    };

    // Find the webinar matching the selected slug
    const webinar = webinars.find((w) => w.slug === selectedSlug);
    if (!webinar) {
        return (
            <div className="font-arial min-h-screen flex flex-col">
                <Navbar />
                <div className="flex flex-col items-center justify-center h-[80vh]">
                    <h2 className="text-[#133D65] text-3xl font-semibold">Webinar Not Found</h2>
                    <p className="text-[#63666A] text-lg mt-4">The requested webinar could not be found.</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="font-arial min-h-screen flex flex-col">
            <Navbar />
            <div
                className="flex flex-col md:flex-row w-full bg-white bg-[url('https://viscadia.com/wp-content/uploads/2024/09/Pills-Map.png')] bg-no-repeat bg-[top_right] bg-contain transition-all duration-300 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8"
            >
                {/* Left Content Container */}
                <div className="flex flex-col w-full md:w-1/2 py-12 px-4 sm:px-6 md:px-24 lg:px-24">
                    <h2 className="text-[#133D65] text-3xl font-semibold leading-tight sm:text-2xl xs:text-2xl xs:text-left">
                        {webinar.title}
                    </h2>
                    <p className="text-[#63666A] text-base mt-4 sm:text-sm font-light xs:text-sm">
                        {webinar.description}
                    </p>
                </div>
                {/* Right Image Container */}
                <div
                    className="flex w-full md:w-1/2 bg-no-repeat bg-[top_right] bg-contain min-h-[300px]"
                    style={{ backgroundImage: `url('${webinar.thumbnail}')` }}
                ></div>
            </div>
            <div
                className="flex flex-row flex-wrap min-h-[400px] bg-[url('https://viscadia.com/wp-content/uploads/2024/09/Pharmacy.png')] bg-no-repeat bg-cover bg-[top_left] max-w-[1440px] mx-auto transition-all duration-300 md:bg-[top_center] max-md:bg-[top_right] max-md:min-h-0 max-md:py-10 max-md:px-5"
            >
                <div className="flex justify-center w-full">
                    <div className="flex flex-col items-center py-10">
                        <h2 className="text-white text-4xl font-semibold leading-[35px] md:text-3xl max-md:text-xl max-md:leading-[1em] max-md:text-center">
                            Key Takeaways
                        </h2>
                        <ul className="flex flex-col gap-3 mt-6">
                            {webinar.keyTakeaways.map((takeaway, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className="mt-1"
                                    >
                                        <path
                                            d="M10 15.172l-3.586-3.586-1.414 1.414L10 18l7-7-1.414-1.414L10 15.172z"
                                            fill="#ffffff"
                                        />
                                    </svg>
                                    <span className="text-white text-base">{takeaway}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <div className="flex flex-col py-10 transition-all duration-300">
                <div className="flex flex-col items-center">
                    <div id="webinar_in"></div>
                    <h2 className="text-[#133D65] font-['Inter'] text-4xl font-semibold mt-10 mb-6 max-md:text-2xl">
                        Webinar Video
                    </h2>
                    <div className="font-sans max-w-[681px] mx-auto w-full">
                        <div className="cursor-pointer" onClick={togglePopup}>
                            <img
                                decoding="async"
                                src={webinar.videoCover || webinar.webinarVideo?.image.src}
                                className="w-full h-auto"
                                alt={webinar.alt || webinar.webinarVideo?.image.alt}
                                srcSet={webinar.videoCoverSrcset || webinar.webinarVideo?.image.srcSet}
                                sizes={webinar.videoCoverSizes || webinar.webinarVideo?.image.sizes}
                            />
                        </div>
                        {isPopupOpen && (
                            <div className="fixed inset-0 bg-black/50 z-[1000] flex items-center justify-center transition-opacity duration-300">
                                <div className="relative bg-white p-8 rounded-lg shadow-2xl w-[95%] max-w-[600px] min-w-[300px] max-h-[90vh] overflow-y-auto">
                                    <h2 className="text-center text-[#bd302b] font-['Roboto'] font-light text-3xl leading-tight mb-6">
                                        To watch the video, please submit the form below:
                                    </h2>
                                    <form
                                        className="wpforms-validate flex flex-col gap-4"
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            alert("Form submitted!");
                                        }}
                                    >
                                        <div className="wpforms-field-container">
                                            <fieldset>
                                                <legend className="wpforms-field-label font-bold text-base">
                                                    Name <span className="wpforms-required-label text-[#bd302b]">*</span>
                                                </legend>
                                                <div className="flex flex-wrap gap-4">
                                                    <div className="w-[calc(50%-0.5rem)]">
                                                        <input
                                                            type="text"
                                                            name="wpforms[fields][0][first]"
                                                            className="w-full p-2 bg-[#f8f7f7] text-sm border border-[#6D6D6D] rounded focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
                                                            placeholder="First"
                                                            required
                                                        />
                                                        <label className="block mt-1 text-sm font-bold">First</label>
                                                    </div>
                                                    <div className="w-[calc(50%-0.5rem)]">
                                                        <input
                                                            type="text"
                                                            name="wpforms[fields][0][last]"
                                                            className="w-full p-2 bg-[#f8f7f7] text-sm border border-[#6D6D6D] rounded focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
                                                            placeholder="Last"
                                                            required
                                                        />
                                                        <label className="block mt-1 text-sm font-bold">Last</label>
                                                    </div>
                                                </div>
                                            </fieldset>
                                            <div className="wpforms-field mb-4">
                                                <label className="wpforms-field-label font-bold text-sm">
                                                    Work Email <span className="wpforms-required-label text-[#bd302b]">*</span>
                                                </label>
                                                <input
                                                    type="email"
                                                    name="wpforms[fields][1]"
                                                    className="w-full p-2 bg-[#f8f7f7] text-sm border border-[#6D6D6D] rounded focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
                                                    required
                                                />
                                            </div>
                                            <div className="wpforms-field mb-4">
                                                <label className="wpforms-field-label font-bold text-sm">
                                                    Company Name <span className="wpforms-required-label text-[#bd302b]">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    name="wpforms[fields][8]"
                                                    className="w-full p-2 bg-[#f8f7f7] text-sm border border-[#6D6D6D] rounded focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
                                                    required
                                                />
                                            </div>
                                            <div className="wpforms-field mb-4">
                                                <label className="wpforms-field-label font-bold text-sm">
                                                    Telephone <span className="wpforms-required-label text-[#bd302b]">*</span>
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="wpforms[fields][6]"
                                                    className="w-full p-2 bg-[#f8f7f7] text-sm border border-[#6D6D6D] rounded focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-10"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="wpforms-submit-container">
                                            <input type="hidden" name="wpforms[id]" value="30109" />
                                            <input type="hidden" name="page_title" value={webinar.title} />
                                            <input type="hidden" name="page_url" value={`https://viscadia.com/${webinar.slug}/`} />
                                            <input type="hidden" name="url_referer" value="https://viscadia.com/webinars/" />
                                            <input type="hidden" name="page_id" value="29449" />
                                            <input type="hidden" name="wpforms[post_id]" value="29449" />
                                            <button
                                                type="submit"
                                                className="wpforms-submit bg-[#BD302B] text-white text-lg font-medium py-3 px-5 mt-4 w-full rounded hover:bg-[#8b0e0a] transition-colors duration-200"
                                            >
                                                Submit
                                            </button>
                                        </div>
                                    </form>
                                    <button
                                        className="absolute h-8 w-8 right-[-12px] top-[-12px] text-white font-['Arial'] font-light text-xl leading-6 border-2 border-white rounded-full shadow-md bg-black flex items-center justify-center"
                                        onClick={togglePopup}
                                        aria-label="Close"
                                    >
                                        ×
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="bg-white py-10 px-6 md:px-24 lg:px-48">
                <div className="text-center mb-10">
                    <h2 className="text-[#133D65] font-['Open_Sans'] text-4xl md:text-5xl font-semibold">
                        {webinar.speakers.length > 1 ? "Speakers" : "Speaker"}
                    </h2>
                </div>
                <div className="flex flex-col md:flex-row justify-center gap-10 max-w-6xl mx-auto">
                    {webinar.speakers.map((speaker, index) => (
                        <a
                            key={index}
                            href={speaker.link}
                            className="group relative flex flex-col w-full max-w-[400px] bg-white hover:shadow-lg transition-shadow duration-300"
                        >
                            <div
                                className="min-h-[250px] bg-cover bg-center bg-no-repeat"
                                style={{ backgroundImage: `url('${speaker.image}')` }}
                            >
                                <div className="hidden group-hover:flex min-h-[250px] bg-[#163D66]/80 flex-col justify-between p-5 text-white transition-opacity duration-200">
                                    <p className="text-sm">{speaker.description}</p>
                                    <p className="text-sm">Click to learn more &gt;</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 text-center py-4">
                                <h4 className="text-[#163D66] font-['Open_Sans'] text-xl font-semibold group-hover:text-[#E6B02D] transition-colors duration-300">
                                    {speaker.name}
                                </h4>
                                <p className="text-[#63666A] text-base">{speaker.title}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
