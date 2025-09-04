import SectionOne from '@/components/cycleSupport/SectionOne'
import SectionTwo from '@/components/cycleSupport/SectionTwo'
import SectionThree from '@/components/marketResearch/SectionThree'
import RendererCardDesingTwo from '@/components/resuseable/RendererCardDesingTwo'
import { CycleSupportsData } from '@/data/CycleSupportsData'
import React from 'react'

const page = () => {
  return (
    <div>
      <SectionOne/>
      <SectionTwo/>
      <RendererCardDesingTwo data={CycleSupportsData}/>
      <SectionThree/>
    </div>
  )
}

export default page
