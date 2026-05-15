"use client"; // REQUIRED: This is a client component for state management

import { useState } from "react";
import { ChevronDown, Check, RefreshCw } from "lucide-react";
import Header from "../components/Header";

// REMOVED: react-slick imports to prevent layout squeezing and hydration mismatch bugs

const CURRENCIES = [
  { id: "COP", name: "COP", amount: "100.000,00", icon: "/icons/cop.svg" },
  { id: "USD", name: "USD", amount: "0", icon: "/icons/usd.svg" },
  { id: "USDT", name: "USDT", amount: "0", icon: "/icons/usdt.svg" },
  { id: "USDC", name: "USDC", amount: "0", icon: "/icons/usdc.svg" },
];

export default function SwapPage() {
  const [selectedCurrency, setSelectedCurrency] = useState("COP");

  const renderCard = (currency: any) => {
    const isActive = selectedCurrency === currency.id;
    return (
      // CHANGED: Simplified padding/wrapper strategy to let parent flex gaps handle responsiveness seamlessly
      <div
        onClick={() => setSelectedCurrency(currency.id)}
        className="relative p-5 rounded-2xl cursor-pointer overflow-hidden group min-h-[140px] flex flex-col justify-between transition-transform active:scale-95 w-full"
      >
        {/* LAYER 1: Inactive Background */}
        <div
          className={`absolute inset-0 rounded-2xl transition-opacity duration-700 ease-in-out border-orange-xenta-white bg-white ${
            isActive ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* LAYER 2: Active Background */}
        <div
          className={`absolute inset-0 rounded-2xl transition-opacity duration-700 ease-in-out bg-dark-xenta ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex justify-between items-start">
            <p
              className={`font-zalando font-bold text-lg transition-colors duration-700 ${
                isActive ? "text-white" : "text-orange-xenta"
              }`}
            >
              {currency.name}
            </p>

            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-700 ${
                isActive ? "border-orange-xenta" : "border-xenta-gray"
              }`}
            >
              <div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-700 ${
                  isActive
                    ? "bg-orange-xenta opacity-100 scale-100"
                    : "bg-transparent opacity-0 scale-50"
                }`}
              />
            </div>
          </div>

          <div className="text-center flex flex-col items-center">
            <p
              className={`font-zalando font-bold text-2xl transition-colors duration-700 ${
                isActive ? "text-white" : "text-orange-xenta"
              }`}
            >
              {currency.amount}
            </p>
            <p
              className={`font-manrope text-xs mt-1 transition-colors duration-700 ${
                isActive ? "text-white/60" : "text-xenta-gray-dark"
              }`}
            >
              Disponible
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Header />
      <div className="max-md:px-4 space-y-8 max-md:pb-24">
        {/* CHANGED: Switched to responsive CSS typography utility variable instead of static 32px */}
        <h1 className="font-zalando text-z-2xl font-bold text-xenta-darker">
          Realiza tu swap
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
          {/* --- LEFT COLUMN: WALLETS/BALANCES --- */}
          {/* CHANGED: Added 'min-w-0' to avoid parent grid cell overflow calculations */}
          <div className="bg-white rounded-[25px] p-6 shadow-sm border border-xenta-gray/10 min-w-0">
            <h2 className="font-zalando text-xl font-bold text-xenta-darker mb-6">
              Mis saldos
            </h2>

            {/* CHANGED: Replaced Slick with native Tailwind responsive horizontal scrollbar-free container */}
            <div className="lg:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {CURRENCIES.map((currency) => (
                <div
                  key={currency.id}
                  className="w-[85%] sm:w-[48%] md:w-[32%] shrink-0 snap-center"
                >
                  {renderCard(currency)}
                </div>
              ))}
            </div>

            {/* CHANGED: Safe and stable static layout implementation for Desktop viewports */}
            <div className="hidden lg:flex flex-col gap-4">
              {CURRENCIES.map((currency) => (
                <div key={currency.id}>{renderCard(currency)}</div>
              ))}
            </div>
          </div>

          {/* --- RIGHT COLUMN: SWAP FORM --- */}
          <div className="bg-white rounded-[25px] p-10 shadow-sm border border-xenta-gray/10 space-y-8 max-lg:p-4">
            {/* SECTION 1: Select Currency Dropdown */}
            <div className="space-y-4">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Selecciona la moneda
              </label>
              <div className="bg-[#f2f4f8] rounded-xl flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-100 transition-colors">
                <span className="text-xenta-gray-dark font-manrope text-sm">
                  Selecciona tu cuenta
                </span>
                <ChevronDown className="w-5 h-5 text-xenta-gray-dark" />
              </div>
            </div>

            {/* SECTION 2: Swap Amount Input */}
            <div className="space-y-4">
              <label className="font-zalando font-bold text-xenta-darker text-lg block">
                Cuanto vas a cambiar
              </label>
              <div className="border border-xenta-gray/10 bg-white rounded-xl flex items-center justify-between px-8 py-2 shadow-sm">
                <input
                  type="text"
                  placeholder="0 - 00.000.000,00"
                  className="bg-transparent outline-none text-xenta-gray w-full text-z-2xl placeholder-xenta-gray/40 font-medium"
                />
                <div className="flex items-center gap-3 shrink-0">
                  <div className="bg-orange-xenta rounded-full p-1 shadow-md">
                    <Check className="w-4 h-4 text-white stroke-[4px]" />
                  </div>
                  <span className="font-bold text-xenta-darker font-zalando text-xl tracking-wide">
                    USD
                  </span>
                </div>
              </div>
            </div>

            {/* SECTION 3: Summary Box */}
            <div className="bg-orange-xenta rounded-2xl p-7 text-white space-y-3 shadow-lg shadow-orange-900/10">
              <div className="flex justify-between items-center font-manrope text-sm">
                <span className="opacity-90">Precio estimado</span>
                <span className="font-bold">1 USD ≈ 0.000,00 COP</span>
              </div>
              <div className="flex justify-between items-center font-manrope text-sm">
                <span className="opacity-90">Tasa de comisión</span>
                <span className="font-bold">0.000,00 COP ≈ 0,00 USD</span>
              </div>
              <div className="flex justify-between items-center font-manrope text-sm">
                <span className="opacity-90">Recibe</span>
                <span className="font-bold">0,00 USD</span>
              </div>
            </div>

            {/* SECTION 4: Optional Description */}
            <div className="space-y-3 mb-0">
              <div className="bg-[#f2f4f8] rounded-xl w-full px-6 py-5 outline-none font-manrope">
                <p className="text-xenta-gray-dark text-sm">Descripción</p>
              </div>
              <textarea
                rows={5}
                className="bg-[#f2f4f8] rounded-2xl w-full px-6 py-5 outline-none font-manrope resize-none"
              />
            </div>

            {/* SECTION 5: Swap Action Button */}
            <div className="flex justify-center pt-2">
              <button className="bg-orange-xenta text-white font-bold px-24 cursor-pointer py-3 rounded-xl hover:opacity-90 transition-all flex items-center gap-3 shadow-xl shadow-orange-900/20 active:scale-95">
                <RefreshCw className="w-5 h-5" />
                <span className="tracking-wide">Swap</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
