"use client"

import Challenge from '@/components/caseStudies/Challenge'
import DetailsSectionOne from '@/components/caseStudies/DetailsSectionOne'
import React, { useState } from 'react'
import { useParams } from "next/navigation";
import { caseStudyDetailsData } from '@/data/caseStudy';
import Approach from '@/components/caseStudies/Approach';
import Outcome from '@/components/caseStudies/Outcomes';
import DownloadWhitePaper from '@/components/resuseable/DownloadWhitepaper';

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
    const [pdfLink,setPdfLink] = useState(null)
  return (
    <div>
      <DetailsSectionOne data={data}/>
      <div className='w-full text-center flex justify-center items-center bg-stone-100 leading-7 py-15'>
        <p className='text-center 2xl:max-w-[1400px] md:max-w-[80%] mainColor text-[24px] font-light'>{data?.mainSubtitle}</p>
      </div>
      
      <Challenge challenges={data?.challenges}/>
      <Approach approach={data?.approach}/>
      <Outcome outcome={data?.outcomes}/>
      {pdfLink &&  <DownloadWhitePaper title={'Case Study'} pdfLink={pdfLink} setPdfLink={setPdfLink} subTitle={data?.urlTitle}/>}
     
      <div className='h-[100px] bg-white w-full flex justify-center items-center'>
        <button onClick={()=> setPdfLink(data?.pdf)} className='mainBg text-[17px] font-light px-4 py-2 flex justify-center items-center'>DOWNLOAD CASE STUDY</button>
      </div>
    </div>
  )
}

export default page
