
"use client";
import React from "react";
import "swiper/css";
import "swiper/css/pagination";
import CommonSwiperSection from "@/components/lifeAtViscadia/CommonSwiperSection";
import Link from "next/link";
const PeopleFirstSection = () => {
    return (
        <div>
            <div>
                <div className="relative w-full h-[400px] bg-cover bg-center" style={{ backgroundImage: "url('/lifeAtViscadia/vis_hero_interior_JOIN.gif')" }}>
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-6 sm:px-28 space-y-4">
                        <h2 className="text-white text-sm sm:text-3xl font-light tracking-wide">
                            Life at Viscadia</h2>
                        <p className="text-white font-light tracking-wide text-2xl sm:text-4xl md:text-5xl ">
                            Working together towards shared success
                        </p>
                    </div>
                </div>
            </div>
            {/* Section 1 → Image Left */}
            <CommonSwiperSection
                slides={[
                    { img: "/lifeAtViscadia/our-people-first-philosophy-outwards-four.webp" },
                    { img: "/lifeAtViscadia/our-people-first-philosophy-outwards.webp" },
                    { img: "/lifeAtViscadia/our-people-first-philosophy.webp" },
                    { img: "/lifeAtViscadia/people-img2.webp" }
                ]}
                title="Our People First Philosophy"
                description="Viscadia embraces a People First philosophy for all its processes and policies. This entails three core principals: empathy, genuine care and shared success. We believe that a positive employee experience spreads outwards."
            />

            {/* Section 2 → Image Right */}
            <CommonSwiperSection
                slides={[
                    { img: "/lifeAtViscadia/serving_communities/serving_community.webp" },
                    { img: "/lifeAtViscadia/serving_communities/community-img3.webp" },
                    { img: "/lifeAtViscadia/serving_communities/community-img4.webp" },
                ]}
                title="Serving our Communities"
                description="We understand the power of having a strong vision for a brighter future. We invest our time, energy, and resources in supporting the right causes and making our world a better place."
                reverse
            />

            <CommonSwiperSection
                slides={[
                    { img: "/lifeAtViscadia/team-img.webp" },
                    { img: "/lifeAtViscadia/our-people-first-philosophy-outwards.webp" },
                    { img: "/lifeAtViscadia/serving_communities/community-img4.webp" },
                ]}
                title="Team Building & Events"
                description="Quality of life is incredibly important - especially when you work in a highly competitive growth industry. We are dedicated to promoting positive and supportive work environments and inculcating healthy work-life balance. Our team-building initiatives foster collaboration and open communication."
            />


            <div className="bg-[#E7E7E7] py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto text-center">
                    <div className="flex flex-col items-center">
                        {/* Icon */}
                        <div className="text-[#BD302B] text-4xl mb-4">
                            <img src="/lifeAtViscadia/logo/Viscadia-Volunteers.png" />
                        </div>
                        <h2 className="text-[24px] font-light mb-4">
                            Learn more about our core values
                        </h2>
                        {/* <button className=" font-light tracking-wider text-white rounded-none px-6 py-3 bg-[#BD302B]">
                            Learn More
                        </button>
                      */}
                        <Link href="/core-values">
                            <button className="font-light cursor-pointer hover:bg-[#a71d18] tracking-wider text-white rounded-none px-6 py-3 bg-[#BD302B]">
                                Learn More
                            </button>
                        </Link>

                    </div>

                    <div className="flex flex-col items-center">
                        <div className="text-[#BD302B] text-4xl mb-4">
                            <img src="/lifeAtViscadia/logo/learn_about.png" />
                        </div>
                        <h2 className="text-[24px] font-light mb-4">
                            Learn more about Viscadia Volunteers
                        </h2>

                        <Link href="/viscadia-volunteers">
                            <button className="font-light cursor-pointer hover:bg-[#a71d18] tracking-wider text-white rounded-none px-6 py-3 bg-[#BD302B]">
                                Learn More
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
            {/* Bottom Section */}
            <div className="text-center mt-14 mb-14">
                <h2 className="text-[38px] font-light text-black mb-4">Do you fit in?</h2>
                <Link href="/careers">
                    <button className="font-light  hover:bg-[#a71d18] cursor-pointer tracking-wide text-white rounded-none px-6 py-3 bg-[#BD302B]">
                        Apply Now
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default PeopleFirstSection;
