"use client";

import Header from "./components/Header";
import Image from "next/image";
import DonutChart from "./components/DonuChart";
// ADDED: Imported Lucide icons needed exclusively for the mobile view
import {
  ChevronLeft,
  ChevronRight,
  EyeOff,
  ChevronRight as ChevronRightIcon,
  CheckCircle2,
} from "lucide-react";
import { useChartDimensions } from "@/hooks/useChartDimensions";

const quickActions = [
  { name: "Compra de cripto", icon: "/icons/buy-crypto.svg" },
  { name: "Cambio de divisas", icon: "/icons/exchange.svg" },
  { name: "Estadísticas", icon: "/icons/stats.svg" },
  {
    name: "Transferencia internacional",
    icon: "/icons/international-transfer.svg",
  },
];

const myAccountrows = [
  { id: "usd", label: "USD", amount: "$000,00", icon: "/icons/usd.svg" },
  { id: "cripto", label: "CRIPTO", amount: "00", icon: "/icons/swap.svg" },
  { id: "cop", label: "COP", amount: "000.000,00", icon: "/icons/refresh.svg" },
];

export default function HomePage() {
  const { size, stroke } = useChartDimensions();
  return (
    <>
      <Header />
      {/* ADDED: max-md overrides to add padding and avoid overlap with bottom nav */}
      <div className="space-y-10 max-lg:px-4 max-lg:py-0 max-lg:pb-28">
        {/* Fichas de navegación de subsecciones */}
        {/* ADDED: max-lg:w-full and max-lg:gap-4 to make tabs responsive */}
        <div className="flex items-center gap-6 max-lg:w-full max-lg:gap-4">
          <button className="cursor-pointer px-15 py-2.5 bg-orange-xenta text-white rounded-lg font-bold text-z-sm max-lg:flex-1 max-lg:px-4 max-lg:py-3 max-lg:rounded-xl">
            Fondos
          </button>
          <button className="cursor-pointer px-15 py-2.5 bg-xenta-dark text-white rounded-lg font-bold text-z-sm hover:bg-xenta-darker transition max-lg:flex-1 max-lg:px-4 max-lg:py-3 max-lg:rounded-xl">
            Comercio
          </button>
        </div>

        {/* Sección: Transacciones más usadas */}
        <section>
          {/* ADDED: Wrapper div to align title and mobile arrows */}
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-z-xl font-bold max-lg:text-lg">
              Transacciones más usadas
            </h3>
            {/* ADDED: Mobile only carousel arrows */}
            <div className="hidden max-lg:flex items-center gap-2 text-xenta-darker">
              <ChevronLeft className="w-5 h-5 opacity-50" />
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>

          {/* ADDED: Horizontal scroll behavior specifically for mobile screens */}
          <div className="grid grid-cols-4 gap-6 max-lg:flex max-lg:overflow-x-auto max-lg:snap-x max-lg:no-scrollbar max-lg:pb-4 max-lg:-mx-4 max-lg:px-4">
            {quickActions.map((action) => (
              <div
                key={action.name}
                /* ADDED: max-md Flex column layout and min-width for the horizontal scrolling cards */
                className="bg-white p-5 rounded-xl border border-xenta-gray/20 flex items-center justify-center gap-2 text-center cursor-pointer hover:border-xenta-accent transition group max-lg:flex-col max-lg:min-w-[150px] max-lg:snap-center max-lg:rounded-2xl max-lg:p-4"
              >
                <div className="p-3 bg-xenta-accent/10 rounded-full text-xenta-accent group-hover:scale-110 transition-transform max-lg:rounded-2xl">
                  <Image
                    src={action.icon}
                    alt={action.name}
                    width={28}
                    height={28}
                    priority
                    className="h-7 w-7"
                  />
                </div>
                <p className="font-medium text-xenta-dark text-z-sm leading-snug max-lg:font-bold max-lg:text-sm">
                  {action.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sección: Mis cuentas */}
        <section>
          {/* ADDED: Wrapped heading in flex container to add the "Ocultar saldo" mobile button next to it */}
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-z-xl font-bold max-lg:text-lg max-lg:mb-0">
              Mis cuentas
            </h3>
            <button className="hidden max-lg:flex items-center gap-2 text-xs text-xenta-gray-dark font-bold">
              <EyeOff className="w-4 h-4" /> Ocultar saldo
            </button>
          </div>
          {/* ADDED: "Agregar fondos" button - visible only on mobile */}
          <button className="hidden max-lg:flex w-full bg-orange-xenta text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-900/20 text-base items-center justify-center gap-2 mb-6">
            <Image
              src="/icons/pig.svg"
              width={20}
              height={20}
              alt="add"
              className="w-6 h-6"
            />
            Agregar fondos
          </button>

          {/* ADDED: Converted desktop section container into a transparent column for mobile */}
          <div className="bg-dark-xenta text-white py-8 px-6 rounded-3xl flex items-start justify-between gap-8 max-md:p-8 max-md:flex-col max-md:gap-4 flex-wrap w-full">
            {/* ADDED: First block (total amount) gets dark background and centering for mobile */}
            <div className="max-md:w-full max-md:p-4 max-md:text-center lg:flex-[2_0_auto]">
              <p className="text-sm text-white">Importe total estimado</p>
              <h4 className="text-z-2xl font-bold items-top flex gap-2 leading-none  max-lg:flex-col max-lg:items-center max-lg:mt-2">
                000,000{" "}
                <span className="text-z-lg font-extrabold text-white">
                  {/* ADDED: "Peso colombiano" text exclusively for mobile view */}
                  <span className="hidden max-lg:inline">Peso colombiano </span>
                  COP
                </span>
              </h4>
              <p className="text-xl text-orange-xenta mt-1 font-semibold max-lg:text-lg max-lg:font-bold max-lg:mt-3">
                ≈ $00{" "}
                <span className="hidden max-lg:inline text-sm">Dolar USD</span>
              </p>
              <p className="text-sm text-white mt-4 max-lg:text-xs max-lg:text-white/80 max-lg:mt-6">
                PnL de hoy{" "}
                <span className="text-white font-bold text-sm">
                  3,687.48 COP
                </span>
              </p>
            </div>

            {/* ADDED: Second block (Donut + rows) gets dark background and column layout for mobile */}
            {/*<div className="flex items-start gap-4 max-lg:flex-col max-lg:w-full max-lg:bg-dark-xenta max-lg:p-8 max-lg:rounded-[40px] max-lg:items-center max-lg:gap-8">*/}
            <div className="flex max-lg:w-1/2 max-md:items-center items-start justify-end gap-2 max-md:w-full max-md:flex-col max-md:gap-6 lg:flex-[1_0_auto] ">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 max-lg:h-10 max-lg:w-10 bg-orange-xenta text-white rounded-xl max-lg:rounded-lg flex items-center justify-center">
                  <Image
                    src="/icons/stats-light.svg"
                    alt="stats"
                    width={26}
                    height={26}
                    priority
                    className="h-6 w-6"
                  />
                </div>
                <div>
                  <p className="text-sm text-white max-lg:text-white/80">
                    Resumen
                  </p>
                  <p className="font-bold text-sm leading-none">Último mes</p>
                </div>
              </div>

              {/* ADDED: Scaling up donut chart and adding inner text exclusively for mobile */}
              <div className="flex items-center justify-center relative max-lg:scale-110 max-lg:my-4 max-md:text-center ma">
                <DonutChart size={size} strokeWidth={stroke} />
              </div>
            </div>

            {/*<div className="relative space-y-4 max-lg:w-full flex gap-8">*/}
            <div className="relative lg:flex-[2_0_auto] max-lg:w-full max-md:mb-4">
              {myAccountrows.map((row) => (
                <div key={row.id} className="border-glass rounded-xl ">
                  <div className="flex justify-between items-center gap-4 bg-[#0e0b29]/60 backdrop-blur-md rounded-xl px-4 py-1  max-lg:py-3  border-b ">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-6 flex justify-center">
                        <Image
                          src={row.icon}
                          alt={row.label}
                          width={20}
                          height={20}
                          className="opacity-80"
                        />
                      </div>
                      <p className="font-zalando font-bold text-z-sm text-white tracking-widest">
                        {row.label}
                      </p>
                    </div>

                    {/* ADDED: Hidden amounts in mobile view */}
                    <p className="font-medium text-z-sm text-white flex-1 text-center max-lg:hidden">
                      {row.amount}
                    </p>

                    <div className="flex gap-6 items-center justify-end flex-1">
                      {/* ADDED: Hidden 20% badge in mobile view */}
                      <div className="bg-orange-xenta rounded-xl px-4 py-1 text-white text-z-sm shadow-lg shadow-orange-900/20 max-lg:hidden">
                        20%
                      </div>
                      <button className="text-white hover:text-xenta-accent transition-colors">
                        <Image
                          src="/icons/arrow-right.svg"
                          alt="arrow-right"
                          width={8}
                          height={8}
                          className="w-2 h-2 block max-lg:hidden"
                        />
                        {/* ADDED: Lucide chevron for mobile */}
                        <ChevronRightIcon className="hidden max-lg:block w-5 h-5 opacity-50" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className=" gap-8 max-lg:gap-4 max-lg:flex-col max-lg:pt-4 flex-[3_0_auto] max-lg:w-full flex items-center justify-between">
              {/* ADDED: Centered text and updated styling for mobile action buttons */}
              <button className="cursor-pointer w-full text-z-sm bg-white text-xenta-darker px-5 py-3 rounded-xl flex items-center justify-center gap-3 font-bold hover:bg-xenta-light transition leading-none max-lg:py-4 max-lg:rounded-2xl max-lg:justify-center">
                <Image
                  src="/icons/download.svg"
                  alt="download"
                  width={16}
                  height={16}
                  className="w-4 h-4 block"
                />
                Informe completo
              </button>
              <button className="cursor-pointer w-full text-z-sm bg-xenta-accent/10 text-xenta-accent px-5 py-3 rounded-xl flex items-center justify-center gap-3 font-semibold border border-xenta-accent hover:bg-xenta-accent/20 transition max-lg:bg-transparent max-lg:text-white max-lg:border-white/20 max-lg:py-4 max-lg:rounded-2xl max-lg:justify-center">
                <Image
                  src="/icons/transaction.svg"
                  alt="transaction"
                  width={16}
                  height={16}
                  className="w-4 h-4 block hidden max-lg:block"
                />
                <Image
                  src="/icons/transaction.svg"
                  alt="transaction"
                  width={16}
                  height={16}
                  className="w-4 h-4 block max-lg:hidden"
                />
                Transacciones
              </button>
            </div>
          </div>
        </section>

        {/* Sección: Últimos movimientos */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold max-lg:text-lg max-lg:w-0 max-lg:leading-tight">
              Últimos movimientos
            </h3>
            {/* ADDED: Adjusted filter button for mobile (dark background, lighter text) */}
            <div className="flex items-center gap-2 text-sm text-xenta-gray-dark border border-xenta-gray/20 px-4 py-2 rounded-lg bg-dark-xenta max-lg:border-transparent max-lg:text-white max-lg:text-xs max-lg:rounded-xl max-lg:py-2.5">
              <p className="text-white">MM / AAAA</p>
              <Image
                src="/icons/arrow-down.svg"
                alt="arrow-down"
                width={16}
                height={16}
                className="w-4 h-4 block"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-xenta-gray/20 overflow-hidden max-lg:bg-transparent max-lg:border-none">
            {/* ADDED: Mobile-only table header */}
            <div className="hidden max-lg:block bg-dark-xenta text-white text-center py-4 rounded-t-[32px] font-bold text-sm">
              Movimientos
            </div>

            <table className="w-full text-left max-lg:flex max-lg:flex-col">
              {/* ADDED: Hidden original table header on mobile */}
              <thead className="border-b bg-dark-xenta border-xenta-gray/10 text-xenta-gray-dark text-sm max-lg:hidden">
                <tr>
                  <th className="p-5 font-bold text-z-sm text-white">
                    Tipo de transacción
                  </th>
                  <th className="p-5 font-bold text-z-sm text-white">Moneda</th>
                  <th className="p-5 font-bold text-z-sm text-white">Fecha</th>
                  <th className="p-5 font-bold text-z-sm text-white">Monto</th>
                  <th className="p-5 font-bold text-z-sm text-white">
                    Estatus
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm max-lg:bg-white max-lg:rounded-b-[32px] max-lg:flex max-lg:flex-col">
                {[...Array(4)].map((_, i) => (
                  <tr
                    key={i}
                    // ADDED: Transformed table row into flex layout for mobile
                    className="border-b border-xenta-gray/10 last:border-b-0 hover:bg-xenta-light/50 transition max-lg:flex max-lg:items-center max-lg:justify-between max-lg:px-6 max-lg:py-4"
                  >
                    <td className="font-manrope font-bold text-z-sm p-5 flex items-center gap-0 max-lg:p-0 max-lg:gap-3">
                      <div className="p-2 bg-xenta-gray/10 rounded-lg text-xenta-gray-dark max-lg:bg-transparent max-lg:p-0">
                        <Image
                          src="/icons/transaction-dark.svg"
                          alt="arrow-right"
                          width={16}
                          height={16}
                          className="w-4 h-4 block"
                        />
                      </div>
                      <span className="max-lg:hidden">Transferencia</span>
                    </td>
                    <td className="p-5 font-manrope font-medium text-z-sm max-lg:hidden">
                      COP
                    </td>
                    <td className="p-5 font-manrope font-medium text-z-sm max-lg:p-0 max-lg:flex-1 max-lg:ml-2">
                      DD/MM/AAAA
                    </td>
                    <td className="p-5 font-medium font-manrope text-z-sm max-lg:p-0 max-lg:text-xenta-gray-dark max-lg:text-right">
                      000.000.00{" "}
                      <span className="hidden max-lg:inline">COP</span>
                    </td>
                    <td className="p-5 font-manrope font-bold text-z-sm max-lg:p-0 max-lg:text-right">
                      <span className="max-lg:hidden">Completo</span>
                      {/* ADDED: Lucide check icon for mobile status */}
                      <CheckCircle2 className="hidden max-lg:inline-block w-5 h-5 text-orange-xenta ml-2" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
