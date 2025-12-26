"use client";

import Image from "next/image";
import React from "react";

const processSteps = [
  {
    id: "01",
    title: "Marketing Plan",
    description:
      "Creating a Step by Step process that prioritises qualified leads",
    image: "/images/Group 1679.png",
  },
  {
    id: "02",
    title: "Onboarding & Execution",
    description:
      "Seamless onboarding process with a team that knows & understands your business goals",
    image: "/images/Group 1372.png",
  },
  {
    id: "03",
    title: "Guaranteed Digital Growth",
    description:
      "A month-on-month reporting plan that showcases growth of brand online",
    image: "/images/Group 1680.png",
  },
];

const ProcessSection = () => {
  return (
    <section   id="process" className="bg-[#FFF9F7] mt-[50px] mb-[100px] px-4 sm:px-6 md:px-[60px] lg:px-[100px]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-10 text-center">
        {/* Heading */}
        <h2
          style={{ fontFamily: "Montserrat" }}
          className="text-2xl sm:text-3xl md:text-[36px] font-medium text-[#1B1B1B]"
        >
          A simple, yet powerful and <br /> efficient{" "}
          <span className="text-[#E94E1B]">Process</span>
        </h2>

        {/* Process Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-[26px]">
          {processSteps.map((step) => (
            <div
              key={step.id}
             data-aos="fade-up" className="relative flex flex-col items-start p-2 pb-10"
            >
              {/* Left vertical line */}
              <div className="absolute left-[-16px] top-15 hidden sm:block">
                <img
                  src="/images/Rectangle 10.png"
                  className="h-[260px] md:h-[290px]"
                  alt=""
                />
              </div>

              {/* Rotated step number */}
              <div className="absolute left-[-28px] -rotate-90 text-[#1B1B1B] font-semibold text-[20px] md:text-[24px] tracking-wider">
                {step.id}
              </div>

              {/* Title and description */}
              <div className="w-full text-left mb-1">
                <h3 className="text-[18px] md:text-[20px] font-semibold text-[#1B1B1B] mb-1">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#666666] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Image section (aligned & equal size) */}
          <div className="w-full bg-[#FFFFFF] border border-[#EDEDED] rounded-md flex justify-center items-center py-6 sm:py-8 md:py-10 mt-4">
  <div className="w-[200px] h-[140px] sm:w-[220px] sm:h-[150px] md:w-[240px] md:h-[160px] flex justify-center items-center">
    <Image
      src={step.image}
      alt={step.title}
      width={240}
      height={160}
      className="object-contain w-full h-full"
    />
  </div>
</div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
