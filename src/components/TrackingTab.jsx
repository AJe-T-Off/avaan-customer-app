import React, { useState } from "react";
import {
  Search,
  Box,
  QrCode,
  User,
  Clock,
  ChevronRight,
  ChevronLeft,
  Info,
  Truck,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

export const TrackingTab = () => {
  const [currentView, setCurrentView] = useState("default");
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [trackingMethod, setTrackingMethod] = useState("trackingId");

  const getStatusBanner = (status) => {
    switch (status) {
      case "Booked":
        return {
          line1: "Your shipment",
          line2: "is",
          line3: "successfully",
          line4: "booked!",
          highlightColor: "text-[#84246E]",
        };
      case "In Transit":
        return {
          line1: "Your package",
          line2: "is",
          line3: "currently in",
          line4: "transit.",
          highlightColor: "text-[#3b82f6]",
        };
      case "Delivered":
        return {
          line1: "Your package",
          line2: "has been",
          line3: "successfully",
          line4: "delivered!",
          highlightColor: "text-[#22c55e]",
        };
      default:
        return {
          line1: "Your shipment",
          line2: "details",
          line3: "are available",
          line4: "below.",
          highlightColor: "text-gray-500",
        };
    }
  };

  if (currentView === "detail") {
    const banner = getStatusBanner(selectedShipment?.status || "In Transit");

    return (
      <div className="space-y-6 pb-8 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between mt-2">
          <button
            onClick={() => setCurrentView("default")}
            className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-[#84246E] shadow-sm hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft size={20} className="mr-0.5" />
          </button>
          <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-[#84246E] shadow-sm cursor-pointer hover:bg-gray-50 transition-colors">
            <Info size={19} />
          </div>
        </div>

        {/* Status Greeting Large Text */}
        <div className="px-2 pt-2 pb-4">
          <h1 className="text-[38px] font-black leading-[1.1] text-[#0f172a] tracking-tight">
            {banner.line1}
            <br />
            {banner.line2}
            <br />
            <span className={banner.highlightColor}>
              {banner.line3}
              <br />
              {banner.line4}
            </span>
          </h1>
        </div>

        <div className="bg-[#84246E] rounded-[32px] p-6 text-white relative overflow-hidden shadow-2xl shadow-[#84246E]/40">
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">
                  Active Docket
                </p>
                <h2 className="text-2xl font-black mt-1 tracking-tight">
                  {selectedShipment?.id || "DKT-9928341"}
                </h2>
              </div>
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                <Truck size={28} />
              </div>
            </div>
            <div className="mt-8 flex items-center space-x-4">
              <div className="flex-1">
                <p className="text-[10px] opacity-60 uppercase font-bold">
                  Estimated Arrival
                </p>
                <p className="font-bold">Feb 28, 14:30</p>
              </div>
              <div className="h-8 w-[1px] bg-white/20"></div>
              <div className="flex-1 pl-4">
                <p className="text-[10px] opacity-60 uppercase font-bold">
                  Weight
                </p>
                <p className="font-bold">12.5 Kg</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 grid grid-cols-2 gap-8 relative">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#f2e9f0] p-1.5 rounded-full z-10 text-[#84246E]">
            <ArrowRight size={14} />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">
              Origin
            </p>
            <h4 className="text-sm font-bold text-[#84246E]">Mumbai Hub</h4>
            <p className="text-[10px] text-gray-500 font-medium mt-0.5">
              Maharashtra, IN
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">
              Destination
            </p>
            <h4 className="text-sm font-bold text-[#84246E]">Delhi Gateway</h4>
            <p className="text-[10px] text-gray-500 font-medium mt-0.5">
              New Delhi, IN
            </p>
          </div>
        </div>

        <section className="bg-white rounded-[32px] p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
          <h3 className="font-bold text-[#84246E] mb-4 text-[15px] text-center">
            Delivery Progress
          </h3>
          <div className="space-y-6 relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-[#f2e9f0]"></div>

            {[
              {
                label: "Out for Delivery",
                time: "Today, 10:45",
                active: true,
                desc: "Assigned to delivery partner",
              },
              {
                label: "Arrived at Gateway",
                time: "Yesterday, 18:20",
                active: false,
                desc: "Delhi Distribution Center",
              },
              {
                label: "In Transit",
                time: "Feb 26, 09:15",
                active: false,
                desc: "Departed from Mumbai Hub",
              },
              {
                label: "Order Picked Up",
                time: "Feb 25, 14:00",
                active: false,
                desc: "Merchant Warehouse",
              },
            ].map((step, idx) => (
              <div key={idx} className="flex relative z-10">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all min-w-[24px] ${step.active ? "bg-[#84246E] ring-4 ring-[#84246E]/10 flex-none" : "bg-[#f2e9f0] flex-none"}`}
                >
                  {step.active ? (
                    <CheckCircle2 size={14} className="text-white" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  )}
                </div>
                <div className="ml-6 flex-1">
                  <div className="flex justify-between items-start">
                    <h4
                      className={`text-[13px] font-bold transition-colors ${step.active ? "text-[#84246E]" : "text-gray-400"}`}
                    >
                      {step.label}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-bold text-right ml-2">
                      {step.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    {step.desc}
                  </p>
                  {step.active && (
                    <button className="mt-4 w-full bg-[#f2e9f0] text-[#84246E] hover:bg-[#84246E]/10 transition-colors py-3 rounded-2xl flex items-center justify-center font-bold text-xs space-x-2">
                      <MessageCircle size={16} />
                      <span>Contact Agent</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-left duration-300 pb-6">
      {/* Find Package Card */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] mb-8 mt-2 relative overflow-hidden">
        <div className="relative z-10 w-3/4">
          <h2 className="text-[22px] font-bold text-[#84246E] mb-2 leading-[1.15]">
            Let's Find Your
            <br />
            Package!
          </h2>
          <p className="text-[12px] text-gray-500 mb-5 leading-relaxed">
            Track your treasure in seconds.
          </p>
        </div>

        {/* Decorative Box Graphic */}
        <div className="absolute -right-4 top-2 text-[#84246E]/5 rotate-[-15deg]">
          <Box size={100} strokeWidth={1.5} />
        </div>

        {/* Tracking Options Tabs */}
        <div className="flex bg-[#f2e9f0]/40 p-1.5 rounded-[20px] mb-6 relative z-10 w-full">
          <button
            onClick={() => setTrackingMethod("trackingId")}
            className={`flex-1 py-3 text-[13px] font-bold rounded-[16px] transition-all duration-300 ${trackingMethod === "trackingId" ? "bg-white text-[#84246E] shadow-sm" : "text-gray-500 hover:text-[#84246E]"}`}
          >
            Tracking ID
          </button>
          <button
            onClick={() => setTrackingMethod("barcode")}
            className={`flex-1 py-3 text-[13px] font-bold rounded-[16px] transition-all duration-300 ${trackingMethod === "barcode" ? "bg-white text-[#84246E] shadow-sm" : "text-gray-500 hover:text-[#84246E]"}`}
          >
            Barcode
          </button>
        </div>

        {/* Input/Action Area based on selected method */}
        <div className="relative z-10 animate-in fade-in zoom-in-95 duration-200">
          {trackingMethod === "trackingId" ? (
            <>
              <div className="relative mb-5">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#84246E]/40"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Enter your package number"
                  className="w-full bg-[#f2e9f0]/40 border border-[#f2e9f0] rounded-[18px] py-4 pl-11 pr-4 text-[13px] font-medium focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all placeholder:text-gray-400"
                />
              </div>

              <button className="w-full bg-[#84246E] text-white font-bold py-4 rounded-[18px] shadow-lg shadow-[#84246E]/20 hover:-translate-y-0.5 transition-all text-[14px]">
                Find Package
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center pt-2 pb-1">
              <div className="w-20 h-20 bg-[#f2e9f0] rounded-[22px] flex items-center justify-center mb-5 transform rotate-6 shadow-sm border border-white relative">
                <div className="absolute inset-0 bg-white/40 rounded-[22px] blur-sm"></div>
                <div className="w-14 h-14 bg-white rounded-xl shadow-[0_2px_10px_rgb(0,0,0,0.05)] border border-gray-50 flex flex-col items-center justify-center z-10 p-2.5">
                  <QrCode
                    className="text-[#84246E]"
                    size={26}
                    strokeWidth={1.5}
                  />
                  <div className="w-full h-1 bg-[#84246E]/10 mt-1.5 rounded-full"></div>
                  <div className="w-3/4 h-1 bg-[#84246E]/10 mt-1 rounded-full"></div>
                </div>
              </div>
              <p className="text-[12px] text-gray-500 mb-5 text-center px-4 leading-relaxed font-medium">
                Hold your camera up to the receipt barcode to scan and track
                automatically.
              </p>
              <button className="w-full bg-[#f2e9f0] text-[#84246E] font-bold py-4 rounded-[18px] hover:bg-[#84246E]/10 transition-all text-[14px] flex items-center justify-center gap-2">
                <QrCode size={18} />
                Open Scanner
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recently Shipped Section */}
      <section>
        <h3 className="text-[17px] font-bold text-[#84246E] px-2 mb-4 tracking-tight">
          Recently Shipped
        </h3>
        <div className="space-y-3">
          {[
            { id: "DKT-9928341", status: "In Transit", time: "Exp. Friday" },
            { id: "DKT-8810293", status: "Delivered", time: "Yesterday" },
            { id: "DKT-7729102", status: "Booked", time: "Today" },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedShipment(item);
                setCurrentView("detail");
              }}
              className="w-full bg-white p-5 rounded-[22px] flex items-center justify-between hover:border-[#84246E]/20 border border-transparent transition-all shadow-[0_4px_20px_rgb(0,0,0,0.03)] group"
            >
              <div className="flex items-center">
                <div className="w-11 h-11 bg-[#f2e9f0] rounded-[14px] flex items-center justify-center text-[#84246E]">
                  <Clock size={18} />
                </div>
                <div className="ml-3 text-left">
                  <h4 className="font-bold text-[14px] text-[#84246E]">
                    {item.id}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-medium mt-0.5">
                    {item.time}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span
                  className={`text-[9px] font-black uppercase px-2.5 py-1.5 rounded-lg tracking-wider ${item.status === "Delivered" ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"}`}
                >
                  {item.status}
                </span>
                <ChevronRight
                  size={16}
                  className="text-gray-300 group-hover:text-[#84246E] transition-colors group-hover:translate-x-0.5"
                />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
