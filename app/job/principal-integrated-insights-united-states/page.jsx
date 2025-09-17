// "use client";
// import React, { useState } from "react";
// import { Upload } from "lucide-react";
// import axios from "axios";
// import { API_ENDPOINTS } from "@/endpoint";

// const page = () => {
//   const [loading, setLoading] = useState(false);
//   const [uploadingFile, setUploadingFile] = useState(false);
//   const [captchaError, setCaptchaError] = useState(false);
//   const [formData, setFormData] = useState({
//     resume: "",
//     name: "",
//     email: "",
//     message: "",
//     contactNumber: "",
//     currentEmployer: "",
//     school: "",
//     graduation_year: "",
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = async (e) => {
//     if (e.target.files.length === 0) return;

//     const selectedFile = e.target.files[0];
//     setFormData((prev) => ({ ...prev, resume: selectedFile }));

//     const data = new FormData();
//     data.append("file", selectedFile);

//     try {
//       console.log("📤 Uploading file...");

//       const uploadResponse = await axios.post(
//         API_ENDPOINTS.UPLOAD_SINGLE,
//         data,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       const uploadedUrl = uploadResponse.data.data.url;
//       console.log("✅ File uploaded, URL:", uploadedUrl);

//       setFormData((prev) => ({ ...prev, resume: uploadedUrl }));
//     } catch (error) {
//       console.error("❌ File upload failed:", error);
//       alert("File upload failed. Please try again.");
//       setFormData((prev) => ({ ...prev, resume: "" }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setCaptchaError(false);
//     try {
//       // Resume URL should already be available from file upload
//       if (!formData.resume || formData.resume instanceof File) {
//         alert("Please upload a resume first");
//         setLoading(false);
//         return;
//       }

//       // ✅ Corrected: use formData.resume (already a URL string)
//       const payload = {
//         resume: formData.resume,
//         name: formData.name,
//         email: formData.email,
//         message: formData.message,
//         contactNumber: formData.contactNumber,
//         currentEmployer: formData.currentEmployer,
//         school: formData.school,
//         graduation_year: formData.graduation_year,
//       };

//       console.log("📝 Submitting application with payload:", payload);

//       // Submit the career application with resume URL
//       const res = await axios.post(API_ENDPOINTS.CAREER_APPLICATION, payload, {
//         headers: { "Content-Type": "application/json" },
//       });

//       console.log("✅ Career application submitted successfully:", res.data);
//       alert(res.data.message || "Application submitted successfully!");

//       // Reset form after successful submission
//       setFormData({
//         resume: "",
//         name: "",
//         email: "",
//         message: "",
//         contactNumber: "",
//         currentEmployer: "",
//         school: "",
//         graduation_year: "",
//       });
//     } catch (err) {
//       console.error("❌ Error:", err);
//       const errorMessage =
//         err.response?.data?.message || "Failed to submit application";
//       alert(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <div className="relative w-full h-[290px] bg-[#BD3023] flex items-center">
//         <div className="text-left px-6 sm:px-24 space-y-4">
//           <h2 className="text-white text-sm sm:text-3xl font-light tracking-wide">
//             Careers
//           </h2>
//           <p className="text-white font-light tracking-wide max-w-3xl text-2xl sm:text-4xl md:text-5xl">
//             Working together toward shared success
//           </p>
//         </div>
//       </div>

//       <div className="text-center bg-[#f1f0f1] px-6 sm:px-24 pt-15 pb-15">
//         <h2 className="text-[#BD302B] text-[38px] font-bold">
//           Principal, Integrated Insights
//         </h2>
//         <p className="text-[#63666A] font-light text-base mb-[30px]">
//           United States
//         </p>
//         <div className="wpb_wrapper text-[#63666A] font-light text-[14px] space-y-3 text-left">
//           <p>
//             Viscadia is a consulting firm whose mission is to empower life
//             sciences companies with clarity and confidence through forecasting.
//             With teams in the United States, Switzerland, and India, we are
//             well- equipped to provide the support global life science companies
//             need to make decisions quickly and with confidence. We are deeply
//             committed to a vision of shared growth and success for our clients,
//             colleagues, and communities.
//           </p>
//           <p>
//             Integrated insights – encompassing qualitative and quantitative
//             market research as well as secondary analytics – form the foundation
//             of successful life sciences forecasting. At Viscadia, our insights
//             are known for being “designed with the end in mind,” tailored to
//             inform and shape forecast models that deliver clarity and
//             confidence. We are seeking a Principal to lead, manage, and grow our
//             Integrated Insights practice, with responsibility for service
//             delivery, team leadership, and business development.
//           </p>
//         </div>
//       </div>
//       <div className="max-w-[1200px] mx-auto py-12 px-6">
//         <div className="text-center mb-10">
//           <img
//             src="/careers/roles.png"
//             alt="Roles Icon"
//             className="mx-auto mb-4"
//           />
//           <h2 className="text-[#BD302B] inline-block font-bold text-2xl uppercase tracking-wide">
//             Roles and Responsibilities
//           </h2>
//         </div>

//         <div className="grid md:grid-cols-2 text-left text-[#333] leading-relaxed">
//           <div className="space-y-8">
//             <div>
//               <h3 className="text-[#444444] RolesandResponsibilities tracking-wide font-medium text-[18px] mb-3">
//                 Strategic Leadership
//               </h3>
//               <ul className="list-disc text-[#676767] font-light pl-6 space-y-2 text-base">
//                 <li>
//                   Lead and grow the Integrated Insights practice, with a focus
//                   on business development & licensing, pipeline, and on-market
//                   product forecasting.
//                 </li>
//                 <li>
//                   Serve as a senior thought partner to clients, providing
//                   strategic guidance and insight.
//                 </li>
//                 <li>
//                   Drive engagement design, pricing, staffing, and execution
//                   across multiple projects.
//                 </li>
//                 <li>
//                   Develop and retain top talent; foster a high-performing,
//                   inclusive team culture.
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div className="space-y-8 mt-3">
//             <div>
//               <h3 className="text-[#444444] RolesandResponsibilities tracking-wide font-medium text-[18px] mb-3">
//                 Revenue Growth
//               </h3>
//               <ul className="list-disc text-[#676767] font-light pl-6 space-y-1 text-base">
//                 <li>
//                   Proactively identify and pursue growth opportunities within
//                   existing client accounts by engaging in strategic
//                   conversations, uncovering emerging needs, and positioning
//                   Viscadia’s expertise to support new initiatives and add
//                   continued value.
//                 </li>
//                 <li>
//                   Set clear goals and performance objectives for managers to
//                   effectively manage, expand, and deepen client relationships,
//                   ensuring sustained account growth and long-term success.
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <div className="grid md:grid-cols-2 text-left RolesandResponsibilities leading-relaxed">
//           <div className="space-y-8 mt-6">
//             <div>
//               <h3 className="text-[#444444] RolesandResponsibilities tracking-wide font-medium text-[18px] mb-3">
//                 Client Relationships
//               </h3>
//               <ul className="list-disc text-[#676767] font-light pl-6 space-y- text-base">
//                 <li>
//                   Actively build, manage, and expand client relationships by
//                   identifying key stakeholders, developing a deep understanding
//                   of their business challenges and unmet needs, and providing
//                   thought leadership that uncovers new opportunities, mitigates
//                   potential risks, and adds measurable value to their strategic
//                   and operational priorities.
//                 </li>
//                 <li>
//                   Lead the development of thoughtful, tailored, and high-impact
//                   responses to client requests—including Requests for Proposals
//                   (RFPs), scopes of work, and ad hoc inquiries—by crafting
//                   compelling narratives, clearly articulating our capabilities,
//                   and presenting solutions that align with client objectives.
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div className="space-y-8 mt-8">
//             <div>
//               <h3 className="text-[#444444] RolesandResponsibilities tracking-wide font-medium text-[18px] mb-3">
//                 Corporate Growth
//               </h3>
//               <ul className="list-disc text-[#676767] font-light pl-6 space-y-2 text-base">
//                 <li>
//                   Lead the planning and execution of Viscadia’s next phase of
//                   organizational growth, with a focus on scaling the Integrated
//                   Insights team and enhancing operational effectiveness.
//                 </li>
//                 <li>
//                   Drive innovation by spearheading the development and
//                   enhancement of services and offerings—expanding Viscadia’s
//                   capabilities to meet evolving client needs and strengthen our
//                   market position.
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="bg-[#F1F0F1]">
//         <div className="max-w-[1200px] mx-auto py-12 px-6">
//           <div className="text-center mb-10">
//             <img
//               src="/careers/Qualifcation.png"
//               alt="Roles Icon"
//               className="mx-auto mb-4"
//             />
//             <h2 className="text-[#BD302B] mt-5 inline-block font-bold text-2xl uppercase ">
//               Qualifications
//             </h2>
//           </div>

//           <div className="grid md:grid-cols-2 gap-9 text-left RolesandResponsibilities leading-relaxed">
//             <div className="space-y-8">
//               <ul className="list-disc text-[#676767] font-light  space-y-2 text-base">
//                 <li>
//                   Functional Expertise: Proven track record in the Pharma &
//                   Biotech industry, with strong familiarity across a range of
//                   structured and unstructured business challenges.
//                 </li>
//                 <li>
//                   Subject Matter Knowledge: Deep expertise in qualitative and
//                   quantitative market research, secondary data analytics, and
//                   forecasting; experience collaborating on or developing
//                   forecasts for Pharma & Biotech assets is strongly preferred.
//                 </li>
//                 <li>
//                   Consulting Background: Strong consulting foundation with a
//                   focus on problem-solving, value creation, and delivering
//                   actionable insights tailored to client needs.
//                 </li>
//                 <li>
//                   Team Leadership: Experience managing and mentoring
//                   high-performing teams, with a commitment to professional
//                   development and team culture.
//                 </li>
//                 <li>
//                   Project Delivery: Successfully led multiple client engagements
//                   from start to finish, demonstrating excellence in quality,
//                   resource planning, and client relationship management.
//                 </li>
//               </ul>
//             </div>
//             <div className="space-y-8">
//               <ul className="list-disc text-[#676767] font-light  space-y-2 text-base">
//                 <li>
//                   Business Development: History of expanding client
//                   relationships and generating new business opportunities,
//                   including prospecting, pitching, and account growth.
//                 </li>
//                 <li>
//                   Global Delivery Model Exposure: Familiarity with hybrid
//                   onsite-offshore delivery models and experience managing
//                   cross-border collaboration.
//                 </li>
//                 <li>
//                   Tactical Acumen: Working knowledge of pharmaceutical datasets,
//                   audits, and emerging trends in patient-level data is a plus.
//                 </li>
//                 <li>
//                   Professional Experience: 14+ years in consulting, advisory, or
//                   service delivery roles within life sciences or related
//                   sectors.
//                 </li>
//                 <li>
//                   Education: Advanced degree preferred, such as an MBA or PhD
//                   from a top-tier institution or equivalent.
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="max-w-[1200px] mx-auto py-12 px-6">
//         <div className="text-center mb-10">
//           <img
//             src="/careers/Technical-Expertise.png"
//             alt="Roles Icon"
//             className="mx-auto mb-7"
//           />
//           <h2 className="text-[#BD302B] inline-block font-bold text-2xl uppercase tracking-wide">
//             <p>Key Skills</p>
//           </h2>
//         </div>

//         <div className="grid md:grid-cols-2 gap-9 text-left text-[#333] leading-relaxed">
//           {/* Left Column */}
//           <div className="space-y-8">
//             <ul className="list-disc text-[#676767] font-light  space-y-1 text-base">
//               <li>
//                 Uncompromising integrity, strong work ethic, and intrinsic
//                 motivation.
//               </li>
//               <li>
//                 Exceptional attention to detail, with a commitment to delivering
//                 high-quality work.
//               </li>
//               <li>
//                 Strong written and verbal communication skills; able to simplify
//                 complex topics into clear, structured, and compelling messages.
//               </li>
//               <li>
//                 Ability to align personal goals with organizational objectives
//                 to create mutually beneficial outcomes.
//               </li>
//               <li>
//                 Comfortable operating in dynamic, fast-paced environments with
//                 the ability to juggle multiple priorities.
//               </li>
//             </ul>
//           </div>

//           {/* Right Column */}
//           <div className="space-y-8">
//             <ul className="list-disc text-[#676767] font-light  space-y-1 text-base">
//               <li>
//                 Proactive mindset with a strong desire to contribute value to
//                 both clients and team members.
//               </li>
//               <li>
//                 Skilled at building trust and fostering productive relationships
//                 with internal teams and external stakeholders.
//               </li>
//               <li>
//                 Passionate about team-building and committed to mentoring and
//                 developing talent.
//               </li>
//               <li>
//                 Forward-thinking, with a drive to innovate and play a role in
//                 transformative change across projects or organizations.
//               </li>
//               <li>
//                 Willingness to travel globally for client engagements or
//                 internal collaboration, as needed.
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>

//       <div className="Contact Information">
//         <div className="py-8 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-6xl mx-auto">
//             <div className="p-4">
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
//                 <div className="space-y-6">
//                   <div>
//                     <h1 className="text-3xl md:text-4xl font-light text-gray-900 leading-tight">
//                       CONTACT
//                       <br />
//                       INFORMATION
//                     </h1>
//                   </div>

//                   <div className="text-[#63666A] font-light text-[14px] leading-relaxed">
//                     <p>
//                       If you think you are the right person for this job please
//                       <br /> send us your name, contact information and a copy
//                       of
//                       <br /> your resumé.
//                     </p>
//                   </div>
//                 </div>
//                 <form onSubmit={handleSubmit}>
//                   <div className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                       <div className="space-y-4">
//                         <input
//                           type="text"
//                           name="name"
//                           placeholder="Name*"
//                           value={formData.name}
//                           onChange={handleInputChange}
//                           className="w-full bg-transparent border-2 border-[#717073] px-4 py-[15px] text-[12px] placeholder:font-normal focus:outline-none focus:ring focus:ring-[#D68D8D] focus:border-[#717073] focus:shadow-[0_0_0_2px_rgba(214,141,141,0.4)] focus:rounded-[2px]"
//                           required
//                         />
//                         <div>
//                           <input
//                             type="email"
//                             name="email"
//                             placeholder="Email*"
//                             value={formData.email}
//                             onChange={handleInputChange}
//                             className="w-full bg-transparent border-2 border-[#717073] px-4 py-[15px] text-[12px] placeholder:font-normal focus:outline-none focus:ring focus:ring-[#D68D8D] focus:border-[#717073] focus:shadow-[0_0_0_2px_rgba(214,141,141,0.4)] focus:rounded-[2px]"
//                             required
//                           />
//                         </div>
//                       </div>

//                       <div className="row-span-2">
//                         <textarea
//                           name="message"
//                           placeholder="Message"
//                           rows={5}
//                           value={formData.message}
//                           onChange={handleInputChange}
//                           className="w-full h-full px-4 py-3 border-2 border-[#717073] text-[12px] placeholder:font-normal focus:outline-none focus:ring focus:ring-[#D68D8D] focus:border-[#717073] focus:shadow-[0_0_0_2px_rgba(214,141,141,0.4)] focus:rounded-[2px]"
//                         />
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                       <div>
//                         <input
//                           type="tel"
//                           name="contactNumber"
//                           placeholder="Contact Number*"
//                           value={formData.contactNumber}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-[15px] border-2 border-[#717073] text-[12px] placeholder:font-normal focus:outline-none focus:ring focus:ring-[#D68D8D] focus:border-[#717073] focus:shadow-[0_0_0_2px_rgba(214,141,141,0.4)] focus:rounded-[2px]"
//                           required
//                         />
//                       </div>
//                       <div className="w-full max-w-md mx-auto">
//                         <div className="relative z-20">
//                           <input
//                             type="file"
//                             id="resume-upload"
//                             name="resume"
//                             accept=".pdf,.doc,.docx"
//                             onChange={handleFileChange}
//                             className="hidden"
//                             required
//                           />
//                           <label
//                             htmlFor="resume-upload"
//                             className={`w-full h-16 border-2 border-dashed ${
//                               formData.resume instanceof File
//                                 ? "border-green-400 bg-green-50"
//                                 : "border-[#717073] bg-white"
//                             } rounded-[3px] flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 hover:shadow-sm transition-all duration-200`}
//                           >
//                             <div className="px-4 w-full">
//                               <div
//                                 className={`flex flex-col pt-[6px] pb-[29px] pr-[19px] pl-[19px] mt-9 border border-dashed ${
//                                   formData.resume instanceof File
//                                     ? "border-green-400 bg-green-50"
//                                     : "border-[#717073] bg-white"
//                                 } w-full items-center space-y-1`}
//                               >
//                                 <span className="text-[10px] text-gray-300">
//                                   {formData.resume instanceof File
//                                     ? `Selected: ${formData.resume.name}`
//                                     : "Upload Résumé"}{" "}
//                                   <span className="text-blue-500 text-[10px]">
//                                     *
//                                   </span>
//                                 </span>
//                                 <Upload
//                                   size={20}
//                                   className={`${
//                                     formData.resume instanceof File
//                                       ? "text-green-500"
//                                       : "text-gray-500"
//                                   }`}
//                                 />
//                                 {formData.resume instanceof File && (
//                                   <span className="text-[8px] text-green-600 mt-1">
//                                     File ready to upload
//                                   </span>
//                                 )}
//                               </div>
//                             </div>
//                           </label>
//                         </div>
//                       </div>
//                     </div>

//                     <div>
//                       <input
//                         type="text"
//                         name="currentEmployer"
//                         placeholder="Current Employer"
//                         value={formData.currentEmployer}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-3 border-2 border-[#717073] text-[12px] placeholder:font-normal focus:outline-none focus:ring focus:ring-[#D68D8D] focus:border-[#717073] focus:shadow-[0_0_0_2px_rgba(214,141,141,0.4)] focus:rounded-[2px]"
//                       />
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       <div>
//                         <input
//                           type="text"
//                           name="school"
//                           placeholder="Undergraduate / Graduate School*"
//                           value={formData.school}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-3 border-2 border-[#717073] text-[12px] placeholder:font-normal focus:outline-none focus:ring focus:ring-[#D68D8D] focus:border-[#717073] focus:shadow-[0_0_0_2px_rgba(214,141,141,0.4)] focus:rounded-[2px]"
//                           required
//                         />
//                       </div>
//                       <div>
//                         <input
//                           type="text"
//                           name="graduation_year"
//                           placeholder="Year of Graduation*"
//                           value={formData.graduation_year}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-3 border-2 border-[#717073] text-[12px] placeholder:font-normal focus:outline-none focus:ring focus:ring-[#D68D8D] focus:border-[#717073] focus:shadow-[0_0_0_2px_rgba(214,141,141,0.4)] focus:rounded-[2px]"
//                           required
//                         />
//                       </div>
//                     </div>

//                     <div className="flex items-center space-x-3">
//                       <iframe
//                         title="reCAPTCHA"
//                         width="304"
//                         height="78"
//                         role="presentation"
//                         name="a-6pzjew6p77rf"
//                         frameBorder="0"
//                         scrolling="no"
//                         className="font-light"
//                         sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation allow-modals allow-popups-to-escape-sandbox allow-storage-access-by-user-activation"
//                         src="https://www.google.com/recaptcha/api2/anchor?ar=1&amp;k=6LeVakwpAAAAALk4Ijq6jp0nHMRQdotd2_snrKjS&amp;co=aHR0cHM6Ly92aXNjYWRpYS5jb206NDQz&amp;hl=en&amp;v=_mscDd1KHr60EWWbt2I_ULP0&amp;theme=light&amp;size=normal&amp;anchor-ms=20000&amp;execute-ms=15000&amp;cb=qazxd5eynl4g"
//                       />
//                     </div>

//                     <div className="frm_submit justify-end flex gap-4 md:mt-0 mt-5">
//                       <button
//                         className="frm_button_submit bg-[#BD302B] text-white font-sans text-[20px] px-[30px] py-[10px] rounded-sm frm_final_submit"
//                         type="submit"
//                         disabled={loading}
//                       >
//                         {loading ? "Submitting..." : "Submit"}
//                       </button>
//                     </div>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default page;

"use client";
import React, { useState } from "react";
import { Upload } from "lucide-react";
import axios from "axios";
import { API_ENDPOINTS } from "@/endpoint";

// ✅ Safe check for File
const isFile = (val) => typeof File !== "undefined" && val instanceof File;

const page = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    resume: "",
    name: "",
    email: "",
    message: "",
    contactNumber: "",
    currentEmployer: "",
    school: "",
    graduation_year: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e) => {
    if (e.target.files.length === 0) return;

    const selectedFile = e.target.files[0];
    setFormData((prev) => ({ ...prev, resume: selectedFile }));

    const data = new FormData();
    data.append("file", selectedFile);

    try {
      console.log("📤 Uploading file...");

      const uploadResponse = await axios.post(
        API_ENDPOINTS.UPLOAD_SINGLE,
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const uploadedUrl = uploadResponse.data.data.url;
      console.log("✅ File uploaded, URL:", uploadedUrl);

      setFormData((prev) => ({ ...prev, resume: uploadedUrl }));
    } catch (error) {
      console.error("❌ File upload failed:", error);
      alert("File upload failed. Please try again.");
      setFormData((prev) => ({ ...prev, resume: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Resume must be a URL, not a File
      if (!formData.resume || isFile(formData.resume)) {
        alert("Please upload a resume first");
        setLoading(false);
        return;
      }

      const payload = {
        resume: formData.resume,
        name: formData.name,
        email: formData.email,
        message: formData.message,
        contactNumber: formData.contactNumber,
        currentEmployer: formData.currentEmployer,
        school: formData.school,
        graduation_year: formData.graduation_year,
      };

      console.log("📝 Submitting application with payload:", payload);

      const res = await axios.post(API_ENDPOINTS.CAREER_APPLICATION, payload, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("✅ Career application submitted successfully:", res.data);
      alert(res.data.message || "Application submitted successfully!");

      setFormData({
        resume: "",
        name: "",
        email: "",
        message: "",
        contactNumber: "",
        currentEmployer: "",
        school: "",
        graduation_year: "",
      });
    } catch (err) {
      console.error("❌ Error:", err);
      const errorMessage =
        err.response?.data?.message || "Failed to submit application";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="relative w-full h-[290px] bg-[#BD3023] flex items-center">
        <div className="text-left px-6 sm:px-24 space-y-4">
          <h2 className="text-white text-sm sm:text-3xl font-light tracking-wide">
            Careers
          </h2>
          <p className="text-white font-light tracking-wide max-w-3xl text-2xl sm:text-4xl md:text-5xl">
            Working together toward shared success
          </p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="Contact Information">
        <div className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="p-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <div className="space-y-6">
                  <h1 className="text-3xl md:text-4xl font-light text-gray-900 leading-tight">
                    CONTACT <br /> INFORMATION
                  </h1>
                  <p className="text-[#63666A] font-light text-[14px] leading-relaxed">
                    If you think you are the right person for this job please{" "}
                    <br />
                    send us your name, contact information and a copy of <br />{" "}
                    your resumé.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="space-y-4">
                    {/* Name & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="name"
                        placeholder="Name*"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-2 border-[#717073] px-4 py-[15px] text-[12px]"
                        required
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email*"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-2 border-[#717073] px-4 py-[15px] text-[12px]"
                        required
                      />
                    </div>

                    {/* Message */}
                    <textarea
                      name="message"
                      placeholder="Message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-[#717073] text-[12px]"
                    />

                    {/* Contact & Resume */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="tel"
                        name="contactNumber"
                        placeholder="Contact Number*"
                        value={formData.contactNumber}
                        onChange={handleInputChange}
                        className="w-full px-4 py-[15px] border-2 border-[#717073] text-[12px]"
                        required
                      />

                      {/* Resume Upload */}
                      <div className="w-full max-w-md mx-auto">
                        <input
                          type="file"
                          id="resume-upload"
                          name="resume"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                          required
                        />
                        <label
                          htmlFor="resume-upload"
                          className={`w-full h-16 border-2 border-dashed ${
                            isFile(formData.resume)
                              ? "border-green-400 bg-green-50"
                              : "border-[#717073] bg-white"
                          } rounded-[3px] flex flex-col items-center justify-center cursor-pointer`}
                        >
                          <div className="px-4 w-full">
                            <div
                              className={`flex flex-col pt-[6px] pb-[29px] pr-[19px] pl-[19px] mt-9 border border-dashed ${
                                isFile(formData.resume)
                                  ? "border-green-400 bg-green-50"
                                  : "border-[#717073] bg-white"
                              } w-full items-center space-y-1`}
                            >
                              <span className="text-[10px] text-gray-300">
                                {isFile(formData.resume)
                                  ? `Selected: ${formData.resume.name}`
                                  : "Upload Résumé"}{" "}
                                <span className="text-blue-500 text-[10px]">
                                  *
                                </span>
                              </span>
                              <Upload
                                size={20}
                                className={
                                  isFile(formData.resume)
                                    ? "text-green-500"
                                    : "text-gray-500"
                                }
                              />
                              {isFile(formData.resume) && (
                                <span className="text-[8px] text-green-600 mt-1">
                                  File ready to upload
                                </span>
                              )}
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Current Employer */}
                    <input
                      type="text"
                      name="currentEmployer"
                      placeholder="Current Employer"
                      value={formData.currentEmployer}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-[#717073] text-[12px]"
                    />

                    {/* School & Graduation */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="school"
                        placeholder="Undergraduate / Graduate School*"
                        value={formData.school}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-[#717073] text-[12px]"
                        required
                      />
                      <input
                        type="text"
                        name="graduation_year"
                        placeholder="Year of Graduation*"
                        value={formData.graduation_year}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-[#717073] text-[12px]"
                        required
                      />
                    </div>

                    {/* Submit */}
                    <div className="frm_submit flex justify-end">
                      <button
                        className="frm_button_submit bg-[#BD302B] text-white text-[20px] px-[30px] py-[10px] rounded-sm"
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? "Submitting..." : "Submit"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
