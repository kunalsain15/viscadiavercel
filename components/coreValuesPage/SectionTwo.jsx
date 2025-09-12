import React from 'react'

const SectionTwo = () => {
  const data = [
    {
      img: "./coreValuesAssets/Resilience.svg",
      title: "Resilience",
      descripton: "We work as a team and rise to the challenge, whether it’s for a client, a colleague, or our communities."
    },
    {
      img: "./coreValuesAssets/Innovation.svg",
      title: "Innovation",
      descripton: "We push ourselves to deliver new and innovative methodologies to provide the best solutions for our clients and for communities fighting health and educational disparities around the world."
    },
    {
      img: "./coreValuesAssets/shared-success.svg",
      title: "Shared Success",
      descripton: "Driving success for our clients is the most important benchmark of performance. We celebrate our colleagues’ success and share our time, talents and financial resources with charitable organizations that serve our communities."
    },
    {
      img: "./coreValuesAssets/Excellence.svg",
      title: "Excellence",
      descripton: "We are servant leaders at our core. We raise the bar for excellence in all that we do for our clients, our colleagues and our communities."
    },
  ]
  return (
    <div className=' mx-auto'>
      <div className='md:max-w-[85%] 2xl:max-w-[1400px] py-10 mx-auto'>
        <h2 className='text-center text-[38px] font-light '>Our "R.I.S.E." core values drive our vision and success</h2>
        <div className='mx-auto md:max-w-[80%] min-h-[600px] flex py-10 flex-col items-center'>
          {data.map((el, index) => {
            return (
              <div key={index} className='my-4 h-[160px] w-full flex justify-between'>
                <img className='h-[130px] object-contain w-[20%]' src={el.img} alt={el.img} />
                <div className='w-[75%]  h-full'>
                  <h3 className='text-[40px] font-light'>{el.title}</h3>
                  <p className='text-[17px] font-light text-stone-800'>{el.descripton}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className='w-full bg-stone-200'>
        <div className='md:max-w-[85%] 2xl:max-w-[1400px] min-h-[400px] py-18 mx-auto'>
          <h3 className='text-[41px] font-light text-center mainColor'>“At Viscadia our core values drive the success of our clients, colleagues, and community. This integrated and overarching approach ensures that we are always aligned in our shared vision of success.”</h3>

          <h5 className='text-[22px] mt-10 text-center font-medium'>Satish K. Kauta</h5>
          <p className='text-[18px] text-center font-light'>Founder & CEO</p>
        </div>
      </div>
    </div>
  )
}

export default SectionTwo
