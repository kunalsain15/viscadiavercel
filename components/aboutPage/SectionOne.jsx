import React from 'react'

const SectionOne = () => {
  return (
   <div>
     <div className='h-[430px] w-full bg-black relative text-white'>
        <img className='h-full w-full object-cover opacity-60' autoPlay muted src="./aboutAssets/vis_hero_interior_ABOUT.gif"/>
        {/* overlay text  */}
        <div className='h-full w-full absolute top-0 left-0 z-10'>
           <div className='2xl:max-w-[1400px] md:max-w-[85%] flex justify-end h-[70%] flex-col mx-auto'>
             <h2 className='md:text-[33px] font-extralight'>About Us</h2>
            <h3 className=' text-[52px] leading-14 font-[300]'>Forecasting specialists for <br /> the life sciences industry</h3>
           </div>
        </div>
    </div>

    <div className='md:h-[380px] py-18 bg-white flex items-center 2xl:max-w-[1400px] md:max-w-[85%] mx-auto'>
      <div className='h-full md:w-[50%] px-3'>
        <h3 className='text-[31px] leading-[32px] mainColor font-light'>Our comprehensive, dynamic and clear forecasts drive optimized business planning and execution around the globe.</h3>
      </div>
      <div className='h-full md:w-[50%] px-3'>
        <p className='text-[17px] text-stone-700 font-light'>We leverage decades of experience to deliver custom forecast models that establish a solid foundation for accurately projecting product performance and they are agile, allowing for real-time scenario planning as the market landscape changes. </p>
        <p className='text-[17px] text-stone-700 font-light mt-5'>With teams in the United States, Switzerland, and India, we are well-equipped to provide the support global pharmaceutical and biotechnology companies need to make decisions quickly and with confidence.</p>
      </div>
    </div>
   </div>
  )
}

export default SectionOne
