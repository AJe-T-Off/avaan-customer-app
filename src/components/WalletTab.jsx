import React, { useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Truck,
  Clock,
  ArrowDownLeft,
  ArrowUpRight,
  HelpCircle,
  X,
  Calendar,
} from "lucide-react";

// Minimal skeleton for loading states if ever requested
const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-gray-200 ${className}`}></div>
);

export const WalletTab = ({ setActiveTab }) => {
  const [txFilter, setTxFilter] = useState("all"); // all, added, spent
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [filterDate, setFilterDate] = useState("");
  const [tempFilterDate, setTempFilterDate] = useState("");
  const [showCalendarPopover, setShowCalendarPopover] = useState(false);
  const [showTopupModal, setShowTopupModal] = useState(false);

  // Mock transaction data
  const allTransactions = [
    {
      id: 1,
      type: "spent",
      title: "Shipment #DKT-992",
      date: "22 Dec 2023",
      amount: 450,
    },
    {
      id: 2,
      type: "added",
      title: "Wallet Top Up",
      date: "20 Dec 2023",
      amount: 2000,
    },
    {
      id: 3,
      type: "spent",
      title: "Smart-Box Order",
      date: "18 Dec 2023",
      amount: 150,
    },
    {
      id: 4,
      type: "spent",
      title: "International Freight",
      date: "15 Dec 2023",
      amount: 1250,
    },
    {
      id: 5,
      type: "added",
      title: "Refund #DKT-110",
      date: "10 Dec 2023",
      amount: 300,
    },
    {
      id: 6,
      type: "spent",
      title: "Package Courier",
      date: "05 Dec 2023",
      amount: 80,
    },
  ];

  // Filter Logic
  const filtered = allTransactions.filter((t) => {
    if (txFilter !== "all" && t.type !== txFilter) return false;
    if (
      searchQuery &&
      !t.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    if (filterDate) {
      if (
        new Date(t.date).toDateString() !== new Date(filterDate).toDateString()
      )
        return false;
    }
    return true;
  });

  // Pagination Logic
  const itemsPerPage = 4;
  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  if (isLoading) {
    return (
      <div className="space-y-[20px] pb-[96px]">
        <div className="flex items-center justify-between mt-[12px]">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
          <div className="w-8 h-8"></div>
        </div>
        <Skeleton className="h-[100px] w-full rounded-[24px]" />
        <div className="flex gap-[12px]">
          <Skeleton className="h-[48px] flex-1 rounded-[16px]" />
          <Skeleton className="h-[48px] flex-1 rounded-[16px]" />
        </div>
        <Skeleton className="h-[40px] w-full rounded-[16px]" />
        <div className="space-y-[10px]">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[68px] w-full rounded-[20px]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-[20px] pb-[96px] animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mt-[12px]">
        <button
          onClick={() => setActiveTab("home")}
          className="p-[6px] bg-white rounded-full text-[#84246E] shadow-sm active:scale-95 transition-transform"
        >
          <ChevronLeft size={20} className="mr-0.5" />
        </button>
        <h1 className="text-[20px] font-bold text-[#84246E]">My Wallet</h1>
        <button className="p-[6px] bg-white rounded-full text-[#84246E] shadow-sm active:scale-95 transition-transform">
          <HelpCircle size={20} />
        </button>
      </div>

      {/* Balance Card */}
      <div className="bg-white p-[20px] rounded-[24px] shadow-sm flex justify-between items-center">
        <div>
          <p className="text-[14px] text-gray-500 mb-[4px]">Your balance</p>
          <h2 className="text-[36px] font-bold text-slate-900 tracking-tight leading-none">
            ₹2,440.00
          </h2>
          <p className="text-[13px] text-gray-400 mt-[6px]">
            Total Spent: ₹1,930.00
          </p>
        </div>
        <button
          onClick={() => setShowTopupModal(true)}
          className="bg-[#f2e9f0] text-[#84246E] px-[16px] py-[10px] rounded-[16px] font-bold text-[14px] shadow-sm active:scale-95 transition-transform"
        >
          Top up
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-[12px]">
        <button
          onClick={() => setActiveTab("home")}
          className="flex-1 bg-white py-[12px] rounded-[16px] flex items-center justify-center space-x-[8px] shadow-sm font-bold text-[14px] text-slate-700 active:scale-95 transition-transform border border-transparent hover:border-[#84246E]/10"
        >
          <Truck size={16} className="text-[#84246E]" />
          <span>Order us</span>
        </button>
        <button
          onClick={() => setActiveTab("track")}
          className="flex-1 bg-white py-[12px] rounded-[16px] flex items-center justify-center space-x-[8px] shadow-sm font-bold text-[14px] text-slate-700 active:scale-95 transition-transform border border-transparent hover:border-[#84246E]/10"
        >
          <Clock size={16} className="text-[#84246E]" />
          <span>Recent booked</span>
        </button>
      </div>

      {/* Search & Date Filter */}
      <div className="flex gap-[10px] relative z-20">
        <div className="relative flex-1">
          <Search
            className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            className="w-full bg-white rounded-[16px] py-[10px] pl-[36px] pr-[12px] text-[14px] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#84246E]/20"
          />
        </div>
        <div className="relative">
          <button
            onClick={() => {
              setTempFilterDate(filterDate);
              setShowCalendarPopover(!showCalendarPopover);
            }}
            className={`p-[10px] rounded-[16px] shadow-sm h-full transition-colors flex items-center justify-center ${filterDate || showCalendarPopover ? "bg-[#84246E] text-white" : "bg-white text-[#84246E] hover:bg-[#f2e9f0]"}`}
          >
            <Calendar size={20} />
          </button>

          {showCalendarPopover && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-[260px] bg-white rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 p-4 animate-in fade-in slide-in-from-top-2 duration-200">
              <h4 className="text-[12px] font-bold text-[#84246E] uppercase tracking-wider mb-3">
                Filter Date
              </h4>

              <div className="relative mb-4">
                <input
                  type="date"
                  value={tempFilterDate}
                  onChange={(e) => setTempFilterDate(e.target.value)}
                  className="w-full bg-[#fcfafc] border border-gray-200 rounded-[12px] py-2.5 px-3 text-[14px] font-medium text-gray-800 focus:outline-none focus:border-[#84246E]/30"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setFilterDate("");
                    setTempFilterDate("");
                    setShowCalendarPopover(false);
                    setPage(1);
                  }}
                  className="flex-1 bg-gray-50 text-gray-600 font-bold py-2.5 rounded-[12px] text-[13px] hover:bg-gray-100 transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => {
                    setFilterDate(tempFilterDate);
                    setShowCalendarPopover(false);
                    setPage(1);
                  }}
                  className="flex-1 bg-[#84246E] text-white font-bold py-2.5 rounded-[12px] text-[13px] hover:bg-[#6b1d59] transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          )}

          {filterDate && !showCalendarPopover && (
            <div className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white"></div>
          )}
        </div>
      </div>

      {/* History List Section */}
      <div className="space-y-[12px]">
        <h3 className="text-[18px] font-bold text-slate-800">
          Current tracking & history
        </h3>

        {/* Filter Toggles */}
        <div className="flex bg-[#f2e9f0]/60 p-1 rounded-[12px] mb-[12px]">
          {["all", "added", "spent"].map((type) => (
            <button
              key={type}
              onClick={() => {
                setTxFilter(type);
                setPage(1);
              }}
              className={`flex-1 py-[6px] text-[13px] font-bold rounded-[10px] capitalize transition-all ${txFilter === type ? "bg-white text-[#84246E] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Transactions List */}
        <div className="space-y-[10px]">
          {paginated.length > 0 ? (
            paginated.map((tx) => (
              <div
                key={tx.id}
                className="bg-white p-[14px] rounded-[20px] shadow-sm flex items-center justify-between border border-transparent hover:border-[#84246E]/10 transition-colors"
              >
                <div className="flex items-center space-x-[12px]">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === "added" ? "bg-emerald-100/50 text-emerald-500" : "bg-red-100/50 text-red-500"}`}
                  >
                    {tx.type === "added" ? (
                      <ArrowDownLeft size={20} />
                    ) : (
                      <ArrowUpRight size={20} />
                    )}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-slate-800 leading-tight">
                      {tx.title}
                    </h4>
                    <p className="text-[12px] text-gray-400 mt-[2px]">
                      {tx.date}
                    </p>
                  </div>
                </div>
                <p
                  className={`font-bold text-[16px] ${tx.type === "added" ? "text-emerald-500" : "text-slate-800"}`}
                >
                  {tx.type === "added" ? "+" : "-"} ₹{tx.amount}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 text-[14px] py-[20px]">
              No transactions found.
            </p>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center pt-[10px]">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-[6px] bg-white rounded-full shadow-sm text-[#84246E] disabled:opacity-30 disabled:shadow-none"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-[13px] font-bold text-gray-500">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-[6px] bg-white rounded-full shadow-sm text-[#84246E] disabled:opacity-30 disabled:shadow-none"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Topup Modal */}
      {showTopupModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm sm:max-w-[390px] mx-auto animate-in fade-in duration-200"
          onClick={() => setShowTopupModal(false)}
        >
          <div
            className="bg-white w-[85%] rounded-[32px] p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowTopupModal(false)}
              className="absolute top-4 right-4 p-2 bg-gray-50 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold text-[#84246E] mb-2">Add Money</h3>
            <p className="text-[13px] text-gray-500 mb-6 font-medium">
              Top up your Avaan Wallet to book faster securely.
            </p>

            <div className="relative mb-6">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-400">
                ₹
              </span>
              <input
                type="number"
                placeholder="0.00"
                className="w-full bg-gray-50 border border-gray-100 rounded-[20px] py-4 pl-10 pr-4 text-2xl font-black text-gray-800 focus:outline-none focus:border-[#84246E]/30 focus:bg-white transition-all"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 mb-6">
              {[500, 1000, 2000].map((amt) => (
                <button
                  key={amt}
                  className="py-2.5 rounded-[12px] bg-[#f2e9f0]/60 text-[#84246E] font-bold text-[13px] hover:bg-[#84246E] hover:text-white transition-colors border border-transparent shadow-sm"
                >
                  +₹{amt}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setShowTopupModal(false);
                // In real app, trigger payment gateway here
              }}
              className="w-full bg-[#84246E] text-white font-bold py-4 rounded-[20px] shadow-lg shadow-[#84246E]/20 active:scale-95 transition-transform flex items-center justify-center space-x-2"
            >
              <span>Proceed to Pay</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
