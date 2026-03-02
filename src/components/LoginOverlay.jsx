import React from "react";

export const LoginOverlay = ({
  loginStep,
  setLoginStep,
  mobileNumber,
  setMobileNumber,
  otp,
  handleOtpChange,
  handleOtpKeyDown,
  setActiveTab,
}) => {
  if (loginStep === 0) return null;

  return (
    <div className="absolute inset-0 z-[110] bg-white flex flex-col animate-in slide-in-from-bottom-4 duration-300">
      {/* Mobile Number Entry (Step 1) */}
      {loginStep === 1 && (
        <div className="flex-1 bg-[#84246E] flex flex-col relative px-8">
          {/* Top section with logo */}
          <div className="flex flex-col items-center pt-24 mb-16">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="none"
              className="text-[#FFC107] mb-1"
            >
              <polygon points="12,20 2,4 22,4" />
            </svg>
            <img
              src="/logo.png"
              alt="Avaan Logo"
              className="h-6 object-contain brightness-0 invert"
            />
          </div>

          {/* Text */}
          <h1 className="text-white text-[32px] font-bold leading-tight mb-4 tracking-tight">
            Welcome to the
            <br />
            future of logistics.
          </h1>
          <p className="text-[#D3B5CB] text-[15px] mb-auto leading-relaxed">
            Seamless shipping for you and your
            <br />
            business.
          </p>

          {/* Bottom Inputs */}
          <div className="pb-16 w-full space-y-5">
            <div className="flex flex-row items-center bg-white/10 rounded-2xl border border-white/20 h-14 overflow-hidden focus-within:border-white transition-colors">
              <div className="text-white font-medium px-5 h-full flex items-center bg-white/10 border-r border-white/10">
                +91
              </div>
              <input
                type="tel"
                placeholder="Enter mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="flex-1 bg-transparent px-4 text-white placeholder:text-white/60 focus:outline-none h-full text-[15px]"
              />
            </div>

            <button
              onClick={() => {
                if (mobileNumber.length >= 10) setLoginStep(2);
              }}
              className="w-full bg-white text-[#84246E] h-14 rounded-2xl font-bold text-[16px] transition-all"
            >
              Send OTP
            </button>
          </div>
        </div>
      )}

      {/* OTP Verification (Step 2) */}
      {loginStep === 2 && (
        <div className="flex-1 bg-white flex flex-col relative px-8 pt-10">
          {/* Go back arrow */}
          <button
            onClick={() => setLoginStep(1)}
            className="mb-8 -ml-2 text-[#84246E] p-2 rounded-full hover:bg-gray-50 transition-colors w-fit"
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

          <h2 className="text-[28px] font-bold text-[#84246E] mb-2 tracking-tight">
            Verify Identity
          </h2>
          <p className="text-[#6B7280] text-[15px] mb-10">
            Enter the 4-digit code sent to your mobile.
          </p>

          {/* OTP Input Grid */}
          <div className="flex justify-between gap-3 mb-12">
            {otp.slice(0, 4).map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                className="w-16 h-16 text-center text-2xl font-bold rounded-2xl bg-[#F8F3F7] focus:outline-none focus:ring-2 focus:ring-[#84246E]/20 text-[#84246E] transition-all"
              />
            ))}
          </div>

          <button
            onClick={() => {
              setLoginStep(0);
              setActiveTab("complete_profile");
            }}
            className="w-full bg-[#84246E] h-14 rounded-2xl text-white font-bold text-[16px] shadow-[0_8px_20px_rgb(132,36,110,0.25)] hover:shadow-[0_8px_25px_rgb(132,36,110,0.35)] hover:-translate-y-0.5 transition-all mb-8"
          >
            Verify &amp; Continue
          </button>

          <div className="text-center pb-8 mt-auto">
            <span className="text-[14px] text-gray-400">
              Didn't receive code?{" "}
            </span>
            <button className="text-[14px] font-bold text-[#84246E]">
              Resend
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
