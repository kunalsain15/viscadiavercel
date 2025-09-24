"use client"

import Challenge from '@/components/caseStudies/Challenge'
import DetailsSectionOne from '@/components/caseStudies/DetailsSectionOne'
import React, { useState } from 'react'
import { useParams } from "next/navigation";
import { caseStudyDetailsData } from '@/data/caseStudy';
import Approach from '@/components/caseStudies/Approach';
import Outcome from '@/components/caseStudies/Outcomes';
import DownloadWhitePaper from '@/components/resuseable/DownloadWhitepaper';
import PreddownloadPopupCaseStudy from '@/components/resuseable/PreddownloadPopupCaseStudy';

const page = () => {
     const { slug } = useParams();
     
    const makeSlug = (str) =>
      str
        ?.toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
  
    const data = caseStudyDetailsData.find((item) => makeSlug(item.urlTitle) === slug);
    const [pdfLink,setPdfLink] = useState(null)
    const [isDownloadFormOpen,setisDownloadFomrOpen] = useState(false)
    const [isSubmited,setIsSubmited] = useState(false)
    const [request_type,setRequest_type] = useState("casestudy")
    const [document_id,setDocument_id] = useState(0)
  return (
    <div>
      <DetailsSectionOne data={data}/>
      <div className='w-full text-center flex justify-center items-center bg-stone-100 leading-7 py-15'>
        <p className='text-center 2xl:max-w-[1400px] md:max-w-[80%] mainColor text-[24px] font-light'>{data?.mainSubtitle}</p>
      </div>
      
      <Challenge challenges={data?.challenges}/>
      <Approach approach={data?.approach}/>
      <Outcome outcome={data?.outcomes}/>
      {isDownloadFormOpen &&  <DownloadWhitePaper
       title={'Case Study'}
       setisDownloadFomrOpen={setisDownloadFomrOpen}
       setIsSubmited={setIsSubmited}
       subTitle={data?.urlTitle}
       request_type={request_type}
       document_id={document_id}

       />}
       {isSubmited && <PreddownloadPopupCaseStudy setIsSubmited={setIsSubmited} link={pdfLink}/>}
     
      <div className='h-[100px] bg-white w-full flex justify-center items-center'>
        <button onClick={()=> {
          setPdfLink(data?.pdf)
          setRequest_type("casestudy")
          setDocument_id(data?.id)
          setisDownloadFomrOpen(true)
        }} className='mainBg text-[17px] font-light px-4 py-2 flex justify-center items-center'>DOWNLOAD CASE STUDY</button>
      </div>
    </div>
  )
}

export default page
