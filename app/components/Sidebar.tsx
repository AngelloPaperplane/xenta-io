"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Shuffle,
  RefreshCw,
  ArrowRightLeft,
  Wallet,
  Settings,
} from "lucide-react";
// Image is imported but not used in this specific snippet, keeping it as requested
import Image from "next/image";

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: Home },
  { name: "Transferir", href: "/transfer", icon: Shuffle },
  { name: "Recargar", href: "/top-up", icon: RefreshCw },
  { name: "Swap", href: "/swap", icon: ArrowRightLeft },
  { name: "Retirar", href: "/withdraw", icon: Wallet },
];

export default function Navigation() {
  const pathname = usePathname();
  // Para propósitos de demostración, asumimos que '/' está activo
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <>
      {/*
        --- DESKTOP SIDEBAR ---
        max-lg:hidden asegura que esto desaparezca por completo en móviles.
        Las clases base (flex, sticky, w-65, etc.) quedan intactas para PC.
      */}
      <aside className="flex flex-col sticky top-0 left-0 h-screen w-60 max-xl:w-50 bg-xenta-darker rounded-r-[40px] shadow-2xl z-50 overflow-hidden max-lg:hidden">
        {/* Decoración de fondo sutil */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-[20%] right-[-20%] w-75 h-75 bg-white/5 rounded-full blur-3xl" />
        </div>

        {/* LOGO */}
        <div className="pt-10 pb-8 pl-8 max-xl:pl-6 relative z-10">
          <div className="text-white font-zalando font-bold text-2xl tracking-widest flex items-center gap-2">
            <Image
              src={"/icons/logo.svg"}
              alt="Xenta logo"
              width={140}
              height={32}
              className="w-35 h-8"
            />
          </div>
        </div>

        {/* DESKTOP NAV LINKS */}
        <nav className="flex-1 flex flex-col gap-2 mt-4 relative z-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeItem === item.name;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setActiveItem(item.name)}
                className={`flex items-center gap-4 py-4 pl-8 max-xl:pl-6 pr-6 transition-all duration-300 ${
                  isActive
                    ? "bg-orange-xenta text-white rounded-r-2xl font-bold mr-4 shadow-lg shadow-orange-900/20"
                    : "text-white/70 hover:text-white font-medium hover:bg-white/5 rounded-r-2xl mr-4"
                }`}
              >
                <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-lg">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* DESKTOP SETTINGS FOOTER */}
        <div className="p-8 relative z-10">
          <button className="flex items-center gap-4 text-white/70 hover:text-white transition-colors font-medium">
            <div className="bg-black/30 p-2 rounded-full border border-white/10">
              <Settings className="w-5 h-5" />
            </div>
            <span className="text-lg">Ajustes</span>
          </button>
        </div>
      </aside>

      {/*
        --- MOBILE BOTTOM NAVIGATION ---
        hidden max-lg:block asegura que esto SOLO aparezca en pantallas < 768px.
      */}
      <nav className="hidden max-lg:block fixed bottom-0 left-0 w-full bg-xenta-darker rounded-t-[30px] shadow-[0_-10px_40px_rgba(0,0,0,0.15)] z-[100] px-4 py-3 pb-safe">
        <ul className="flex justify-between items-center w-full">
          {NAV_ITEMS.map((item) => {
            const isActive = activeItem === item.name;
            const Icon = item.icon;

            return (
              <li key={item.name} className="flex-1">
                <Link
                  href={item.href}
                  onClick={() => setActiveItem(item.name)}
                  className="flex flex-col items-center justify-center gap-1.5 w-full h-full py-1"
                >
                  {/* ICONO */}
                  <Icon
                    className={`w-6 h-6 transition-all duration-300 ${
                      isActive ? "text-[#FFAC00] fill-[#FFAC00]" : "text-white"
                    }`}
                    strokeWidth={isActive ? 2 : 1.5}
                  />

                  {/* TEXTO */}
                  <span
                    className={`text-[10px] tracking-wide transition-all duration-300 ${
                      isActive
                        ? "text-white font-bold"
                        : "text-white/80 font-medium"
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
