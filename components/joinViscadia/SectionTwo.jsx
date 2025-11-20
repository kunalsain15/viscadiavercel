import React from "react";

const SectionTwo = () => {
  return (
    <div className=" w-full">
      <div className="bg-[#F4D35E]  w-full">
        <div className="md:min-h-[230px] mx-auto md:max-w-[85%] lg:px-0 px-3 2xl:max-w-[1200px] flex flex-col justify-start items-center">
          <img src="./joinViscadia/qouteIcon.png" alt="" />
          <q className="text-center text-xl sm:text-[24px] font-light leading-[28px] mt-5">
            As someone who thrives in team settings, I felt right at home in
            Viscadia’s collaborative culture. Challenging projects, experienced
            mentors, and engaging travel opportunities ensure that you are
            always learning and growing.
          </q>
          <p className="text-center text-[23px] font-light leading-[25px] mt-5">
            Consultant
          </p>
        </div>
      </div>

      <div className="md:max-w-[81%] 2xl:max-w-[1400px]  mx-auto mb-10">
        <div className="w-full min-h-[300px] sm:flex gap-10 sm:px-0 px-3 my-6 sm:my-12 flex-row-reverse">
          <div className="sm:w-[50%]">
            <img
              className="h-full"
              src="./joinViscadia/Screen-Shot-2021-03-30-at-2.46.44-PM-1-768x431.png"
              alt=""
            />
          </div>
          <div className="sm:w-[50%] flex flex-col sm:mt-0 mt-4 justify-center">
            <h2 className="text-[32px] lg:text-[38px] font-light">
              10 Years and Counting
            </h2>
            <p className="sm:text-[24px] text-xl font-light mt-3">
              In 2020, Viscadia celebrated an important milestone, our 10th
              anniversary. To celebrate we created a video that reflects on the
              important milestones along the way and the people who helped us
              get there.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#ECECEE] w-full">
        <div className="min-h-[210px] pb-11 mx-auto md:max-w-[84%] 2xl:max-w-[1400px] flex flex-col justify-start items-center">
          <img
            src="./joinViscadia/qouteIcon.png"
            alt=""
            className="h-[60px] w-[60px]"
          />
          <q className="text-center text-[18px] sm:text-[24px] font-light leading-[28px] mt-5">
            I started my career at a place where the analytics tasks were always
            highly structured, leaving little room for creativity. I enjoy
            working at Viscadia in a supportive environment that encourages me
            to innovate and solve unstructured business problems. The collegial
            work culture soon instilled in me a sense of responsibility for my
            team — and their constant support helped me excel in my role and
            grow as a professional.
          </q>
          <p className="text-center text-[23px] font-light leading-[25px] mt-5">
            Associate
          </p>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
