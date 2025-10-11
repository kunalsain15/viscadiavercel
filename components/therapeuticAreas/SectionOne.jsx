import Link from 'next/link'
import React from 'react'

const SectionOne = () => {
  return (
   <div>
  <div className='h-[480px] w-full bg-black relative text-white bannerHeight1293'>
    <img
      className='h-full w-full opacity-40'
      src="/therapeutic-areas.png"
    />
    {/* overlay text */}
    <div className="h-full w-full absolute top-0 left-0 z-10">
      <div className="2xl:max-w-[1400px] banner1293 md:max-w-[85%] flex justify-end h-[80%] flex-col mx-auto">
        <h2 className="md:text-[31px] font-extralight">Therapeutic Areas</h2>
        <h3 className="text-[48px] leading-12 font-[300]">
          Expertise in a wide variety of <br /> complex conditions and <br /> therapies
        </h3>
      </div>
    </div>
  </div>
</div>

  
  )
}

export default SectionOne
