"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";

const features = [
  { value: 325, label: "CLIENTS WORLDWIDE" },
  { value: 975, label: "PROJECTS COMPLETED" },
  { value: 50, label: "TEAM MEMBERS" },
  { value: 5, label: "REVENUE GENERATED", suffix: "M" },
];

const FeaturesSection: React.FC = () => {
  const [counts, setCounts] = useState(features.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            animateCounts();
            setHasAnimated(true);
          }
        });
      },
      { threshold: 0.3 } // triggers when 30% of the section is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [hasAnimated]);

  const animateCounts = () => {
    const duration = 2000; // total duration of count
    const steps = 60;
    const interval = duration / steps;

    features.forEach((feature, index) => {
      let current = 0;
      const increment = feature.value / steps;

      const timer = setInterval(() => {
        current += increment;
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(current);
          return newCounts;
        });

        if (current >= feature.value) {
          clearInterval(timer);
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = feature.value;
            return newCounts;
          });
        }
      }, interval);
    });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#D2300C] py-[54px] my-[50px] px-4 sm:px-8"
    >
      <div className="max-w-[1270px] mx-auto flex flex-col md:flex-row items-center justify-between relative space-y-10 md:space-y-0">
        {features.map((feature, index) => (
          <div
            key={index}
            data-aos="fade-up" className="flex flex-col items-center text-center text-white relative"
          >
            {/* Animated Value */}
            <h3
              style={{ fontFamily: "Montserrat" }}
              className="text-[42px] sm:text-[50px] md:text-[64px] font-bold leading-none"
            >
              {counts[index]}
              {feature.suffix || "+"}
            </h3>

            {/* Label */}
            <p
              style={{ fontFamily: "Montserrat" }}
              className="text-[16px] sm:text-[16px] md:text-[16px] font-medium mt-2"
            >
              {feature.label}
            </p>

            {/* Connector Line (hide on mobile) */}
            {index < features.length - 1 && (
              <div className="hidden md:block absolute right-[-170px] top-[40%]">
                <Image
                  src="/images/Group-1329.png"
                  alt="connector"
                  width={150}
                  height={30}
                  className="object-contain"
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
