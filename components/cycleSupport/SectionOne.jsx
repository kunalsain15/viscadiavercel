import Link from 'next/link'
import React from 'react'

const SectionOne = () => {
  return (
   <div>
     <div className='h-[430px] w-full bg-black relative text-white'>
        <img className='h-full w-full object-cover opacity-60' autoPlay muted src="./aboutAssets/vis_hero_interior_ABOUT.gif"/>
        {/* overlay text  */}
        <div className='h-full w-full absolute top-0 left-0 z-10'>
           <div className='2xl:max-w-[1400px] md:max-w-[85%] flex justify-end h-[70%] flex-col mx-auto'>
             <h2 className='md:text-[33px] font-extralight'>Forecasting Solutions</h2>
            <h3 className=' text-[52px] leading-14 font-[300]'>Operational and strategic <br /> support in key business <br /> processes</h3>
           </div>
        </div>
    </div>
    <div className='bg-white h-[40px] flex justify-center items-center gap-3'>
        <Link href={'market-research'} className='text-sm mainColor font-light'>
        Market Research
        </Link>
        <Link href={'demand-studies'} className='text-sm mainColor font-light'>
        Demand Studies
        </Link>
        <Link href={'models-and-platforms'} className='text-sm mainColor font-light'>
        Models and Platforms
        </Link>
        <Link href={'cycle-support'} className='text-sm text-stone-500 font-light'>
        Cycle Support
        </Link>
    </div>
   </div>
  )
}

export default SectionOne
