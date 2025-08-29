
import React from 'react'
import CommonNavbar from "@/component/CommonNavbar";
import LeaderShipBanner from "@/component/LeaderShipBanner";
import LeadershipSection from '@/component/LeadershipSection';
const page = () => {
  return (
    <div>
      <CommonNavbar />
      <LeaderShipBanner />
      <LeadershipSection />
    </div>
  )
}

export default page