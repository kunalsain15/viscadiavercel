"use client";
import React, { useState, useRef } from "react";
import axios from "axios";
import { API_ENDPOINTS } from "@/endpoint";

const CommonForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    job_title: "",
    contact_number: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" }); // smooth scroll
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameParts = formData.name.trim().split(" ");
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    const payload = {
      firstName,
      lastName,
      email: formData.email,
      company: formData.company,
      jobtitle: formData.job_title,
      phoneNumber: formData.contact_number,
    };

    try {
      const response = await axios.post(API_ENDPOINTS.COMMON_FORM, payload);
      console.log("Success:", response.data);
      setIsSubmitted(true);

      // Hide success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 7000);

      // Reset form
      setFormData({
        name: "",
        company: "",
        email: "",
        job_title: "",
        contact_number: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form. Please try again.");
    }
  };

  return (
    <div
      ref={formRef}
      className="flex flex-col items-center bg-white py-10 px-4 sm:px-6 md:px-24"
    >
      <h2 className="text-center text-[19px] md:text-[38px] font-light text-black mb-5 font-['Open_Sans']">
        Book a meeting with us
      </h2>
      <div className="flex justify-center w-full">
        <form className="w-full max-w-2xl space-y-4" onSubmit={handleSubmit}>
          <div className="flex flex-col sm:flex-row gap-[9px]">
            <div className="w-full sm:w-1/2">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-[#6D6D6D] text-sm rounded-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                placeholder="Name*"
                required
              />
            </div>
            <div className="w-full sm:w-1/2">
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full p-3 border border-[#6D6D6D] rounded-sm text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                placeholder="Company*"
                required
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-[9px]">
            <div className="w-full sm:w-1/2">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-[#6D6D6D] rounded-sm text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                placeholder="Email*"
                required
              />
            </div>
            <div className="w-full sm:w-1/2">
              <input
                type="text"
                name="job_title"
                value={formData.job_title}
                onChange={handleChange}
                className="w-full p-3 border border-[#6D6D6D] rounded-sm text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
                placeholder="Job Title"
                required
              />
            </div>
          </div>

          <div className="w-full">
            <input
              type="number"
              name="contact_number"
              value={formData.contact_number}
              onChange={handleChange}
              className="w-full p-3 border border-[#6D6D6D] rounded-sm text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
              placeholder="Contact Number"
              required
            />
          </div>

          <div className="w-full">
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border border-[#6D6D6D] rounded-sm text-sm font-medium text-[#2e2e2e] bg-white focus:outline-none"
              placeholder="Message"
              required
            ></textarea>
          </div>

          <div className="w-full">
            <button
              type="submit"
              className="w-full hover:bg-[#BD3028] font-light bg-[#63666A] text-white text-base py-2 px-4 hover:text-white transition-colors duration-300"
            >
              Submit
            </button>
          </div>

          {isSubmitted && (
            <div className="flex items-center gap-2 mt-4">
              <img
                src="/events/icons8-checked-checkbox.gif"
                alt="checked"
                className="w-5 h-5"
              />
              <p className="text-[#676767] text-base">
                Thank you for your response!
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default CommonForm;
