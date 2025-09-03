"use client"

import Challenge from '@/components/caseStudies/Challenge'
import DetailsSectionOne from '@/components/caseStudies/DetailsSectionOne'
import React from 'react'
import { useParams } from "next/navigation";
import { caseStudyDetailsData } from '@/data/caseStudy';
import Approach from '@/components/caseStudies/Approach';
import Outcome from '@/components/caseStudies/Outcomes';

const page = () => {
     const { slug } = useParams();
     console.log(slug);
     
    const makeSlug = (str) =>
      str
        ?.toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
  
    const data = caseStudyDetailsData.find((item) => makeSlug(item.urlTitle) === slug);
  return (
    <div>
      <DetailsSectionOne data={data}/>
      <Challenge challenges={data?.challenges}/>
      <Approach approach={data?.approach}/>
      <Outcome outcome={data?.outcomes}/>
    </div>
  )
}

export default page
