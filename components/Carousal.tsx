"use client";
import React, { useState } from "react";

type LogoItem = {
  normal: string;
  color: string;
};

const items: LogoItem[] = [
  { normal: "/images/icon-1.png", color: "/images/logo1.png" },
  { normal: "/images/icon-3.png", color: "/images/logo3.png" },
  { normal: "/images/icon-4.png", color: "/images/logo4.png" },
  { normal: "/images/icon-5.png", color: "/images/logo5.png" },
  { normal: "/images/icon-6.png", color: "/images/logo6.png" },
  { normal: "/images/icon-7.png", color: "/images/logo9.png" },
  { normal: "/images/icon-9.png", color: "/images/logo8.png" },
];

const Carousal: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col items-center justify-center lg:px-[100px] bg-white py-8 sm:py-10 md:py-14">
      {/* Carousel */}
      <div className="relative w-full max-w-[1230px] overflow-hidden">
        {/* Fade masks */}
        <div className="pointer-events-none absolute top-0 left-0 h-full w-8 sm:w-16 lg:w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute top-0 right-0 h-full w-8 sm:w-16 lg:w-24 bg-gradient-to-l from-white to-transparent z-10" />

        {/* Infinite sliding container */}
        <div className="flex gap-10 cursor-pointer animate-marquee">
          {[...items, ...items, ...items].map((logo, index) => {
            const actualIndex = index % items.length;
            const isHovered = hoveredIndex === actualIndex;

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(actualIndex)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative flex-shrink-0 w-20 h-12 sm:w-28 sm:h-14 md:w-36 md:h-16 lg:w-48 lg:h-24 flex items-center justify-center"
              >
                {/* Normal (base) logo */}
                <img
                  src={logo.normal}
                  alt={`Logo ${index}`}
                  className={`absolute w-[145px] h-[70px] object-contain transition-opacity duration-700 ease-in-out ${
                    isHovered ? "opacity-0" : "opacity-100"
                  }`}
                />

                {/* Color (hovered) logo */}
                <img
                  src={logo.color}
                  alt={`Color Logo ${index}`}
                  className={`absolute w-[145px] h-[70px] object-contain transition-opacity duration-700 ease-in-out ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Carousal;
