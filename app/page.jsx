import React from 'react'
import SectionOne from '../components/homepage/SectionOne'
import SectionTwo from '../components/homepage/SectionTwo'
import SectionThree from '../components/homepage/SectionThree'
import SectionFour from '../components/homepage/SectionFour'
import SectionFive from '@/components/homepage/SectionFive'
import SectionSix from '@/components/homepage/SectionSix'


const page = () => {
  return (
    <div className='h-full w-full mx-auto'>
      <SectionOne/>
      <SectionTwo/>
      <SectionThree/>
      <SectionFour/>
      <SectionFive/>
      <SectionSix/>
        
    </div>
  )
}

export default page
