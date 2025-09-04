import SectionOne from '@/components/marketResearch/SectionOne'
import SectionThree from '@/components/marketResearch/SectionThree'
import SectionTwo from '@/components/marketResearch/SectionTwo'
import RendererCardDesingTwo from '@/components/resuseable/RendererCardDesingTwo'
import { marketResearchCardData } from '@/data/marketResearchCardData'
import React from 'react'

const page = () => {
  return (
    <div>
      <SectionOne/>
      <SectionTwo/>
      <RendererCardDesingTwo data={marketResearchCardData || []}/>
      <SectionThree/>
    </div>
  )
}

export default page
