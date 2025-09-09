import Link from 'next/link'
import React from 'react'

const SectionOne = () => {
  return (
     <div className='h-[430px] w-full bg-black relative text-white'>
        <img className='h-full w-full object-cover opacity-60' autoPlay muted src="./aboutAssets/vis_hero_interior_ABOUT.gif"/>
        {/* overlay text  */}
        <div className='h-full w-full absolute top-0 left-0 z-10'>
           <div className='2xl:max-w-[1400px] md:max-w-[85%] flex justify-end h-[70%] flex-col mx-auto'>
             <h2 className='md:text-[33px] font-extralight'>Therapeutic Areas</h2>
            <h3 className=' text-[52px] leading-14 font-[300]'>Expertise in a wide variety of <br /> complex conditions and <br /> therapies</h3>
           </div>
        </div>
    </div>
  
  )
}

export default SectionOne
