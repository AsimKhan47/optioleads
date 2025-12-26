"use client";
import Link from "next/link";
import { FC } from "react";

const Footer: FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100; // adjust this to your navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-[#F5F7F9] text-gray-700 mt-10">
      <div className="max-w-[1220px] mx-auto px-6 md:px-0 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
        {/* Logo & Info */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Link href="/" aria-label="Homepage">
              <img
                src="/images/web-logo.png"
                alt="Logo"
                className="w-[150px] sm:w-[309.759px] cursor-pointer"
              />
            </Link>
          </div>

          <p className="text-[15px] sm:text-[16px] font-semibold mb-2 leading-snug">
            Delivering <span className="text-[#D2300C]">Leads</span> That Drive Your Business
          </p>
          <p className="text-[15px] sm:text-[16px] font-semibold">000-0000-0000</p>

          <div className="flex space-x-4 mt-8">
            <a href="#" aria-label="LinkedIn">
              <img src="/images/linkd.svg" alt="LinkedIn" className="w-[35px] h-[35px]" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=65182711665706" target="blank" aria-label="Facebook">
              <img src="/images/facebook (3).svg" alt="Facebook" className="w-[35px] h-[35px]" />
            </a>
            <a href="https://www.instagram.com/optioleads/" target="blank" aria-label="Instagram">
              <img src="/images/inste.svg" alt="Instagram" className="w-[35px] h-[35px]" />
            </a>
            <a href="https://www.tiktok.com/@optioleads" target="blank" aria-label="TikTok">
              <img src="/images/tittok.png" alt="TikTok" className="w-[35px] h-[35px]" />
            </a>
          </div>
        </div>

        {/* Company */}
        <div className="sm:ml-10 md:ml-20">
          <h3 className="text-[#D2300C] text-[18px] sm:text-[20px] font-semibold mb-3">
            Company
          </h3>
          <ul className="space-y-2 text-[15px] sm:text-[16px] font-semibold">
            <li>
              <button onClick={() => scrollToSection("how-we-work")} className="hover:text-orange-600 cursor-pointer">
                How we Work
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("our-services")} className="hover:text-orange-600 cursor-pointer">
                Our Services
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("process")} className="hover:text-orange-600 cursor-pointer">
                Our Process
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("testimonials")} className="hover:text-orange-600 cursor-pointer">
                Testimonials
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("contact")} className="hover:text-orange-600 cursor-pointer">
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-[#D2300C] text-[18px] sm:text-[20px] font-semibold mb-3">
            Services
          </h3>
          <ul className="space-y-2 text-[15px] sm:text-[16px] font-semibold text-gray-600">
            <li>
              <button onClick={() => scrollToSection("our-services")} className="hover:text-orange-600 cursor-pointer">
                Social Media Marketing
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("our-services")} className="hover:text-orange-600 cursor-pointer">
                Paid Socials
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("our-services")} className="hover:text-orange-600 cursor-pointer">
                Influencer Marketing
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("our-services")} className="hover:text-orange-600 cursor-pointer">
                PPC Click Management
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("our-services")} className="hover:text-orange-600 cursor-pointer">
                Local SEO Services
              </button>
            </li>
          </ul>
        </div>

        {/* More Services */}
        <div>
          <h3 className="text-[#D2300C] text-[18px] sm:text-[20px] font-semibold mb-3">
            More Services
          </h3>
          <ul className="space-y-2 text-[15px] sm:text-[16px] font-semibold">
            <li>
              <button onClick={() => scrollToSection("more-services")} className="hover:text-orange-600 cursor-pointer">
                Link Building Services
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("more-services")} className="hover:text-orange-600 cursor-pointer">
                Email Marketing
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection("more-services")} className="hover:text-orange-600 cursor-pointer">
                Video Production
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-4 text-center text-[14px] sm:text-[15px] text-[#1B1B1B]">
        © {new Date().getFullYear()} Powered by{" "}
        <a
          href="#"
          className="bg-gradient-to-r from-[#54271C] to-[#AF3A21] bg-clip-text text-transparent hover:underline"
        >
          OPTIOLeads
        </a>
      </div>
    </footer>
  );
};

export default Footer;
