"use client";
import React, { useState, useEffect } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    company: "",
    email: "",
    phone: "",
    message: "",
    services: [] as string[],
  });

  const [status, setStatus] = useState<{ success: boolean | null; message: string }>({
    success: null,
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox" && e.target instanceof HTMLInputElement) {
      const { checked } = e.target;
      setFormData((prev) => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter((s) => s !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ success: null, message: "" });
    const payload = { ...formData, formId: "Form 2" };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setStatus({ success: true, message: "✅ Message sent successfully!" });
        setFormData({
          firstName: "",
          company: "",
          email: "",
          phone: "",
          message: "",
          services: [],
        });
      } else {
        setStatus({ success: false, message: "❌ Failed to send message. Please try again." });
      }
    } catch (err) {
      console.error(err);
      setStatus({ success: false, message: "❌ Error sending message." });
    } finally {
      setIsLoading(false);
    }
  };

  // Automatically clear the status message after 1 second
  useEffect(() => {
    if (status.message) {
      const timer = setTimeout(() => setStatus({ success: null, message: "" }), 4000);
      return () => clearTimeout(timer);
    }
  }, [status.message]);

  return (
    <section
      data-aos="fade-up"
      id="contact"
      className="bg-white py-16 px-4 sm:px-8 lg:px-[100px] flex flex-col items-center text-center"
    >
      <p className="text-gray-800 mb-10 font-medium text-2xl sm:text-[36px]">
        We’ll get back to you within{" "}
        <span className="text-[#E74C3C] font-semibold">24 hours</span>
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl text-left grid grid-cols-1 sm:grid-cols-2 gap-6"
      >
        {/* First Name */}
        <div className="col-span-1">
          <label className="block text-sm sm:text-[16px] font-semibold text-gray-700 mb-1">
            First Name*
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First Name"
            required
            className="w-full border border-gray-300 rounded-md p-3 text-[16px] placeholder:text-[#797979] focus:outline-none focus:ring-2 focus:ring-[#E74C3C]"
          />
        </div>

        {/* Company */}
        <div className="col-span-1">
          <label className="block text-[16px] font-semibold text-[#424242] mb-[3px]">
            Company Name<span className="text-[#D2300C]">*</span>
          </label>
          <input
            value={formData.company}
            onChange={handleChange}
            type="text"
            name="company"
            required
            placeholder="Enter Company Name"
            className="w-full border border-[#CDCDCD] rounded-md px-3 py-3 text-[16px] focus:ring-2 focus:ring-[#D2300C] focus:outline-none"
          />
        </div>

        {/* Email */}
        <div className="col-span-1">
          <label className="block text-sm sm:text-[16px] font-semibold text-gray-700 mb-1">
            Email*
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email address"
            required
            className="w-full border border-gray-300 rounded-md p-3 text-[16px] placeholder:text-[#797979] focus:outline-none focus:ring-2 focus:ring-[#E74C3C]"
          />
        </div>

        {/* Phone */}
        <div className="col-span-1">
          <label className="block text-sm sm:text-[16px] font-semibold text-gray-700 mb-1">
            Phone Number (Optional)
          </label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (500) 000 0000"
            className="w-full border border-gray-300 rounded-md p-3 text-[16px] placeholder:text-[#797979] focus:outline-none focus:ring-2 focus:ring-[#E74C3C]"
          />
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label className="block text-sm sm:text-[16px] font-semibold text-gray-700 mb-1">
            Message*
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Leave us a message..."
            rows={4}
            required
            className="w-full border border-gray-300 rounded-md p-3 text-[16px] placeholder:text-[#797979] focus:outline-none focus:ring-2 focus:ring-[#E74C3C]"
          />
        </div>

        {/* Services */}
        <div className="sm:col-span-2">
          <p className="text-sm sm:text-[16px] font-semibold text-gray-700 mb-2">
            Services (Optional)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              "Social Media Marketing",
              "Paid Socials",
              "Influencer Marketing",
              "PPC Click Management",
              "Local SEO Services",
              "Link Building Services",
              "Email Marketing",
              "Video Production",
            ].map((service) => (
              <label
                key={service}
                className="flex items-center gap-2 text-[#424242] text-sm sm:text-[16px]"
              >
                <input
                  type="checkbox"
                  value={service}
                  checked={formData.services.includes(service)}
                  onChange={handleChange}
                  className="accent-[#E74C3C] border-[#BBBABA] border w-[18px] h-[18px]"
                />
                {service}
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
 <div className="sm:col-span-2 flex flex-col items-center mt-6 gap-2 relative">
  <button
    type="submit"
    disabled={isLoading}
    className="bg-[#D2300C] py-[14px] px-[24px] rounded-full text-white text-[16px] font-medium cursor-pointer w-full sm:w-auto cta hover:bg-[#b52a09]"
  >
    {isLoading ? "Sending..." : "Send Message"}
  </button>

  {/* Reserve space for the message to avoid layout shift */}
  <p
    className={`mt-2 text-center font-medium h-[24px] ${
      status.success ? "text-green-600" : "text-red-600"
    }`}
  >
    {status.message}
  </p>
</div>


      </form>
    </section>
  );
}
