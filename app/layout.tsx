import type { Metadata } from "next";
import { Manrope, Zalando_Sans_Expanded } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-manrope",
});

const zalando = Zalando_Sans_Expanded({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-zalando",
});

export const metadata: Metadata = {
  title: "Xenta Dashboard",
  description: "Una aplicación financiera moderna",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${zalando.className} ${manrope.variable} bg-xenta-light text-xenta-darker`}
      >
        <div className="flex min-h-screen">
          <Sidebar />

          <main className="flex-1 p-10 overflow-y-auto pl-0 max-xl:p-8 max-xl:pl-0 max-lg:p-0">
            <div className="rounded-3xl bg-card-white p-7 max-lg:p-0 ">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
