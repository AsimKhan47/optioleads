  import React from "react";
  import Image from "next/image";

  interface Service {
    title: string;
    icon: string; // image path
    description: string;
  }

  const services: Service[] = [
    {
      title: "Social Media Marketing",
      icon: "/images/Group 1670.png",
      description:
        "Boost your brand’s visibility with our Social Media Marketing services. We create engaging content and targeted campaigns across platforms to grow your audience, drive traffic, and increase sales"
                        
    },
    {
      title: "Local SEO Services",
      icon: "/images/Group 1671.png",
      description:
        "We optimize your website and listings to attract nearby customers, drive foot traffic, and enhance your online reputation. Our strategies ensure you rank higher in local searches, helping you connect with your community."
    },
    {
      title: "Paid Socials",
      icon: "/images/Group 1672.png",
      description:
        "Drive traffic and conversions with precisely targeted paid social campaigns that deliver measurable results.",
    },
    {
      title: "Link Building Services",
      icon: "/images/Group 1673.png",
      description:
        " We acquire high-quality backlinks from reputable sources to improve your search rankings and drive more traffic. Our strategic approacH ensures sustainable growth and long-term success for your website.",
    },
    {
      title: "Influencer Marketing",
      icon: "/images/Group 1674.png",
      description:
        "Collaborate with the right influencers to amplify your brand voice and reach your ideal audience authentically.",
    },
    {
      title: "Email Marketing",
      icon: "/images/Group 1675.png",
      description:
        "Build lasting relationships with automated, personalized email campaigns that drive engagement and sales.",
    },
    {
      title: "PPC Click Management",
      icon: "/images/Group 1676.png",
      description:
        " We focus on targeting the right keywords, refining ad copy, and analyzing performance to maximize your click-through rate. Our goal is to drive quality traffic and ensure you get the most out of your PPC budget.",
    },
    {
      title: "Video Production",
      icon: "/images/Group 1677.png",
      description:
        "Tell your brand story through captivating video content designed to inform, entertain, and inspire action.",
    },
  ];

  const ServicesSection: React.FC = () => {
    return (
      <section id="our-services" className="lg:px-25 lg:mt-[100px] lg:mb-[50px]">
        <div className="bg-gray-50 max-w-[1250px] mx-auto py-12 px-10 rounded-[30px] text-center">
          <h2 style={{fontFamily:"Montserrat"}} className="text-[36px] font-medium text-gray-800 mb-8">
            Our Digital Marketing <span className="text-[#D2300C]">Services</span>
          </h2>

        <div data-aos="fade-up" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 gap-6">
  {services.map((service, index) => (
    <div
      key={index}
      className="relative group border border-gray-200 bg-[#F5F7F9] cursor-pointer rounded-[16px] shadow-sm overflow-hidden transition-all duration-500 px-[24px] py-[32px] flex flex-col items-start
                 hover:border-[#FFBAAB] h-full md:h-[280px] 
                 hover:shadow-md"
    >
      {/* Default content (icon + title) */}
      <div className="flex flex-col items-start justify-start transition-opacity duration-500 group-hover:opacity-0">
        <div className="w-[72px] h-[72px] mb-10 relative">
          <Image
            src={service.icon}
            alt={service.title}
            fill
            className="object-contain"
          />
        </div>
        <h3
          style={{ fontFamily: "Montserrat" }}
          className="text-[#000000] text-[32px] font-light text-left"
        >
          {service.title}
        </h3>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 flex items-center justify-center p-6 
                    transition-colors duration-300
                 hover:bg-[linear-gradient(180deg,rgba(252,252,252,0.5),rgba(255,198,199,0.20),rgba(255,198,199,1))]
                 hover:backdrop-blur-[94px] opacity-0 group-hover:opacity-100 
                      transition-opacity duration-500 text-left">
        <p className="text-[18px] leading-relaxed ">
          {service.description}
        </p>
      </div>
    </div>
  ))}
</div>

        </div>
      </section>
    );
  };

  export default ServicesSection;
