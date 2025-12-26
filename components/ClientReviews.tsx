"use client";
import { useState, useEffect } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion"; // 🌀 Smooth animation

interface Review {
  text: string;
  author: string;
}

const reviews: Review[] = [
  {
    text: "Working with your team is a game changer for us. Your SEO have helped us..",
    author: "Greenwhichbell",
  },
  {
    text: "Your SEO has significantly boosted our website traffic and online presence.",
    author: "Marham",
  },
  {
    text: "We are ranking much higher in Google searches, thanks to your amazing team!",
    author: "Nadia Khan Estates",
  },
  {
    text: "Your team's expertise in SEO has been invaluable in enhancing our online visibility and driving...",
    author: "Lederhosen Store",
  },
];

export default function ClientReviews() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  // Auto-slide every 5s
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="testimonials" className="lg:px-20">
      <section
        className="relative flex flex-col items-center justify-center py-[50px] max-w-[1250px] mx-auto bg-white overflow-hidden rounded-[20px]"
        style={{
          backgroundImage: "url('/images/Group 1681.png')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/70"></div>

        {/* Title */}
        <h2 className="text-2xl sm:text-[32px] md:text-[36px] font-medium text-center text-gray-800 mb-10 relative z-10 leading-snug">
          Check out what our{" "}
          <span className="text-[#E74C3C] font-semibold">clients</span> have to
          say <br className="hidden sm:block" /> about working with us.
        </h2>

        {/* Review Card */}
        <div
      data-aos="fade-up"
          className="relative w-full max-w-3xl min-h-[240px] border border-[#FFC6C7] bg-white rounded-xl p-6 sm:p-8 text-center z-10 shadow-sm flex flex-col justify-center"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-4"
            >
              {/* Client image */}
              <div className="flex-shrink-0">
                <img
                  src="/images/faq.png"
                  alt="client"
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                />
              </div>

              {/* Review text */}
              <p className="text-[#1B1B1B] text-base sm:text-lg md:text-[20px] leading-relaxed text-left sm:text-justify">
                {reviews[current].text}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Author only */}
          <div className="mt-6 flex justify-end text-right">
            <span className="font-semibold text-gray-800 text-[16px] sm:text-[18px]">
              {reviews[current].author}
            </span>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-[-60px] top-1/2 -translate-y-1/2 bg-[#E74C3C] text-white p-3 rounded-full cursor-pointer hover:bg-[#d54536] hover:scale-110 hover:shadow-lg transition-transform duration-300"
          >
            <IoIosArrowBack size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-[-60px] top-1/2 -translate-y-1/2 bg-[#E74C3C] text-white p-3 rounded-full cursor-pointer hover:bg-[#d54536] hover:scale-110 hover:shadow-lg transition-transform duration-300"
          >
            <IoIosArrowForward size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex space-x-2 mt-6 z-10">
          {reviews.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                idx === current ? "bg-[#E74C3C] scale-125" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
