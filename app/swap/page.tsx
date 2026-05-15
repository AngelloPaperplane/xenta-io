"use client";

import { useState, useRef } from "react";
import { ChevronDown, Check, RefreshCw } from "lucide-react";
import Header from "../components/Header";

// ADDED: Currency data remains consistent for the balances sidebar
const CURRENCIES = [
  { id: "COP", name: "COP", amount: "100.000,00", icon: "/icons/cop.svg" },
  { id: "USD", name: "USD", amount: "0", icon: "/icons/usd.svg" },
  { id: "USDT", name: "USDT", amount: "0", icon: "/icons/usdt.svg" },
  { id: "USDC", name: "USDC", amount: "0", icon: "/icons/usdc.svg" },
];

export default function SwapPage() {
  const [selectedCurrency, setSelectedCurrency] = useState("COP");

  return (
    <>
      <Header />
      <div className="space-y-8">
        {/* ADDED: Title changed to "Realiza tu swap" as seen in image_35111c.png */}
        <h1 className="font-zalando text-[32px] font-bold text-xenta-darker">
          Realiza tu swap
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
          {/* --- LEFT COLUMN: WALLETS/BALANCES --- */}
          <div className="bg-white rounded-[25px] p-6 shadow-sm border border-xenta-gray/10">
            <h2 className="font-zalando text-xl font-bold text-xenta-darker mb-6">
              Mis saldos
            </h2>

            <div className="space-y-4">
              {CURRENCIES.map((currency) => {
                const isActive = selectedCurrency === currency.id;

                return (
                  <div
                    key={currency.id}
                    onClick={() => setSelectedCurrency(currency.id)}
                    className="relative p-5 rounded-2xl cursor-pointer overflow-hidden group min-h-[140px] flex flex-col justify-between"
                  >
                    {/* LAYER 1: Inactive Background (White with Gradient Border)
                        ADDED: 'rounded-2xl' to match the parent container.
                    */}
                    <div
                      className={`absolute inset-0 rounded-2xl transition-opacity duration-700 ease-in-out border-orange-xenta-white bg-white ${
                        isActive ? "opacity-0" : "opacity-100"
                      }`}
                    />

                    {/* LAYER 2: Active Background (Dark Gradient)
                        ADDED: 'rounded-2xl' to ensure the dark fill stays inside the curves.
                    */}
                    <div
                      className={`absolute inset-0 rounded-2xl transition-opacity duration-700 ease-in-out bg-dark-xenta ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {/* CONTENT: Using flexbox for better internal alignment */}
                    <div className="relative z-10 flex flex-col h-full justify-between">
                      {/* HEADER: Currency Name and Radio Button
                          CHANGED: Radio is now part of a flex row instead of 'top-0 right-0'
                          to respect the parent's padding.
                      */}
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
                            isActive
                              ? "border-orange-xenta"
                              : "border-xenta-gray"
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

                      {/* BODY: Amount and Availability
                          Centered vertically in the remaining space.
                      */}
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
              })}
            </div>
          </div>

          {/* --- RIGHT COLUMN: SWAP FORM (Based on image_35111c.png) --- */}
          <div className="bg-white rounded-[25px] p-10 shadow-sm border border-xenta-gray/10 space-y-8">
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

            {/* SECTION 2: Swap Amount Input with Gradient Border */}
            <div className="space-y-4">
              <label className="font-zalando font-bold text-xenta-darker text-lg block">
                Cuanto vas a cambiar
              </label>
              {/* ADDED: Using 'border-orange-xenta-white' utility for the pill-shaped input border */}
              <div className="border-orange-xenta-white bg-white rounded-xl flex items-center justify-between px-8 py-2 shadow-sm">
                <input
                  type="text"
                  placeholder="0 - 00.000.000,00"
                  className="bg-transparent placeholder:placeholder-xenta-gray/40 outline-none text-xenta-gray w-full text-z-2xl placeholder-xenta-gray/40 font-medium"
                />
                <div className="flex items-center gap-3 shrink-0">
                  <div className="bg-orange-xenta rounded-full p-1 shadow-md">
                    <Check className="w-4 h-4 text-white stroke-4" />
                  </div>
                  <span className="font-bold text-xenta-darker font-zalando text-xl tracking-wide">
                    USD
                  </span>
                </div>
              </div>
            </div>

            {/* SECTION 3: Summary Box with Orange Gradient */}
            {/* ADDED: This box provides the estimated price and commission rates */}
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
            <div className="space-y-3">
              <div className="bg-[#f2f4f8] rounded-xl w-full px-6 py-5 outline-none font-manrope">
                <p className="text-xenta-gray-dark text-sm">Descripción</p>
              </div>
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
