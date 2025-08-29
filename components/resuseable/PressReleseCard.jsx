import Link from "next/link";
import React from "react";

const PressReleseCard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 py-14 gap-8 w-full md:max-w-[85%] mx-auto 2xl:max-w-[1400px]">
      {Array(10)
        .fill({})
        .map((_, indx) => {
          return (
            <Link href={'/'} key={indx} className="h-[500px] mb-7">
              <img
                className="h-[220px] shadow-md w-full object-cover"
                src="https://seotoolspark.com/placeholder/600x300/D5D5D5/584959"
                alt=""
              />
              <div className="h-[calc(100%-220px)] w-full pt-3">
                <p className="text-[14px] text-stone-700 mt-3">NEWS</p>
                <h3 className="text-[23px] leading-[30px] font-light">
                  Aparajit Ghosh Joins Viscadia as Principal, Head of Consulting
                  and India Operations
                </h3>
                <p className="text-[15px] font-light opacity-85 mt-5">
                  Viscadia, a premier global management consulting firm renowned
                  for empowering life sciences companies with clarity and
                  confidence through forecasting, announced that Aparajit Ghosh
                  has been appointed as Principal, Head of Consulting and India
                  Operations effective immediately.
                </p>
              </div>
            </Link>
          );
        })}
    </div>
  );
};

export default PressReleseCard;
