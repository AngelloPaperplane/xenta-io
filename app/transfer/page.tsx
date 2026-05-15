"use client"; // REQUIRED: This is a client component for state management

import { useState, useRef } from "react";
import { ChevronDown, Download, Plus, Check } from "lucide-react";
import Header from "../components/Header";

// Defining the available currencies and their initial data
const CURRENCIES = [
  { id: "COP", name: "COP", amount: "100.000,00", icon: "/icons/cop.svg" },
  { id: "USD", name: "USD", amount: "0", icon: "/icons/usd.svg" },
  { id: "USDT", name: "USDT", amount: "0", icon: "/icons/usdt.svg" },
  { id: "USDC", name: "USDC", amount: "0", icon: "/icons/usdc.svg" },
];

export default function TransferPage() {
  // --- STATE MANAGEMENT ---
  const [selectedCurrency, setSelectedCurrency] = useState("COP");
  const [transferMode, setTransferMode] = useState<"crypto" | "fiat">("crypto");
  const [fileName, setFileName] = useState<string | null>(null);

  // Reference for the hidden file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <>
      <Header />
      <div className="max-md:px-4 space-y-8 pb-24">
        <h1 className="font-zalando text-[32px] font-bold text-xenta-darker">
          Realiza tu transferencia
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

          {/* --- RIGHT COLUMN: TRANSACTION FORM --- */}
          <div className="bg-white rounded-[25px] p-8 shadow-sm border border-xenta-gray/10 space-y-8 max-lg:p-4">
            {/* AMOUNT SECTION */}
            <div className="space-y-3">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Cuanto vas a transferir
              </label>
              <div className="bg-[#f2f4f8] rounded-xl flex items-center justify-between px-5 py-4">
                <input
                  type="text"
                  placeholder="0"
                  className="bg-transparent outline-none text-xenta-darker font-manrope w-full"
                />
                <p className="font-manrope text-sm font-bold text-xenta-accent shrink-0">
                  Recibe <span className="font-normal">COP $000,000</span>
                </p>
              </div>
            </div>

            {/* DESTINATION ACCOUNT SECTION */}
            <div className="space-y-4">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Cuenta destino
              </label>

              <div className="flex items-center gap-4 flex-wrap">
                {/* CRYPTO/FIAT TOGGLE SWITCH */}
                <div className="flex bg-xenta-darker rounded-xl p-1 flex-1">
                  <button
                    onClick={() => setTransferMode("crypto")}
                    className={`cursor-pointer flex-1 font-bold py-2.5 rounded-lg text-sm transition-all ${
                      transferMode === "crypto"
                        ? "bg-orange-xenta text-white"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Crypto
                  </button>
                  <button
                    onClick={() => setTransferMode("fiat")}
                    className={`cursor-pointer flex-1 font-bold py-2.5 rounded-lg text-sm transition-all ${
                      transferMode === "fiat"
                        ? "bg-orange-xenta text-white"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Fiat
                  </button>
                </div>

                <button className="bg-orange-xenta text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 text-sm">
                  <Plus className="w-4 h-4" />
                  Inscribir cuenta
                </button>
              </div>

              <div className="bg-[#f2f4f8] rounded-xl flex items-center justify-between px-5 py-4 cursor-pointer">
                <span className="text-xenta-gray-dark font-manrope text-sm">
                  Selecciona tu cuenta
                </span>
                <ChevronDown className="w-5 h-5 text-xenta-gray-dark" />
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="space-y-3">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Descripción{" "}
                <span className="font-manrope font-normal text-sm text-xenta-gray-dark">
                  (opcional)
                </span>
              </label>
              <textarea
                rows={3}
                className="bg-[#f2f4f8] rounded-xl w-full px-5 py-4 outline-none font-manrope resize-none"
              />
            </div>

            {/* DOCUMENT UPLOAD (Now fully functional) */}
            <div className="space-y-3">
              <label className="font-zalando font-bold text-xenta-darker text-lg">
                Adjuntar documentos{" "}
                <span className="font-manrope font-normal text-sm text-xenta-gray-dark">
                  (opcional)
                </span>
              </label>

              {/* HIDDEN INPUT */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />

              {/* CUSTOM UPLOAD UI */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="bg-[#f2f4f8] rounded-xl w-full py-6 flex flex-col items-center justify-center gap-2 cursor-pointer border border-dashed border-transparent hover:border-xenta-gray transition-all"
              >
                <div className="flex items-center gap-3 text-xenta-darker">
                  <span className="font-manrope text-sm font-medium italic">
                    {fileName ? fileName : "Sube tus documentos"}
                  </span>
                  {fileName ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Download className="w-5 h-5" />
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <button className="bg-orange-xenta text-white font-bold px-16 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-orange-900/20">
                Transferir
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
