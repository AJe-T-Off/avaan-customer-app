import React, { useState } from "react";

export const CompleteProfile = ({
  setActiveTab,
  userPurpose,
  setUserPurpose,
}) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    companyName: "",
    packagesPerMonth: "",
    gstTin: "",
    companyPhone: "",
    preferredAddress: "",
    companyAddress: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (userPurpose === "Business") {
      setStep(2);
    } else {
      setActiveTab("home");
    }
  };

  const handleFinish = () => {
    setActiveTab("home");
  };

  return (
    <div className="absolute inset-0 z-[105] bg-white flex flex-col animate-in slide-in-from-right-8 duration-300">
      {step === 1 && (
        <div className="flex-1 flex flex-col relative px-8 pt-16 min-h-0">
          <h2 className="text-[28px] font-bold text-[#84246E] mb-2 tracking-tight leading-tight shrink-0">
            Complete Profile
          </h2>
          <p className="text-[#6B7280] text-[15px] mb-10 shrink-0">
            Tell us a bit about yourself.
          </p>

          <div className="space-y-6 flex-1 overflow-y-auto min-h-0 pb-4 scrollbar-hide">
            {/* Username */}
            <div>
              <label className="text-[11px] font-bold tracking-widest text-[#84246E] uppercase mb-2 block">
                Username
              </label>
              <div className="flex items-center bg-[#F8F3F7] rounded-[16px] px-4 h-14">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-400 mr-3"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  className="flex-1 bg-transparent text-[15px] text-gray-800 placeholder:text-[#9CA3AF] focus:outline-none h-full"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="text-[11px] font-bold tracking-widest text-[#84246E] uppercase mb-2 block">
                Email Address
              </label>
              <div className="flex items-center bg-[#F8F3F7] rounded-[16px] px-4 h-14">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-400 mr-3"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rahul@example.com"
                  className="flex-1 bg-transparent text-[15px] text-gray-800 placeholder:text-[#9CA3AF] focus:outline-none h-full"
                />
              </div>
            </div>

            {/* Primary Purpose */}
            <div>
              <label className="text-[11px] font-bold tracking-widest text-[#84246E] uppercase mb-2 block">
                Primary Purpose
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setUserPurpose("Personal")}
                  className={`flex-1 h-14 rounded-2xl font-bold text-[15px] transition-all border-2 ${
                    userPurpose === "Personal"
                      ? "bg-[#84246E] text-white border-[#84246E] shadow-sm"
                      : "bg-white text-[#9CA3AF] border-gray-100 hover:border-gray-200"
                  }`}
                >
                  Personal
                </button>
                <button
                  onClick={() => setUserPurpose("Business")}
                  className={`flex-1 h-14 rounded-2xl font-bold text-[15px] transition-all border-2 ${
                    userPurpose === "Business"
                      ? "bg-[#84246E] text-white border-[#84246E] shadow-sm"
                      : "bg-white text-[#9CA3AF] border-gray-100 hover:border-gray-200"
                  }`}
                >
                  Business
                </button>
              </div>
            </div>
          </div>

          <div className="pb-10 pt-4 mt-auto">
            <button
              onClick={handleNext}
              className="w-full bg-[#84246E] h-14 rounded-2xl text-white font-bold text-[16px] shadow-[0_8px_20px_rgb(132,36,110,0.25)] hover:shadow-[0_8px_25px_rgb(132,36,110,0.35)] hover:-translate-y-0.5 transition-all"
            >
              Next Step
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1 flex flex-col relative px-8 pt-8 min-h-0">
          <button
            onClick={() => setStep(1)}
            className="mb-6 -ml-2 text-[#84246E] p-2 rounded-full hover:bg-gray-50 transition-colors w-fit shrink-0"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <h2 className="text-[28px] font-bold text-[#84246E] mb-2 tracking-tight leading-tight shrink-0">
            Business KYC
          </h2>
          <p className="text-[#6B7280] text-[15px] mb-8 shrink-0">
            Let's verify your company details.
          </p>

          <div className="space-y-6 flex-1 overflow-y-auto min-h-0 pb-4 scrollbar-hide">
            {/* COMPANY DETAILS */}
            <div>
              <label className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase mb-4 block">
                Company Details
              </label>
              <div className="space-y-3">
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Registered Company Name"
                  className="w-full bg-[#F8F3F7] rounded-[16px] px-5 h-[52px] text-[14px] text-gray-800 placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#84246E]/30"
                />
                <div className="flex gap-3">
                  <input
                    type="text"
                    name="gstTin"
                    value={formData.gstTin}
                    onChange={handleChange}
                    placeholder="GSTIN Number"
                    className="flex-1 min-w-0 bg-[#F8F3F7] rounded-[16px] px-5 h-[52px] text-[14px] text-gray-800 placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#84246E]/30 uppercase"
                  />
                  <input
                    type="text"
                    name="packagesPerMonth"
                    value={formData.packagesPerMonth}
                    onChange={handleChange}
                    placeholder="Expected Monthly..."
                    className="flex-1 min-w-0 bg-[#F8F3F7] rounded-[16px] px-5 h-[52px] text-[14px] text-gray-800 placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#84246E]/30"
                  />
                </div>
              </div>
            </div>

            {/* CONTACT & ADDRESS */}
            <div>
              <label className="text-[10px] font-bold tracking-widest text-[#9CA3AF] uppercase mb-4 block">
                Contact & Address
              </label>
              <div className="space-y-3">
                <input
                  type="tel"
                  name="companyPhone"
                  value={formData.companyPhone}
                  onChange={handleChange}
                  placeholder="Company Phone Number"
                  className="w-full bg-[#F8F3F7] rounded-[16px] px-5 h-[52px] text-[14px] text-gray-800 placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#84246E]/30"
                />
                <textarea
                  name="companyAddress"
                  value={formData.companyAddress}
                  onChange={handleChange}
                  placeholder="Registered Company Address"
                  className="w-full bg-[#F8F3F7] rounded-[16px] px-5 py-4 text-[14px] text-gray-800 placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#84246E]/30 min-h-[90px] resize-none"
                />
              </div>
            </div>

            {/* Upload Docs */}
            <div className="mt-6 border border-dashed border-[#D3B5CB] bg-[#FFFBFD] rounded-[20px] p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-[#F8F3F7] transition-colors mb-2">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_2px_10px_rgb(132,36,110,0.08)] mb-4 text-[#84246E]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
              </div>
              <span className="font-bold text-[#84246E] text-[14px] mb-1.5">
                Upload Registration Docs
              </span>
              <span className="text-[10px] text-[#9CA3AF] font-bold uppercase tracking-widest">
                PDF, JPG or PNG (Max 5MB)
              </span>
            </div>
          </div>

          <div className="pb-8 pt-2 mt-auto">
            <button
              onClick={handleFinish}
              className="w-full bg-[#84246E] h-14 rounded-2xl text-white font-bold text-[16px] shadow-[0_8px_20px_rgb(132,36,110,0.25)] hover:shadow-[0_8px_25px_rgb(132,36,110,0.35)] hover:-translate-y-0.5 transition-all"
            >
              Complete Registration
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
