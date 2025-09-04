import SectionThree from '@/components/marketResearch/SectionThree'
import SectionOne from '@/components/modelsAndPlatforms/SectionOne'
import SectionTwo from '@/components/modelsAndPlatforms/SectionTwo'
import RendererCardDesingTwo from '@/components/resuseable/RendererCardDesingTwo'
import { modelsAndPlatforms } from '@/data/modelsAndPlatforms'

import React from 'react'

const page = () => {
  return (
    <div>
      <SectionOne/>
      <SectionTwo/>
       <RendererCardDesingTwo data={modelsAndPlatforms || []}/>
       <SectionThree/>
    </div>
  )
}

export default page
