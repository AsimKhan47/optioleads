"use client";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Smooth scroll handler
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100; // adjust to navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setMenuOpen(false); // close mobile menu after click
    }
  };

  // Scroll to top (for logo)
  const handleLogoClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-[#0000001A] shadow-[0_4px_20px_#0000001A]">
      <div className="mx-auto max-w-[1445px] px-6 lg:px-[100px] bg-white/70 py-5 text-black flex items-center justify-between z-50">
        {/* Logo (now scrolls to top on click) */}
        <button onClick={handleLogoClick} className="flex cursor-pointer items-center">
          <img
            src="/images/web-logo.png"
            alt="logo"
            className="h-8 sm:h-[49.991493225097656px] w-auto"
          />
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          <button
            onClick={() => handleScroll("how-we-work")}
            className="font-medium cursor-pointer text-[14px] text-[#000000]"
          >
            How We Work
          </button>
          <button
            onClick={() => handleScroll("our-services")}
            className="font-medium cursor-pointer text-[14px] text-[#000000]"
          >
            Our Services
          </button>
          <button
            onClick={() => handleScroll("process")}
            className="font-medium cursor-pointer text-[14px] text-[#000000]"
          >
            Process
          </button>
          <button
            onClick={() => handleScroll("testimonials")}
            className="font-medium cursor-pointer text-[14px] text-[#000000]"
          >
            Testimonials
          </button>
          <button
            onClick={() => handleScroll("contact")}
            className="font-medium cursor-pointer text-[14px] text-[#000000]"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>

        {/* Mobile Dropdown */}
        <div
          className={`absolute top-[70px] left-0 w-full bg-white/95 backdrop-blur-lg flex flex-col items-center py-6 space-y-5 md:hidden shadow-[0_4px_20px_#0000001A] z-40 transition-all duration-300 ease-in-out ${
            menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <button
            onClick={() => handleScroll("how-we-work")}
            className="text-[15px] font-medium text-[#000000]"
          >
            How We Work
          </button>
          <button
            onClick={() => handleScroll("our-services")}
            className="text-[15px] font-medium text-[#000000]"
          >
            Our Services
          </button>
          <button
            onClick={() => handleScroll("process")}
            className="text-[15px] font-medium text-[#000000]"
          >
            Process
          </button>
          <button
            onClick={() => handleScroll("testimonials")}
            className="text-[15px] font-medium text-[#000000]"
          >
            Testimonials
          </button>
          <button
            onClick={() => handleScroll("contact")}
            className="text-[15px] font-medium text-[#000000]"
          >
            Contact Us
          </button>
        </div>
      </div>
    </nav>
  );
}
