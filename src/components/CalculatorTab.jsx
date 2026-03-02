import React, { useState } from "react";
import {
  MapPin,
  Box,
  Scale,
  Package,
  Globe2,
  Map,
  ArrowRight,
  Plane,
  Truck,
  CheckCircle2,
  Ruler,
  Calculator,
  Briefcase,
  Archive,
  ChevronLeft,
} from "lucide-react";

export const CalculatorTab = () => {
  const [step, setStep] = useState(1);
  const [shippingType, setShippingType] = useState("domestic"); // domestic, international
  const [weightType, setWeightType] = useState("weight"); // weight, dimensions
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
      setShowResults(true);
    }, 1500); // 1.5s animation
  };

  if (showResults) {
    return (
      <div className="space-y-4 pb-24 animate-in slide-in-from-right duration-300">
        <div className="flex items-center mt-2 space-x-4">
          <button
            onClick={() => {
              setShowResults(false);
              setStep(1);
            }}
            className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-[#84246E] shadow-sm hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft size={20} className="mr-0.5" />
          </button>
          <h1 className="text-xl font-bold text-[#84246E]">
            Available Services
          </h1>
        </div>

        {/* Origin / Dest summary */}
        <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex items-center justify-between">
          <div className="flex-1">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">
              From
            </p>
            <p className="font-bold text-[#84246E] text-[13px]">
              {shippingType === "domestic" ? "500001" : "India"}
            </p>
          </div>
          <div className="mx-4 text-gray-300 flex-none">
            <ArrowRight size={16} />
          </div>
          <div className="flex-1 text-right">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">
              To
            </p>
            <p className="font-bold text-[#84246E] text-[13px]">
              {shippingType === "domestic" ? "110001" : "USA"}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Standard Domestic Services */}
          {shippingType === "domestic" && (
            <>
              {/* Domestic Courier */}
              <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[14px] bg-[#f2e9f0] text-[#84246E] flex items-center justify-center">
                    <Truck size={20} />
                  </div>
                  <h3 className="font-bold text-[15px] text-[#84246E]">
                    Domestic Courier
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="bg-[#fcfafc] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#84246E] text-[14px]">
                          Express
                        </span>
                        <span className="bg-[#84246E] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY AIR
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 1-2 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#84246E] text-[16px]">
                        ₹812
                      </span>
                    </div>
                  </div>

                  <div className="bg-white border border-[#f2e9f0] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#213c6b] text-[14px]">
                          Priority
                        </span>
                        <span className="bg-[#e4e9f2] text-[#65799b] text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY ROAD
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 3-5 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#213c6b] text-[16px]">
                        ₹429
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Package */}
              <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[14px] bg-[#f2e9f0] text-[#84246E] flex items-center justify-center">
                    <Box size={20} />
                  </div>
                  <h3 className="font-bold text-[15px] text-[#84246E]">
                    Package
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="bg-[#fcfafc] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#84246E] text-[14px]">
                          Express
                        </span>
                        <span className="bg-[#84246E] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY AIR
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 1-2 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#84246E] text-[16px]">
                        ₹665
                      </span>
                    </div>
                  </div>

                  <div className="bg-white border border-[#f2e9f0] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#213c6b] text-[14px]">
                          Priority
                        </span>
                        <span className="bg-[#e4e9f2] text-[#65799b] text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY ROAD
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 3-5 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#213c6b] text-[16px]">
                        ₹410
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Smart Box */}
              <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[14px] bg-[#f2e9f0] text-[#84246E] flex items-center justify-center">
                    <Archive size={20} />
                  </div>
                  <h3 className="font-bold text-[15px] text-[#84246E]">
                    Smart Box
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="bg-[#fcfafc] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#84246E] text-[14px]">
                          Express
                        </span>
                        <span className="bg-[#84246E] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY AIR
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 1-2 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#84246E] text-[16px]">
                        ₹950
                      </span>
                    </div>
                  </div>

                  <div className="bg-white border border-[#f2e9f0] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#213c6b] text-[14px]">
                          Priority
                        </span>
                        <span className="bg-[#e4e9f2] text-[#65799b] text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY ROAD
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 3-5 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#213c6b] text-[16px]">
                        ₹620
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Baggage */}
              <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[14px] bg-[#f2e9f0] text-[#84246E] flex items-center justify-center">
                    <Briefcase size={20} />
                  </div>
                  <h3 className="font-bold text-[15px] text-[#84246E]">
                    Baggage
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="bg-[#fcfafc] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#84246E] text-[14px]">
                          Express
                        </span>
                        <span className="bg-[#84246E] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY AIR
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 1-2 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#84246E] text-[16px]">
                        ₹1,020
                      </span>
                    </div>
                  </div>

                  <div className="bg-white border border-[#f2e9f0] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#213c6b] text-[14px]">
                          Priority
                        </span>
                        <span className="bg-[#e4e9f2] text-[#65799b] text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                          BY ROAD
                        </span>
                      </div>
                      <p className="text-[#65799b] text-[11px] font-medium mt-1">
                        Delivery in 3-5 days
                      </p>
                    </div>
                    <div>
                      <span className="font-black text-[#213c6b] text-[16px]">
                        ₹720
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* International Exclusive Services */}
          {shippingType === "international" && (
            <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-[14px] bg-[#f2e9f0] text-[#84246E] flex items-center justify-center">
                  <Globe2 size={20} />
                </div>
                <h3 className="font-bold text-[15px] text-[#84246E]">
                  International Shipping
                </h3>
              </div>
              <div className="space-y-3">
                <div className="bg-[#fcfafc] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#84246E] text-[14px]">
                        Express
                      </span>
                      <span className="bg-[#84246E] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                        BY AIR
                      </span>
                    </div>
                    <p className="text-[#65799b] text-[11px] font-medium mt-1">
                      Delivery in 2-4 days
                    </p>
                  </div>
                  <div>
                    <span className="font-black text-[#84246E] text-[16px]">
                      ₹2,100
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-[#f2e9f0] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#213c6b] text-[14px]">
                        Priority
                      </span>
                      <span className="bg-[#e4e9f2] text-[#65799b] text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                        BY AIR
                      </span>
                    </div>
                    <p className="text-[#65799b] text-[11px] font-medium mt-1">
                      Delivery in 4-6 days
                    </p>
                  </div>
                  <div>
                    <span className="font-black text-[#213c6b] text-[16px]">
                      ₹1,650
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-[#f2e9f0] rounded-[16px] p-4 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#213c6b] text-[14px]">
                        Express Saver
                      </span>
                      <span className="bg-[#e4e9f2] text-[#65799b] text-[9px] font-bold px-1.5 py-0.5 rounded-[4px]">
                        BY ROAD/SEA
                      </span>
                    </div>
                    <p className="text-[#65799b] text-[11px] font-medium mt-1">
                      Delivery in 7-14 days
                    </p>
                  </div>
                  <div>
                    <span className="font-black text-[#213c6b] text-[16px]">
                      ₹1,100
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-left duration-300 pb-24">
      {/* Header Topic */}
      <div className="mb-6 mt-2">
        <h1 className="text-2xl font-black text-[#84246E] leading-[1.15]">
          Let's Calculate
          <br />
          Your Shipping Cost
        </h1>
        <p className="text-[12px] text-gray-500 mt-2 font-medium">
          Get instant estimates based on your package details.
        </p>
      </div>

      {/* Main Form Container */}
      <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] relative overflow-hidden">
        {/* Type Toggle */}
        <div className="flex bg-[#f2e9f0]/50 p-1.5 rounded-[20px] mb-8 relative z-10">
          <button
            onClick={() => setShippingType("domestic")}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 text-[13px] font-bold rounded-[16px] transition-all duration-300 ${
              shippingType === "domestic"
                ? "bg-white text-[#84246E] shadow-sm"
                : "text-gray-500 hover:text-[#84246E]"
            }`}
          >
            <Map size={16} />
            <span>Domestic</span>
          </button>
          <button
            onClick={() => setShippingType("international")}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 text-[13px] font-bold rounded-[16px] transition-all duration-300 ${
              shippingType === "international"
                ? "bg-white text-[#84246E] shadow-sm"
                : "text-gray-500 hover:text-[#84246E]"
            }`}
          >
            <Globe2 size={16} />
            <span>International</span>
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-6 relative z-10">
          {/* Location Fields */}
          <div className="space-y-4">
            <h3 className="text-[13px] font-bold text-[#84246E] uppercase tracking-wider opacity-80">
              Location Details
            </h3>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#f2e9f0] rounded-full flex items-center justify-center text-[#84246E]">
                <MapPin size={12} fill="currentColor" />
              </div>
              <input
                type="text"
                readOnly={shippingType === "international"}
                value={shippingType === "international" ? "India" : ""}
                placeholder="Pickup Pincode or Location"
                className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-4 pl-14 pr-4 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#84246E]/10 rounded-full flex items-center justify-center text-[#84246E]">
                <MapPin size={12} />
              </div>

              {shippingType === "international" ? (
                <select className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-4 pl-14 pr-4 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all text-gray-700 appearance-none">
                  <option value="" disabled selected>
                    Select Destination Country
                  </option>
                  <option value="usa">USA</option>
                  <option value="uk">United Kingdom</option>
                  <option value="ca">Canada</option>
                  <option value="au">Australia</option>
                  <option value="ae">UAE</option>
                </select>
              ) : (
                <input
                  type="text"
                  placeholder="Drop Pincode or Location"
                  className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-4 pl-14 pr-4 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all placeholder:text-gray-400"
                />
              )}
            </div>
          </div>

          <div className="w-full h-[1px] bg-gray-100 my-2"></div>

          {/* Package Details */}
          <div className="space-y-4">
            <div className="flex flex-col space-y-3 mb-2">
              <h3 className="text-[13px] font-bold text-[#84246E] uppercase tracking-wider opacity-80 leading-tight">
                PACKAGE DETAILS
              </h3>
              <div className="flex bg-[#f4f5f7] p-1.5 rounded-2xl w-fit">
                <button
                  onClick={() => setWeightType("weight")}
                  className={`px-4 py-2 text-[12px] font-bold rounded-[12px] transition-all text-center leading-[1.1] ${
                    weightType === "weight"
                      ? "bg-white text-[#84246E] shadow-sm"
                      : "text-gray-500"
                  }`}
                >
                  Weight
                  <br />
                  Only
                </button>
                <button
                  onClick={() => setWeightType("dimensions")}
                  className={`px-4 py-2 text-[12px] font-bold rounded-[12px] transition-all text-center leading-[1.1] ${
                    weightType === "dimensions"
                      ? "bg-white text-[#84246E] shadow-sm"
                      : "text-gray-500"
                  }`}
                >
                  Dimensions +<br />
                  Weight
                </button>
              </div>
            </div>

            {weightType === "weight" ? (
              <div className="relative">
                <Scale
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="number"
                  placeholder="Total Weight"
                  className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-4 pl-12 pr-12 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all placeholder:text-gray-400"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#84246E] font-bold text-[13px]">
                  KG
                </span>
              </div>
            ) : (
              <div className="space-y-3 animate-in fade-in duration-300">
                <div className="grid grid-cols-3 gap-3">
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="L"
                      className="w-full bg-gray-50 border border-gray-100 rounded-[16px] py-3 px-3 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all text-center"
                    />
                    <span className="absolute bottom-1 right-2 text-[9px] text-gray-400 font-bold">
                      cm
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="W"
                      className="w-full bg-gray-50 border border-gray-100 rounded-[16px] py-3 px-3 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all text-center"
                    />
                    <span className="absolute bottom-1 right-2 text-[9px] text-gray-400 font-bold">
                      cm
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="H"
                      className="w-full bg-gray-50 border border-gray-100 rounded-[16px] py-3 px-3 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all text-center"
                    />
                    <span className="absolute bottom-1 right-2 text-[9px] text-gray-400 font-bold">
                      cm
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <Scale
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="number"
                    placeholder="Actual Weight"
                    className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-4 pl-12 pr-12 text-[14px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all placeholder:text-gray-400"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#84246E] font-bold text-[13px]">
                    KG
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Decorative Graphic Element */}
        <div className="absolute -right-6 -bottom-6 text-[#84246E]/5 rotate-12 pointer-events-none">
          <Calculator size={150} strokeWidth={1} />
        </div>
      </div>

      {/* Calculate Button */}
      <div className="mt-8 relative z-20">
        <button
          onClick={handleCalculate}
          disabled={isCalculating}
          className="w-full bg-[#84246E] text-white font-bold py-4 rounded-[20px] shadow-lg shadow-[#84246E]/20 active:scale-95 transition-all text-[15px] flex justify-center items-center overflow-hidden relative"
        >
          {isCalculating ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Calculating...</span>
            </div>
          ) : (
            <span>Show Estimated Cost</span>
          )}

          {/* Button shine effect */}
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
        </button>
      </div>
    </div>
  );
};
