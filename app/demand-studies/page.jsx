import SectionOne from '@/components/demandStudies/SectionOne'
import SectionThree from '@/components/demandStudies/SectionThree'
import SectionTwo from '@/components/demandStudies/SectionTwo'
import RendererCardDesingTwo from '@/components/resuseable/RendererCardDesingTwo'
import { demandStudiesData } from '@/data/demandStudiesData'
import React from 'react'

const page = () => {
  return (
    <div>
      <SectionOne/>
      <SectionTwo/>
      <RendererCardDesingTwo data={demandStudiesData || []}/>
      <SectionThree/>
    </div>
  )
}

export default page
