import React from "react";
import Image from "next/image";

const WebApplicationsSection: React.FC = () => {
  return (
    <section  data-aos="fade-up" className="lg:px-22 px-0 my-[50px]">
      <div className="bg-white py-16 px-6 max-w-[1250px] mx-auto">
      <div className="flex lg:flex-row flex-col justify-between lg:gap-10 items-center">
        {/* LEFT SIDE */}
        <div>
          <h2
            style={{ fontFamily: "Montserrat" }}
            className="text-[36px] font-medium text-gray-900 leading-tight mb-4"
          >
            <span className="text-[#D2300C]">Web Applications</span> that fit
            your customers, business and budget
          </h2>

          <p className="text-gray-600 text-[20px] font-regular mb-8">
          Our expert web development engineers provide an
actionable plan to bring your vision to life, whether
its SaaS or a simple business website we do It all!
          </p>

          <h3
            style={{ fontFamily: "Montserrat" }}
            className="text-[24px] font-semibold text-[#D2300C] mb-4"
          >
            Our Promise to You
          </h3>

          <ul style={{fontFamily:"Montserrat"}} className="space-y-4 text-[#555555]">
            <li className="flex items-start">
              <span className="text-[#D2300C] text-[30px] mr-3 -mt-3">•</span>
              <p className="text-[16px] font-regular">
                An Easy Process: A simple framework for
                transforming your ideas into realities.
              </p>
            </li>
            <li className="flex items-start">
              <span className="text-[#D2300C] text-[30px] mr-3 -mt-3">•</span>
              <p className="text-[16px] font-regular">
                Expert Engineers: A team who deeply understand
                your industry, your customers, and the end-to-end product
                lifecycle.
              </p>
            </li>
            <li className="flex items-start">
              <span className="text-[#D2300C] text-[30px] mr-3 -mt-3">•</span>
              <p className="text-[16px] font-regular">
                <>Proven Product Market Fit:</> A product concept
                that’s validated by your customers and guaranteed to meet their
                needs.
              </p>
            </li>
          </ul>

          <button className="mt-8 bg-[#D2300C] py-[14px] px-[24px] rounded-full text-white text-[16px] font-medium cursor-pointer cta
       hover:bg-[#b52a09]">
            Get Started Now
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative w-full h-[550px] flex justify-center">
          <Image
            src="/images/Group-1356.png" // replace with your image file
            alt="Web Applications Illustration"
            fill
            className="object-contain"
          />
        </div>
      </div>
      </div>
    </section>
  );
};

export default WebApplicationsSection;
