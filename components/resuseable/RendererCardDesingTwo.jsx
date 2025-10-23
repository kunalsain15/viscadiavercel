import React from "react";

const RendererCardDesingTwo = ({ data }) => {
  return (
    <div className="md:max-w-[90%] 2xl:max-w-[1400px] sm:px-0 px-3 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pb-10">
      {data?.map((item) => (
        <div className="sm:min-h-[220px] shadow-[0px_7px_14px_0px_#D3DAE2] border-[#E0E6ED] border-2 rounded-[12px] flex  items-center flex-col p-8">
          <h2 className="text-[24px] font-light mainColor text-center">
            {item?.title}
          </h2>
          <p className="text-[16px] font-light  mt-2 text-stone-600 text-center">
            {item?.text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default RendererCardDesingTwo;
