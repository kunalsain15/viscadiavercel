
"use client"
import React from 'react'

const LeaderShipBanner = () => {
    return (
        <div>
            <div className="relative w-full h-[400px] bg-cover bg-center" style={{ backgroundImage: "url('/casestudies/vis_hero_interior_LEADERSHIP-2.gif')" }}>
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-6 sm:px-28 space-y-4">
                    <p className="text-white text-sm sm:text-3xl font-light tracking-wide">
                        Leadership</p>
                    <h1 className="text-white font-light tracking-wide text-2xl sm:text-4xl md:text-5xl max-w-2xl">
                        Providing deep therapeutic, industry, and analytical expertise
                    </h1>
                </div>
            </div>
            </div>
    )
}

export default LeaderShipBanner