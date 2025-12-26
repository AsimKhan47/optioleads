"use client";

import React from "react";
import Image from "next/image";

const features = [
  {
    icon: "/images/feature1.png",
    title: "Consistent Leads",
  },
  {
    icon: "/images/Group-1375.png",
    title: "Growing Online Presence",
  },
  {
    icon: "/images/Group-1376.png",
    title: "Strong Social Media Campaigns",
  },
  {
    icon: "/images/Group-1377.png",
    title: "Ranked Digital Assets",
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="our-feature" className="bg-[#D2300C]  lg:mt-[50px] my-[50px]">
      <div className="max-w-[1420px] mx-auto flex flex-col py-[54px] md:flex-row items-center justify-between px-23 relative space-y-10 md:space-y-0">
        {features.map((feature, index) => (
          <div
            key={index}
             className="flex flex-col items-center text-center relative"
          >
            {/* Icon */}
            <Image
              src={feature.icon}
              alt={feature.title}
              width={150}
              height={100}
              className="mb-3 object-contain"
              data-aos="fade-up"
            />

            {/* Title */}
           

            {/* Dotted line image except for last item */}
            {index < features.length - 1 && (
              <div className="hidden md:block absolute right-[-180px] top-[30%]">
                <Image
                  src="/images/Group-1329.png"
                  alt="connector"
                  width={150}
                  height={30}
                  className="object-contain"
                  data-aos="fade-up"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
