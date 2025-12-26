"use client";
import React from "react";

const HeroSectionLeft: React.FC = () => {
  return (
    <div  className="">
      {/* Heading */}
<h1
  className="text-[#1B1B1B] font-extrabold leading-tight text-center lg:text-left 
             text-[36px] sm:text-[42px] lg:text-[42px] font-[Montserrat]"
>
  <span className="block">
    Delivering <span className="text-[#D2300C]">Leads</span>
  </span>
  <span className="block">
   That Drive Your {""}
    <span className="relative inline-block">
      <span className="bg-gradient-to-r from-[#54271C] to-[#B83C21] bg-clip-text text-transparent">
        Business
      </span>

      {/* Curved underline */}
      <svg
        className="absolute left-0 -bottom-[6px] w-full"
        height="12"
        viewBox="0 0 100 16"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#54271C" />
            <stop offset="100%" stopColor="#B83C21" />
          </linearGradient>
        </defs>
        <path
          d="M0,12 Q50,-10 100,12"
          fill="transparent"
          stroke="url(#curveGradient)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  </span>
</h1>


    

       <p
        style={{ fontFamily: "Montserrat, sans-serif" }}
        className="text-[#555555] text-[13px] sm:text-[18px] text-justify md:text-[20px] mt-6 mb-10"
      >
       With a dedicated team of professionals and over a decade of experience, we help businesses transform their online presence into a powerful lead-generation engine — turning digital assets into magnets that attract and convert qualified clients.
      </p>

  <button
  className="bg-[#D2300C] py-[14px] px-[24px] rounded-full text-white text-[16px] font-medium cursor-pointer 
              hover:bg-[#b52a09] cta"
>
  Give Us Call
</button>

    </div>
  );
};

export default HeroSectionLeft;
