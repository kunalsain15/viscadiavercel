import React from 'react'

const SectionOne = () => {
  return (
    <div>
      <div className='h-[480px] w-full bg-black relative text-white bannerHeight1293'>
        <img
          className='h-full w-full opacity-40'
          src="/whoweare.png"
        />
        {/* overlay text */}
        <div className="h-full w-full absolute top-0 left-0 z-10">
          <div className="2xl:max-w-[1400px] banner1293 md:max-w-[85%] flex justify-end h-[70%] flex-col mx-auto">
            <h2 className="md:text-[33px] font-extralight">Who We Serve</h2>
            <h3 className="text-[52px] leading-14 font-[300]">
              Meeting unique, complex <br /> forecasting needs for <br /> companies like yours
            </h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SectionOne
