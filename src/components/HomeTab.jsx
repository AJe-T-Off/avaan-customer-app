import React, { useState, useEffect } from "react";
import {
  Search,
  Plane,
  Briefcase,
  Box,
  Archive,
  ArrowRight,
  Calculator,
  ChevronRight,
  ChevronLeft,
  Globe2,
} from "lucide-react";

export const HomeTab = ({ setActiveTab, services }) => {
  const [currentBanner, setCurrentBanner] = useState(0);

  const banners = [
    {
      title: "National Courier Price Drop!",
      subtitle: "Reliable deliveries starting at just ₹49/kg across India.",
      label: "LIMITED OFFER",
      bg: "bg-[#84246E]",
      icon: <Plane size={140} strokeWidth={1} />,
    },
    {
      title: "International Shipping",
      subtitle: "Send parcels globally with premium customs clearance.",
      label: "NEW SERVICE",
      bg: "bg-[#213c6b]",
      icon: <Globe2 size={140} strokeWidth={1} />,
    },
    {
      title: "Smart Box Packaging",
      subtitle: "Free premium packaging for all valuable items.",
      label: "PROMO",
      bg: "bg-[#0d552c]",
      icon: <Archive size={140} strokeWidth={1} />,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const nextBanner = () =>
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  const prevBanner = () =>
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  return (
    <div className="animate-in fade-in duration-300">
      {/* Greeting */}
      <section className="mt-4 mb-6">
        <h2 className="text-[#84246E] text-sm font-semibold tracking-wide uppercase opacity-80">
          Welcome to
        </h2>
        <h1 className="text-3xl font-bold text-[#84246E]">Avaan</h1>
      </section>

      {/* Clickable Track Bar */}
      <div
        onClick={() => setActiveTab("track")}
        className="mb-8 relative group cursor-pointer transform transition-transform hover:-translate-y-0.5"
      >
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#84246E] opacity-70"
          size={20}
        />
        <div className="w-full bg-white rounded-2xl py-4 pl-12 pr-4 text-[14px] shadow-[0_4px_16px_rgb(0,0,0,0.04)] border border-transparent text-gray-400 font-medium">
          Track your shipment...
        </div>
      </div>

      {/* Promotion Banner Carousel */}
      <div className="relative mb-8 group">
        <div className="overflow-hidden rounded-[28px] shadow-lg relative h-[210px]">
          <div
            className="flex transition-transform duration-500 h-full"
            style={{ transform: `translateX(-${currentBanner * 100}%)` }}
          >
            {banners.map((banner, index) => (
              <section
                key={index}
                className={`relative w-full h-full flex-shrink-0 ${banner.bg} text-white p-6 pb-2`}
              >
                <div className="relative z-10 w-2/3">
                  <span className="bg-white/20 text-[10px] font-bold py-1 px-3 rounded-full mb-2 inline-block">
                    {banner.label}
                  </span>
                  <h2 className="text-xl font-bold leading-tight">
                    {banner.title}
                  </h2>
                  <p className="text-xs mt-2 text-[#f2e9f0]/80">
                    {banner.subtitle}
                  </p>
                  <button className="mt-4 bg-[#f2e9f0] text-gray-800 px-6 py-2 rounded-xl text-xs font-bold hover:brightness-105 transition-all flex items-center shadow-sm">
                    Book Now
                    <ArrowRight size={14} className="ml-2" />
                  </button>
                </div>
                <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white/10 rotate-12">
                  {banner.icon}
                </div>
              </section>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-1.5 z-20">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentBanner === index
                    ? "bg-white w-4"
                    : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={prevBanner}
          className="absolute -left-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm shadow-md text-[#84246E] p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20 active:scale-95"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={nextBanner}
          className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm shadow-md text-[#84246E] p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20 active:scale-95"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Service Section Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-[#84246E]">Our Services</h3>
      </div>

      {/* Services Carousel */}
      <div className="flex overflow-x-auto gap-4 pb-4 -mx-6 px-6 scrollbar-hide snap-x">
        {services.map((service, idx) => (
          <button
            key={idx}
            className="flex-none w-[130px] snap-center bg-white p-5 rounded-[24px] shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:-translate-y-1 transition-all text-left group"
          >
            <div className="text-[#84246E] mb-4 bg-[#f2e9f0] w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-[#84246E] group-hover:text-white transition-colors">
              {service.icon}
            </div>
            <h4 className="font-bold text-sm text-[#84246E] leading-snug">
              {service.title}
            </h4>
            <p className="text-[11px] text-gray-400 mt-1">{service.subtitle}</p>
          </button>
        ))}
      </div>

      {/* Sub-CTA */}
      <button className="w-full my-6 bg-[#84246E]/5 rounded-2xl p-4 flex items-center justify-between group">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-[#84246E] rounded-full flex items-center justify-center text-white mr-3">
            <Calculator size={18} />
          </div>
          <span className="text-[#84246E] font-bold text-sm">
            Instant Rate / Location / Transit Finder
          </span>
        </div>
        <ChevronRight
          size={18}
          className="text-[#84246E] group-hover:translate-x-1 transition-transform"
        />
      </button>
    </div>
  );
};
