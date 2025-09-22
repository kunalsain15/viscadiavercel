import Link from 'next/link'
import React from 'react'

const SectionThree = () => {
  return (
    <div className='md:max-w-[85%] 2xl:max-w-[1400px] min-h-[350px] pt-10 w-full mx-auto'>
        <h2 className='text-[40px] font-light text-center'>Empowering You with Confidence</h2>
        <p className='text-[19px] text-center font-light'>Through our integrated approach, we seamlessly combine our specialized forecasting capabilities with extensive market research experience to provide comprehensive end-to-end solutions. This powerful combination allows us to identify the key insights that drive your forecast. </p>
        <div className='w-full flex justify-center mt-10'>
         <Link href={'/contact-us'} className='className="mt-8 mainBg text-white text-[16px] font-light px-3 py-2 w-fit"'>Get in Touch</Link>
       </div>
    </div>
  )
}

export default SectionThree
