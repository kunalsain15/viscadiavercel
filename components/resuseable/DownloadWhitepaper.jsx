"use client";
import { API_ENDPOINTS } from "@/endpoint";
import axios from "axios";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function DownloadWhitePaper({
  request_type,
  document_id,
  pdfLink,
  setPdfLink,
  title = "White Paper",
  subTitle,
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    title: "",
  });

  const [isButtonEnable,setIsButtonEnable] = useState(true)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
      e.preventDefault();

    setIsButtonEnable(false)
    const isValid = Object.values(formData).every(
        (field) => field.trim() !== ""
      );
      if (!isValid) {
        toast.error("Please fill all required fields.");
        setIsButtonEnable(true)
        return;
      }
      let t = toast.loading("submitting!")

    try {
      

      await axios
        .post(`http://54.219.242.41:4005/api/forms/documnet-request`, {
          ...formData,
          request_type,
          document_id,
        })
        .then((res) => {
          if (res.status) {
            toast.dismiss(t)
            toast.success("submitted successfully!");
              setIsButtonEnable(true)
            setTimeout(() => {
              toast.loading("Redirecting to download...");
              window.open(pdfLink, "_blank");
              setPdfLink(null);
            }, 1000);
          }else {
            setIsButtonEnable(true)
             toast.error("Something Went Wrong!");
          }
        });
    } catch (error) {
      toast.dismiss(t)
       toast.error("Something Went Wrong!");
        setIsButtonEnable(true)
    }
  };

  return (
    <div className="h-full w-full fixed top-0 left-0 bg-[#00000027] z-50 flex justify-center items-center">
      <div className="h-[550px] relative w-[650px] bg-white shadow-lg rounded-lg p-8 flex flex-col items-center">
        <i
          onClick={() => setPdfLink(null)}
          className="ri-close-line absolute top-0 right-0 bg-black text-md text-white h-[25px] shadow-2xl m-2 cursor-pointer w-[25px] flex justify-center items-center rounded-full"
        ></i>

        <h2 className="text-2xl font-light mainColor text-center">
          Viscadia {title}
        </h2>
        <p className="text-gray-700 text-center mt-2 text-[23px] font-light">
          Please submit this form to download the {title}:
        </p>
        <p className="italic text-gray-500 font-light text-[17px] mt-3 text-center mb-6">
          {subTitle}
        </p>

        {/* Form */}
        <form className="w-full space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-gray-600">
              Name <span className="mainColor">*</span>
            </label>
            <div className="flex space-x-2 mt-1">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="w-1/2 border px-3 py-2 rounded-none focus:outline-none border-stone-300 mb-4 focus:border-[#bd302b] focus:shadow shadow-[#bd302b3b]"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="w-1/2 border px-3 py-2 rounded-none focus:outline-none border-stone-300 mb-4 focus:border-[#bd302b] focus:shadow shadow-[#bd302b3b]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-none mt-1 focus:outline-none border-stone-300 mb-4 focus:border-[#bd302b] focus:shadow shadow-[#bd302b3b]"
            />
          </div>

          <div className="flex space-x-2">
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700">
                Company <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-none mt-1 focus:outline-none border-stone-300 mb-4 focus:border-[#bd302b] focus:shadow shadow-[#bd302b3b]"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700">
                Title <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-none mt-1 focus:outline-none border-stone-300 mb-4 focus:border-[#bd302b] focus:shadow shadow-[#bd302b3b]"
              />
            </div>
          </div>

          <div className="pt-4">
            {isButtonEnable ? <button
              type="submit"
              className="mainBg text-white cursor-pointer px-6 py-2 rounded hover:bg-red-700 transition duration-300"
            >
              Submit
            </button> : <div className="mainBg text-white cursor-pointer w-fit px-6 py-2 rounded hover:bg-red-700 transition duration-300">Submit</div>}
          </div>
        </form>

        {/* Toast Container */}
        <ToastContainer position="top-right" autoClose={2000} />
      </div>
    </div>
  );
}
