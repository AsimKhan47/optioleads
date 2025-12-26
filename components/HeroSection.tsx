import ContactForm from "./ContactForm";
import HeroSectionLeft from "./HeroSectionleft";


const HeroSection = () => {
  return (
    <section    className="relative bg-[url('/images/hero-bg.png')] bg-cover bg-center overflow-hidden py-[80px]">
      {/* Decorative Images */}
      <img
        src="/images/Mask-group -18.png"
        className="absolute top-0 right-0"
        alt=""
      />
      <img
        src="/images/Ellipse-1.png"
        className="absolute top-10 left-20"
        alt=""
      />

      {/* Main Content */}
      <div  className="relative z-10 flex flex-col lg:flex-row items-start justify-between max-w-[1440px] mx-auto px-6 lg:px-[100px] ">
        
        {/* Left Section (Text) */}
        <div data-aos="fade-right" className="w-full lg:w-1/2 max-w-[600px] mt-10">
          <HeroSectionLeft />
        </div>

        {/* Right Section (Form) */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
          <div data-aos="fade-left" className="relative w-full max-w-[540px] lg:ml-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
