import React from "react";

const SectionTwo = () => {
  const data = [
    {
      img: "./therapeuticAreas/Asset-31.png",
      title: "CARDIOVASCULAR",
    },
    {
      img: "./therapeuticAreas/Asset-33.webp",
      title: "INFECTIOUS DISEASE",
    },
    {
      img: "./therapeuticAreas/Asset-34.webp",
      title: "RESPIRATORY / PULMONARY",
    },
    {
      img: "./therapeuticAreas/Asset-36.webp",
      title: "DERMATOLOGY",
    },
    {
      img: "./therapeuticAreas/Asset-37.webp",
      title: "INFLAMMATORY / PAIN",
    },
    {
      img: "./therapeuticAreas/Group-170-e1615488365369.webp",
      title: "TRANSPLANT",
    },
    {
      img: "./therapeuticAreas/Asset-38.webp",
      title: "GASTROENTEROLOGY",
    },
    {
      img: "./therapeuticAreas/Asset-39.webp",
      title: "ONCOLOGY",
    },
    {
      img: "./therapeuticAreas/Asset-41.webp",
      title: "UROLOGY",
    },
    {
      img: "./therapeuticAreas/Asset-42.webp",
      title: "GENETIC / BLOOD",
    },
    {
      img: "./therapeuticAreas/Asset-52-1.webp",
      title: "WOMEN'S HEALTH",
    },
    {
      img: "./therapeuticAreas/Asset-53-1.webp",
      title: "HORMONAL DISORDERS",
    },
  ];
  return (
    <div>
      <div className="min-h-[400px] w-full py-10">
        <div className="md:max-w-[85%] grid grid-cols-4 2xl:max-w-[1400px] mx-auto">
          {data?.map((el, index) => (
            <div
              key={index}
              className="h-[200px] border-b flex justify-center items-center flex-col gap-2"
            >
              <img src={el.img} alt={el.title} />
              <p className="text-[23px] font-light uppercase text-center">{el.title}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="md:max-w-[85%] 2xl:max-w-[1400px] mx-auto mb-10">
        <div className="w-full min-h-[300px] flex gap-10 my-20">
          <div className="w-[40%]">
            <img
              className="h-full"
              src="./therapeuticAreas/Group-287.png"
              alt=""
            />
          </div>
          <div className="w-[60%]">
            <h2 className="text-[22px] font-light">Mira Aubuchon, MD, FACOG</h2>
            <p className="text-[19px] font-light mt-5">
              Patient preference, efficacy, side effects and affordability
              influence a physician’s treatment choice across a wide spectrum of
              women’s health issues. Accurately forecasting demand requires much
              more than just understanding various physicians’ perceptions of
              the drug. Identifying the appropriate patient epidemiology,
              incorporating payer-access nuances and simulating different
              channel dynamics are also important to consider when constructing
              a comprehensive forecast. With our expertise at the intersection
              of business and medicine, Viscadia can help you build agile,
              data-driven models to cater to different cross-functional needs.
            </p>
          </div>
        </div>
        <div className="w-full min-h-[300px] flex gap-10 my-20 flex-row-reverse">
          <div className="w-[40%]">
            <img
              className="h-full"
              src="./therapeuticAreas/Group-286@2x-e1615490185133.webp"
              alt=""
            />
          </div>
          <div className="w-[60%]">
            <h2 className="text-[22px] font-light">Sapan K. Polepalle, MD</h2>
            <p className="text-[19px] font-light mt-5">
              Patient preference, efficacy, side effects and affordability
              influence a physician’s treatment choice across a wide spectrum of
              women’s health issues. Accurately forecasting demand requires much
              more than just understanding various physicians’ perceptions of
              the drug. Identifying the appropriate patient epidemiology,
              incorporating payer-access nuances and simulating different
              channel dynamics are also important to consider when constructing
              a comprehensive forecast. With our expertise at the intersection
              of business and medicine, Viscadia can help you build agile,
              data-driven models to cater to different cross-functional needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTwo;
