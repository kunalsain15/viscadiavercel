"use client";
import React from "react";
import CommonBanner from "@/components/resuseable/CommonBanner";
import LeadershipSection from "@/components/leaderShipSection/LeadershipSection";
import Head from "next/head";
function LeadershipPage() {
  return (
    <>
      <Head>
        <title>Meet Our Leadership Team | Viscadia</title>
        <meta
          name="description"
          content="Get to know the experienced leaders guiding Viscadia's commitment to excellence in forecasting solutions for the life sciences industry."
        />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <link rel="canonical" href="https://viscadia.com/leadership/" />

        {/* Open Graph */}
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Meet Our Leadership Team | Viscadia"
        />
        <meta
          property="og:description"
          content="Get to know the experienced leaders guiding Viscadia's commitment to excellence in forecasting solutions for the life sciences industry."
        />
        <meta property="og:url" content="https://viscadia.com/leadership/" />
        <meta property="og:site_name" content="Viscadia" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="4 minutes" />

        {/* Structured Data / Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebPage",
                  "@id": "https://viscadia.com/leadership/",
                  url: "https://viscadia.com/leadership/",
                  name: "Meet Our Leadership Team | Viscadia",
                  isPartOf: {
                    "@id": "https://viscadia.com/#website",
                  },
                  datePublished: "2024-07-09T15:45:50+00:00",
                  dateModified: "2025-07-07T03:02:29+00:00",
                  description:
                    "Get to know the experienced leaders guiding Viscadia's commitment to excellence in forecasting solutions for the life sciences industry.",
                  breadcrumb: {
                    "@id": "https://viscadia.com/leadership/#breadcrumb",
                  },
                  inLanguage: "en-US",
                  potentialAction: [
                    {
                      "@type": "ReadAction",
                      target: ["https://viscadia.com/leadership/"],
                    },
                  ],
                },
                {
                  "@type": "BreadcrumbList",
                  "@id": "https://viscadia.com/leadership/#breadcrumb",
                  itemListElement: [
                    {
                      "@type": "ListItem",
                      position: 1,
                      name: "Home",
                      item: "https://viscadia.com/",
                    },
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: "Leadership",
                    },
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://viscadia.com/#website",
                  url: "https://viscadia.com/",
                  name: "Viscadia",
                  description: "Forecasting Confidence",
                  potentialAction: [
                    {
                      "@type": "SearchAction",
                      target: {
                        "@type": "EntryPoint",
                        urlTemplate:
                          "https://viscadia.com/?s={search_term_string}",
                      },
                      queryInput: {
                        "@type": "PropertyValueSpecification",
                        valueRequired: true,
                        valueName: "search_term_string",
                      },
                    },
                  ],
                  inLanguage: "en-US",
                },
              ],
            }),
          }}
        />
      </Head>

      <CommonBanner />
      <LeadershipSection />
    </>
  );
}

export default LeadershipPage;
