import React from "react";

const SectionOne = () => {
  return (
    <div>
      <div className="leaderhsipcommonbanner sm:h-[510px] h-[400px] w-full bg-black relative text-white bg-cover bg-no-repeat bg-center">
        <img
          className="h-full w-full opacity-40"
          src="./aboutAssets/vis_hero_interior_ABOUT.gif"
        />
        {/* overlay text  */}
        <div className="h-full w-full absolute  top-0 left-0 z-10">
          <div className="2xl:max-w-[1425px] space-y-1 flex mt-8 justify-center md:max-w-[83%] items-start h-full flex-col mx-auto px-6">
            <h2 className="text-2xl md:text-[30px] font-light">About Us</h2>
            <h3 className=" text-white font-light mt-2 sm:leading-12 text-2xl sm:text-4xl md:text-[50px] ">
              News and Press Releases
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOne;
