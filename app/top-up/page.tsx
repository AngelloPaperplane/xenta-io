"use client";

import { useState } from "react";
import { Copy, ChevronDown, Check, X, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";

const CRYPTO_OPTIONS = [
  { id: "USDT", name: "USDT (TRC20)", address: "T9yD14Nj9j7xAB4dbGeiX9h8ukb" },
  {
    id: "USDC",
    name: "USDC (ERC20)",
    address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
  },
  {
    id: "BTC",
    name: "Bitcoin",
    address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
  },
];

export default function RefreshPage() {
  const [depositType, setDepositType] = useState<"crypto" | "fiat">("crypto");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // ADDED: State to control when the sidebar opens (only after clicking Recargar)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleCopy = () => {
    if (!selectedCurrency) return;
    navigator.clipboard.writeText(selectedCurrency.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ADDED: Helper to safely reset selections
  const handleResetSelection = () => {
    setSelectedCurrency(null);
    setIsSidebarOpen(false);
  };

  return (
    <>
      <Header />

      {/* MAIN LAYOUT */}
      <div className="flex flex-col items-center w-full max-w-3xl mx-auto mt-10 px-4 transition-all duration-500 max-lg:pb-36">
        <h1 className="font-zalando text-z-2xl font-bold text-xenta-darker mb-8 max-lg:mb-6">
          Tipos de moneda a depositar
        </h1>

        <div className="bg-white rounded-[40px] px-8 py-10 max-lg:px-4 max-md:px-0 max-lg:py-6 md:px-12 w-full shadow-[0_4px_30px_rgba(0,0,0,0.04)] flex flex-col items-center border border-xenta-gray/10 relative">
          {/* TOGGLE SECTION */}
          <div className="bg-xenta-darker w-full rounded-2xl p-1.5 flex mb-12 max-md:mb-4 max-lg:mb-8">
            <button
              onClick={() => {
                setDepositType("crypto");
                handleResetSelection();
              }}
              className={`cursor-pointer flex-1 font-bold py-3 rounded-xl text-sm transition-all ${depositType === "crypto" ? "bg-orange-xenta text-white" : "text-white/60"}`}
            >
              Crypto
            </button>
            <button
              onClick={() => {
                setDepositType("fiat");
                handleResetSelection();
              }}
              className={`cursor-pointer flex-1 font-bold py-3 rounded-xl text-sm transition-all ${depositType === "fiat" ? "bg-orange-xenta text-white" : "text-white/60"}`}
            >
              Fiat
            </button>
          </div>

          {/* DYNAMIC CONTENT AREA */}
          <div className="text-center mb-8 w-full max-lg:mb-6 max-md:mb-4">
            {selectedCurrency ? (
              <div className="bg-[#f2f4f8] rounded-3xl p-6 border border-xenta-gray/5 animate-in fade-in zoom-in duration-500">
                <p className="text-xenta-darker text-z-sm font-medium leading-relaxed">
                  El dinero se acredita una vez la transacción tiene las
                  confirmaciones, varía de acuerdo al tipo de divisa y la
                  plataforma
                </p>
              </div>
            ) : (
              <h2 className="font-zalando font-bold text-z-2xl text-xenta-darker">
                Selecciona <br /> tu moneda
              </h2>
            )}
          </div>

          {/* DROPDOWN */}
          <div className="w-full relative mb-10">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full bg-xenta-darker text-white rounded-2xl px-6 py-4 flex items-center justify-between shadow-lg"
            >
              <span className="font-bold text-sm">
                {selectedCurrency ? selectedCurrency.name : "Tipo de moneda"}
              </span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl overflow-hidden z-50 shadow-2xl border border-xenta-gray/10"
                >
                  {CRYPTO_OPTIONS.map((option) => (
                    <div
                      key={option.id}
                      onClick={() => {
                        setSelectedCurrency(option);
                        setIsDropdownOpen(false);
                        setIsSidebarOpen(false); // Close sidebar if currency changes
                      }}
                      className="px-6 py-4 hover:bg-xenta-darker hover:text-white text-xenta-darker cursor-pointer flex justify-between font-bold text-sm transition-colors"
                    >
                      {option.name}
                      {selectedCurrency?.id === option.id && (
                        <Check className="w-4 h-4 text-orange-xenta" />
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ADDRESS & ACTION (Only visible when currency is selected) */}
          <AnimatePresence>
            {selectedCurrency && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full space-y-8"
              >
                {/* 1. Address Input matching image_e72584.png */}
                <div className="space-y-3">
                  <label className="font-zalando font-bold text-xenta-darker text-lg">
                    Dirección
                  </label>
                  <div className="bg-[#f2f4f8] rounded-xl px-4 py-3 flex items-center gap-3">
                    <input
                      readOnly
                      value={selectedCurrency.address}
                      className="bg-transparent outline-none text-xenta-gray-dark text-sm w-full font-manrope px-2"
                    />

                    {/* X Button */}
                    <button
                      onClick={handleResetSelection}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:scale-110 active:scale-95 transition-all shrink-0"
                    >
                      <X className="w-4 h-4 text-xenta-darker" />
                    </button>

                    {/* Copy Button */}
                    <button
                      onClick={handleCopy}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:scale-110 active:scale-95 transition-all shrink-0"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-xenta-darker" />
                      )}
                    </button>
                  </div>
                </div>

                {/* 2. Text Block matching image_e72584.png */}
                <div className="text-center space-y-4 my-8">
                  <div>
                    <p className="font-zalando font-bold text-xenta-darker text-base">
                      Tiempo estimado de acreditación
                    </p>
                    <p className="text-sm text-xenta-darker/80 mt-1">
                      3-6 minutos después de completarse las confirmaciones
                    </p>
                  </div>
                  <p className="text-sm text-xenta-darker/80 max-w-[400px] mx-auto leading-relaxed">
                    Esta dirección de billetera utiliza la cadena de bloques de{" "}
                    <span className="font-bold">{selectedCurrency.id}</span>,
                    por favor solo utilizar tokens compatibles.
                  </p>
                </div>

                {/* 3. Recargar Button - Triggers the Sidebar */}
                <div className="flex justify-center -mb-16 relative z-20">
                  <button
                    onClick={() => setIsSidebarOpen(true)} // Opens the sidebar!
                    className="bg-orange-xenta text-white font-bold px-12 py-3.5 rounded-xl flex items-center gap-2 shadow-xl shadow-orange-900/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Recargar
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* --- FLOATING FIXED SIDEBAR (Only opens after clicking Recargar) --- */}
      <AnimatePresence>
        {isSidebarOpen && selectedCurrency && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-100"
            />

            {/* SIDEBAR CONTAINER */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed max-lg:rounded-none rounded-l-4xl top-0 right-0 h-screen w-full max-w-100 bg-orange-xenta z-105 shadow-[-20px_0_50px_rgba(0,0,0,0.2)] p-10 flex flex-col items-center overflow-y-auto no-scrollbar"
            >
              <h3 className="font-zalando font-bold text-3xl text-white text-center mt-10 mb-2">
                Escanear <br /> el código QR
              </h3>
              <p className="text-sm text-white/80 mb-8">
                Escanea el código de seguridad
              </p>

              <div className="bg-white p-6 rounded-[40px] mb-12 w-full aspect-square flex items-center justify-center shadow-2xl">
                <div className="w-full h-full border-4 border-dashed border-gray-100 rounded-2xl flex items-center justify-center text-gray-300 font-bold">
                  QR CODE HERE
                </div>
              </div>

              <div className="w-full space-y-6 text-white">
                <div className="flex items-center gap-2 mb-4">
                  <h4 className="font-zalando font-bold text-xl">
                    Recomendaciones
                  </h4>
                </div>

                <div className="space-y-4">
                  {[
                    `Deposita solo ${selectedCurrency.id} con este address.`,
                    "Asegura que en el selector elijas la misma moneda a retirar de la otra plataforma",
                  ].map((text, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <span className="bg-xenta-darker text-white w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 shadow-lg">
                        {i + 1}
                      </span>
                      <p className="text-sm leading-tight opacity-95">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
