import React, { useState } from "react";
import {
  Home,
  Search,
  MapPin,
  Calculator,
  User,
  Plus,
  Bell,
  ChevronRight,
  Briefcase,
  Box,
  Archive,
  Plane,
  ArrowRight,
  Menu,
  HelpCircle,
  FileText,
  Phone,
  Shield,
  Settings,
  LogIn,
  UserCircle,
  Globe,
  X,
  Wallet,
} from "lucide-react";

import { HomeTab } from "./components/HomeTab";
import { TrackingTab } from "./components/TrackingTab";
import { LoginOverlay } from "./components/LoginOverlay";
import { CompleteProfile } from "./components/CompleteProfile";
import { CalculatorTab } from "./components/CalculatorTab";
import { WalletTab } from "./components/WalletTab";

const App = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userPurpose, setUserPurpose] = useState("Personal");
  const [isServicesMenuOpen, setIsServicesMenuOpen] = useState(false);

  // Auth state
  const [loginStep, setLoginStep] = useState(0); // 0 = closed, 1 = mobile input, 2 = otp verification
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);

  const sidebarItems = [
    { name: "Home", icon: <Home size={20} /> },
    { name: "Services", icon: <Briefcase size={20} /> },
    { name: "Track Consignment", icon: <MapPin size={20} /> },
    { name: "My Account", icon: <UserCircle size={20} /> },
    { name: "Manage Address", icon: <MapPin size={20} /> },
    { name: "FAQs", icon: <HelpCircle size={20} /> },
    { name: "Terms & Conditions", icon: <FileText size={20} /> },
    { name: "About Us", icon: <Globe size={20} /> },
    { name: "Contact Us", icon: <Phone size={20} /> },
    { name: "Privacy Policy", icon: <Shield size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> },
    {
      name: "Login/Sign Up",
      icon: <LogIn size={20} />,
      onClick: () => {
        setLoginStep(1);
        setIsMenuOpen(false);
      },
    },
  ];

  const handleOtpChange = (index, value) => {
    if (value.length > 1) value = value.slice(0, 1); // allow only 1 char
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  // New Services based on requirements
  const services = [
    {
      title: "Baggage",
      subtitle: "Door-to-door luggage",
      icon: <Briefcase className="w-6 h-6" />,
      color: "bg-white",
    },
    {
      title: "Package",
      subtitle: "Safe & swift delivery",
      icon: <Box className="w-6 h-6" />,
      color: "bg-white",
    },
    {
      title: "Smart-Box",
      subtitle: "Premium packaging",
      icon: <Archive className="w-6 h-6" />,
      color: "bg-white",
    },
    {
      title: "Airport Services",
      subtitle: "Lounge & transfers",
      icon: <Plane className="w-6 h-6" />,
      color: "bg-white",
    },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200 font-sans">
      {/* Mobile Frame */}
      <div className="w-full max-w-[390px] h-[720px] bg-[#f2e9f0] rounded-[45px] shadow-2xl overflow-hidden relative border-[10px] border-white">
        {/* Status Bar */}

        {/* Header - Removed User Icon, Added Logo & Menu */}
        <header className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            {/* Logo Implementation based on provided public asset */}
            <img
              src="/logo.png"
              alt="Avaan Logo"
              className="h-8 object-contain"
            />
          </div>
          <div className="flex items-center space-x-1">
            <button
              className="p-2 text-[#84246E] active:scale-95 transition-transform"
              onClick={() => setActiveTab("wallet")}
            >
              <Wallet size={22} />
            </button>
            <button
              className="p-2 text-[#84246E]"
              onClick={() => setActiveTab("user")}
            >
              <UserCircle size={22} />
            </button>
            <button
              className="p-2 text-[#84246E]"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </header>

        {/* Content Container */}
        <div className="h-[calc(100%-160px)] overflow-y-auto px-6 scrollbar-hide">
          {activeTab === "home" && (
            <HomeTab setActiveTab={setActiveTab} services={services} />
          )}

          {activeTab === "track" && <TrackingTab />}

          {activeTab === "complete_profile" && (
            <CompleteProfile
              setActiveTab={setActiveTab}
              userPurpose={userPurpose}
              setUserPurpose={setUserPurpose}
            />
          )}

          {activeTab === "calc" && <CalculatorTab />}

          {activeTab === "wallet" && <WalletTab setActiveTab={setActiveTab} />}
        </div>

        {/* Minimal Professional Bottom Dock */}
        <div className="absolute bottom-4 left-0 right-0 px-6 z-50">
          <div className="bg-white/95 backdrop-blur-md rounded-[28px] py-3 px-2 flex items-center justify-around shadow-xl shadow-[#84246E]/10 border border-white">
            <button
              onClick={() => setActiveTab("home")}
              className={`flex flex-col items-center p-1 min-w-[60px] transition-all gap-1 ${activeTab === "home" ? "text-[#84246E]" : "text-gray-400"}`}
            >
              <Home
                size={20}
                className={activeTab === "home" ? "fill-[#84246E]/10" : ""}
              />
              <span className="text-[10px] font-semibold tracking-wide">
                Home
              </span>
            </button>

            <button
              onClick={() => setActiveTab("track")}
              className={`flex flex-col items-center p-1 min-w-[60px] transition-all gap-1 ${activeTab === "track" ? "text-[#84246E]" : "text-gray-400"}`}
            >
              <MapPin
                size={20}
                className={activeTab === "track" ? "fill-[#84246E]/10" : ""}
              />
              <span className="text-[10px] font-semibold tracking-wide">
                Track
              </span>
            </button>

            <div className="relative -top-5 flex flex-col items-center">
              {/* Floating Menu */}
              {isServicesMenuOpen && (
                <div className="absolute bottom-full mb-5 grid grid-cols-2 gap-2 w-[260px] left-1/2 -translate-x-1/2 animate-in slide-in-from-bottom-5 fade-in duration-200 z-50">
                  {services.map((service, index) => (
                    <button
                      key={index}
                      onClick={() => setIsServicesMenuOpen(false)}
                      className="group flex flex-col items-center text-center bg-white p-3 rounded-[20px] shadow-[0_8px_20px_rgb(0,0,0,0.12)] border border-[#f2e9f0]/60 hover:border-[#f2e9f0] hover:scale-[1.03] active:scale-95 transition-all relative z-50 w-full"
                      style={{
                        transitionDelay: `${(services.length - index) * 20}ms`,
                      }}
                    >
                      <div className="text-[#84246E] bg-[#F8F3F7] p-2.5 rounded-[14px] group-hover:bg-[#84246E] group-hover:text-white transition-colors mb-2">
                        <div className="scale-90">{service.icon}</div>
                      </div>
                      <div className="flex flex-col items-center text-center">
                        <span className="text-[13px] font-bold text-[#84246E] leading-tight mb-0.5">
                          {service.title}
                        </span>
                        <span className="text-[9px] font-medium text-[#6B7280] leading-tight tracking-tight px-1">
                          {service.subtitle}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* + Button */}
              <button
                onClick={() => setIsServicesMenuOpen(!isServicesMenuOpen)}
                className={`bg-gradient-to-tr from-[#84246E] to-[#b33190] text-white p-3.5 rounded-full shadow-[0_8px_20px_rgb(132,36,110,0.4)] hover:shadow-[0_8px_25px_rgb(132,36,110,0.5)] active:scale-95 transition-all border-[3px] border-white flex items-center justify-center relative z-50 ${isServicesMenuOpen ? "rotate-[135deg]" : "rotate-0"}`}
              >
                <Plus size={26} strokeWidth={2.5} className="drop-shadow-sm" />
              </button>
            </div>

            <button
              onClick={() => setActiveTab("calc")}
              className={`flex flex-col items-center p-1 min-w-[60px] transition-all gap-1 ${activeTab === "calc" ? "text-[#84246E]" : "text-gray-400"}`}
            >
              <Calculator
                size={20}
                className={activeTab === "calc" ? "fill-[#84246E]/10" : ""}
              />
              <span className="text-[10px] font-semibold tracking-wide">
                Calc
              </span>
            </button>

            <button
              onClick={() => setLoginStep(1)}
              className={`flex flex-col items-center p-1 min-w-[60px] transition-all gap-1 ${activeTab === "user" ? "text-[#84246E]" : "text-gray-400"}`}
            >
              <User
                size={20}
                className={activeTab === "user" ? "fill-[#84246E]/10" : ""}
              />
              <span className="text-[10px] font-semibold tracking-wide">
                Account
              </span>
            </button>
          </div>
        </div>

        {/* Sidebar Overlay */}
        {isMenuOpen && (
          <div className="absolute inset-0 z-[100] flex">
            {/* Dark Backdrop */}
            <div
              className="absolute inset-0 bg-[#001D3D]/50 backdrop-blur-sm transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            ></div>

            {/* Sidebar Content */}
            <div className="relative w-[300px] h-full bg-white shadow-2xl flex flex-col z-10 overflow-y-auto animate-in slide-in-from-left duration-300 rounded-r-[32px]">
              <div className="p-6 pb-2 flex justify-end items-center sticky top-0 bg-white z-20">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-400 hover:text-gray-800 p-2 bg-gray-50 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 px-4 py-2 space-y-1">
                {sidebarItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={item.onClick}
                    className="flex items-center w-full px-4 py-3.5 text-sm font-medium text-[#001D3D] hover:bg-gray-50 rounded-xl transition-colors text-left group"
                  >
                    <span className="text-[#001D3D]/80 group-hover:text-[#84246E] mr-4 transition-colors">
                      {item.icon}
                    </span>
                    {item.name}
                  </button>
                ))}
              </nav>
              <div className="p-6 border-t border-gray-100 text-[11px] text-gray-400  font-medium">
                App Version: v3.8.0
              </div>
            </div>
          </div>
        )}

        {/* Login Flow Overlay Component */}
        <LoginOverlay
          loginStep={loginStep}
          setLoginStep={setLoginStep}
          mobileNumber={mobileNumber}
          setMobileNumber={setMobileNumber}
          otp={otp}
          handleOtpChange={handleOtpChange}
          handleOtpKeyDown={handleOtpKeyDown}
          setActiveTab={setActiveTab}
        />

        {/* Home Indicator */}
        {/* <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full"></div> */}
      </div>
    </div>
  );
};

export default App;
