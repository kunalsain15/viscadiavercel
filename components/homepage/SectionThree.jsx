import React from 'react'

const SectionThree = () => {
  return (
    <div className='2xl:max-w-[1400px] mt-20 md:max-w-[85%] mx-auto min-h-[400px] flex md:flex-row flex-col mb-20'>
      <div className='md:w-[75%] h-full'>
        <h3 className='text-[40px] leading-[45px] font-light'>
            The Devil is in the Details - A Checklist for Developing Successful EU Pharma and MedTech Forecasts
        </h3>
        <p className='text-[18px] leading-[30px] mt-5 font-light'>Discover how Viscadia’s presence and experience in the EU empowers European Pharma and MedTech companies to elevate their forecasting strategies. We discuss the complex dynamics of EU markets and the unique forecasting approaches required to succeed. Our experts share industry insights and proven methodologies, highlighting how Viscadia’s global forecasting expertise enables more accurate, actionable forecasts tailored to European needs. With a dedicated presence in Lucerne, Switzerland, Viscadia is poised to provide local support and deeper insights, helping clients achieve forecasting excellence across the European life sciences sector.</p>

        <button className='mainBg border-0  w-[220px] font-light mt-10 h-[40px] flex justify-center items-center'>WATCH WEBINAR NOW</button>
      </div>
      <div className='md:w-[25%] h-full flex justify-end'>
        <img className='w-[90%]' src="./homeAssets/Viscadia-Opens-European-Offices.png" alt="" />
      </div>
    </div>
  )
}

export default SectionThree
