"use client";

import { useState } from "react";
import { ChevronDown, Plus, CheckCircle2 } from "lucide-react";
import Header from "../components/Header";
import Image from "next/image";

const CURRENCIES = [
  { id: "COP", name: "COP", amount: "100.000,00" },
  { id: "USD", name: "USD", amount: "0" },
  { id: "USDT", name: "USDT", amount: "0" },
  { id: "USDC", name: "USDC", amount: "0" },
];

export default function WithdrawPage() {
  // --- STATE MANAGEMENT ---
  const [selectedCurrency, setSelectedCurrency] = useState("COP");
  const [isSubmitted, setIsSubmitted] = useState(false); // ADDED: Tracks if the process is finished

  // If the process is finished, show the success view
  if (isSubmitted) {
    return (
      <>
        <Header />
        <div className="flex items-center justify-center min-h-[70vh] max-md:px-4 max-md:min-h-auto">
          {/* SUCCESS CARD: Based on image_33bede.png */}
          <div className="bg-white md:p-20 max-w-3xl w-full  flex flex-col items-center text-center space-y-12 animate-in fade-in zoom-in duration-500">
            {/* SUCCESS ICON: Replaced with an Image or Lucide icon similar to the design */}
            <div className="relative w-24 h-24">
              {/* Note: In your project, you might want to use the specific
                  orange arrow asset here. For now, I'll use a styled container.
               */}
              <div
                className="rounded-full shadow-lg shadow-orange-500/20 bg-center bg-no-repeat bg-contain w-24 h-24"
                style={{ backgroundImage: "url(/icons/xenta-check.svg)" }}
              ></div>
            </div>

            <p className="text-black text-z-xl leading-tight ">
              Revisa tu cuenta de banco inscrita a la que enviaste el dinero y
              verifica la transacción, para poder retirar desde la misma
            </p>

            <button
              onClick={() => setIsSubmitted(false)} // Resets the flow
              className="min-w-64 cursor-pointer bg-orange-xenta text-white px-12 py-3 rounded-xl font-bold text-z-xl shadow-xl shadow-orange-900/20 hover:opacity-90 transition-all active:scale-95"
            >
              Terminar proceso
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="max-lg:px-4 max-lg:pb-24 max-lg:space-y-4 space-y-8">
        <h1 className="font-zalando text-[32px] font-bold text-xenta-darker">
          Realiza retiro
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
          {/* --- LEFT COLUMN: WALLETS/BALANCES --- */}
          <div className="bg-white rounded-[25px] p-6 shadow-sm border border-xenta-gray/10 max-lg:p-2">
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

          {/* --- RIGHT COLUMN: WITHDRAWAL FORM --- */}
          <div className="bg-white rounded-[25px] p-10 shadow-sm border border-xenta-gray/10 space-y-10">
            <div className="space-y-4">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Cantidad a retirar
              </label>
              <div className="bg-[#f2f4f8] rounded-xl flex items-center justify-between px-6 py-4">
                <input
                  type="text"
                  placeholder="0"
                  className="bg-transparent outline-none text-xenta-darker font-manrope w-full placeholder-xenta-gray-dark"
                />
                <p className="font-manrope text-sm font-bold text-xenta-accent shrink-0">
                  Recibe <span className="font-normal">COP $000,000</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Escoge tu cuenta
              </label>
              <div className="bg-[#f2f4f8] rounded-xl flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-100 transition-colors">
                <span className="text-xenta-gray-dark font-manrope text-sm italic">
                  Cuenta
                </span>
                <ChevronDown className="w-5 h-5 text-xenta-gray-dark" />
              </div>
              <div className="flex justify-center pt-2">
                <button className="min-w-60 cursor-pointer justify-center bg-orange-xenta text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 text-sm shadow-md shadow-orange-900/10 hover:opacity-90 transition-opacity">
                  <Plus className="w-4 h-4" /> Inscribir cuenta
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Descripción{" "}
                <span className="font-manrope font-normal text-sm text-xenta-gray-dark">
                  (opcional)
                </span>
              </label>
              <textarea
                rows={5}
                className="bg-[#f2f4f8] rounded-2xl w-full px-6 py-5 outline-none font-manrope resize-none"
              />
            </div>

            {/* UPDATED: Retirar button now triggers the success state */}
            <div className="flex justify-center pt-2">
              <button
                onClick={() => setIsSubmitted(true)}
                className="min-w-60 cursor-pointer bg-orange-xenta text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md shadow-orange-900/10 hover:opacity-90 transition-all active:scale-95"
              >
                Retirar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
