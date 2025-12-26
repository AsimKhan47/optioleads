"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState<{ success: boolean | null; message: string }>({
    success: null,
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ success: null, message: "" });
  const payload = { ...formData, formId: "Form 1" };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({ success: true, message: "✅ Message sent successfully!" });

        // Clear form
        setFormData({ name: "", company: "", email: "", phone: "", message: "" });

        // Hide message after 1 second
        setTimeout(() => setStatus({ success: null, message: "" }), 4000);
      } else {
        setStatus({ success: false, message: "❌ Failed to send message. Try again later." });
        setTimeout(() => setStatus({ success: null, message: "" }), 4000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus({ success: false, message: "❌ Something went wrong. Please try again." });
      setTimeout(() => setStatus({ success: null, message: "" }), 4000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex justify-end">
      <div className="relative w-[550px]">
        <div className="relative bg-white rounded-[12px] shadow-[0_30px_30px_rgba(0,0,0,0.08)] border border-[#D9D9D9] w-full p-[24px] overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-[32px] font-semibold text-[#1B1B1B] mb-4">
              Elevate Your <span className="text-[#D2300C]">Business Today</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[16px] font-semibold text-[#424242] mb-[10px]">
                    Full Name<span className="text-[#D2300C]">*</span>
                  </label>
                  <input
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    name="name"
                    required
                    placeholder="Enter Full Name"
                    className="w-full border border-[#CDCDCD] rounded-md px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#D2300C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[16px] font-semibold text-[#424242] mb-[10px]">
                    Company Name<span className="text-[#D2300C]">*</span>
                  </label>
                  <input
                    value={formData.company}
                    onChange={handleChange}
                    type="text"
                    name="company"
                    required
                    placeholder="Enter Company Name"
                    className="w-full border border-[#CDCDCD] rounded-md px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#D2300C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[16px] font-semibold text-[#424242] mb-[10px]">
                    Official Email<span className="text-[#D2300C]">*</span>
                  </label>
                  <input
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    name="email"
                    required
                    placeholder="Enter Official Email"
                    className="w-full border border-[#CDCDCD] rounded-md px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#D2300C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[16px] font-semibold text-[#424242] mb-[10px]">
                    Phone Number<span className="text-[#D2300C]">*</span>
                  </label>
                  <input
                    value={formData.phone}
                    onChange={handleChange}
                    type="text"
                    name="phone"
                    required
                    placeholder="+1 (500) 000 0000"
                    className="w-full border border-[#CDCDCD] rounded-md px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#D2300C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[16px] font-semibold text-[#424242] mb-[10px]">
                  Message<span className="text-[#D2300C]">*</span>
                </label>
                <textarea
                  value={formData.message}
                  onChange={handleChange}
                  name="message"
                  rows={3}
                  required
                  placeholder="Leave us a message..."
                  className="w-full border border-[#CDCDCD] rounded-md px-3 py-2 text-[14px] focus:ring-2 focus:ring-[#D2300C] focus:outline-none resize-none"
                />
              </div>
<div className="flex lg:flex-row flex-col justify-between"> <button
                type="submit"
                disabled={isLoading}
                className="w-full cursor-pointer sm:w-auto border border-[#D2300C] bg-white text-[16px] font-medium text-[#D2300C] rounded-full py-[14px] px-[24px] cta duration-500 hover:text-white hover:bg-[#D2300C]"
              >
                {isLoading ? "Sending..." : "Get Free Quote"}
              </button>
                {status.message && (
                <p
                  className={`mt-3 text-center font-medium ${
                    status.success ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}
              </div>
             

          
            
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
