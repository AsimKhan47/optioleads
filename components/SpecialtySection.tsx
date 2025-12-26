"use client";
import React from "react";

interface CardProps {
  title: string;
  description: string;
  image: string;
}

const cards: CardProps[] = [
  {
    title: "Generate Awareness",
    description:
      "We identify the right target audience, and make your business appear as a solution",
    image: "/images/Group-1358.png",
  },
  {
    title: "Build Trust & Authority",
    description:
      "We educate them on how your product/service solves a problem for them and create trust",
    image: "/images/Group-1359.png",
  },
  {
    title: "Convert Qualified Prospects",
    description:
      "Finally we nurture that trust into actionable leads for your business in the long run",
    image: "/images/Group-1361.png",
  },
];

const SpecialtySection: React.FC = () => {
  return (
    <section  id="how-we-work" className="bg-white py-12 sm:py-14 md:py-16 px-4 sm:px-8 md:px-12 lg:px-24">
      {/* Heading */}
      <div className="text-center mb-[30px] px-4">
        <h2
          style={{ fontFamily: "Montserrat" }}
          className="text-xl sm:text-2xl md:text-[36px] font-medium text-[#1B1B1B] leading-snug"
        >
          Creating Assets That Produce <br className="hidden sm:block" />
          <span className="text-[#F15A29] font-medium">Customers</span> Is Our
          Specialty
        </h2>
      </div>

      {/* Cards */}
      <div data-aos="fade-up" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mx-auto max-w-[1280px] px-2 sm:px-5">
        {cards.map((card, index) => (
       <div
  key={index}
  className="border border-gray-200 bg-[#F5F7F9] cursor-pointer rounded-[16px] hover:border-[#FFBAAB] p-5 sm:p-6 lg:p-[24px] flex flex-col items-start text-left transition-all duration-300 hover:bg-gradient-to-t hover:from-[#FEC1B6] hover:via-[#F5F7F9] hover:to-[#F5F7F9]"
>
  <h3 className="text-lg sm:text-xl md:text-[24px] font-medium text-gray-800 mb-2">
    {card.title}
  </h3>
  <p className="text-sm sm:text-base md:text-[20px] text-[#505050] mb-4 leading-relaxed">
    {card.description}
  </p>

  {/* ✅ Image container with fixed height alignment */}
  <div className="w-full flex justify-center items-center bg-white p-4 sm:p-5 md:p-[24px] rounded-xl h-[200px] sm:h-[240px] md:h-[300px]">
    <img
      src={card.image}
      alt={card.title}
      className="max-h-full max-w-full object-contain"
    />
  </div>
</div>

        ))}
      </div>
    </section>
  );
};

export default SpecialtySection;
