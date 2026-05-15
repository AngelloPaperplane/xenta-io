import Image from "next/image";

export default function Header() {
  return (
    <header className="relative mb-16 max-xl:mb-12 max-lg:mb-4 w-full">
      <div className="flex items-center justify-between max-lg:flex-wrap">
        <div className="flex items-center gap-20 max-xl:gap-10 max-md:gap-0 max-lg:order-2 max-lg:w-full max-lg:px-6 max-lg:py-6 max-md:p-4 max-md:justify-start">
          <div className="flex items-center gap-4 max-md:gap-2 max-md:pr-2 max-md:w-1/2 max-md:mr-2">
            <div className="w-12 h-12 max-xl:h-10 max-xl:w-10 max-lg:h-8 max-lg:w-8 bg-orange-xenta text-white rounded-xl max-lg:rounded-lg flex items-center justify-center max-md:flex-[1_0_auto]">
              <Image
                src="/icons/user.svg"
                alt="Xenta Logo"
                width={26}
                height={26}
                priority
                className="h-6 w-6 max-xl:h-4 max-xl:w-4  max-lg:h-3 max-lg:w-3"
              />
            </div>
            <div className="relative max-md:before:-right-2 max-xl:before:-right-5 before:absolute before:content-[''] before:top-0 before:-right-10 before:h-full before:w-px before:bg-xenta-dark">
              <p className="leading-none text-z-lg text-xenta-gray-dark">
                Usuario
              </p>
              <h2 className="leading-none text-z-lg font-bold">
                Nombre de Usuario
              </h2>
            </div>
          </div>

          <div className="relative max-md:w-1/2">
            <p className="text-sm font-medium">Estado:</p>
            <div className="text-z-lg flex items-center gap-1">
              <Image
                src="/icons/verify.svg"
                alt="Xenta Logo"
                width={12}
                height={12}
                priority
                className="h-3 w-3"
              />
              <span className="text-z-lg font-bold">Verificado</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 max-xl:gap-1 max-lg:order-1 max-lg:w-full max-lg:flex max-lg:justify-between max-lg:bg-white max-lg:py-2 max-lg:px-6 max-md:px-4">
          {/* LOGO */}
          <div className="relative z-10 hidden max-lg:block">
            <div className="text-white font-zalando font-bold text-2xl tracking-widest flex items-center gap-2">
              <Image
                src={"/icons/logo-dark.svg"}
                alt="Xenta logo"
                width={140}
                height={32}
                className="w-35 h-8"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 max-xl:gap-1 ">
            <button className="max-lg:hidden bg-orange-xenta text-white px-12 py-2.5 max-xl:px-4 rounded-xl flex items-center gap-5 max-xl:gap-2 font-semibold text-sm hover:bg-xenta-accent/90 transition">
              <Image
                src="/icons/pig.svg"
                alt="pig"
                width={24}
                height={24}
                priority
                className="h-6 w-6"
              />
              Agregar fondos
            </button>

            <button className="relative p-2 text-xenta-dark hover:text-xenta-accent hidden max-lg:block">
              <Image
                src="/icons/settings-dark.svg"
                alt="wallet"
                width={24}
                height={24}
                priority
                className="h-6 w-6 max-xl:h-5 max-xl:w-5"
              />
            </button>
            <button className="relative p-2 text-xenta-dark hover:text-xenta-accent">
              <Image
                src="/icons/wallet.svg"
                alt="wallet"
                width={24}
                height={24}
                priority
                className="h-6 w-6 max-xl:h-5 max-xl:w-5"
              />
            </button>
            <button className="p-2 text-xenta-dark hover:text-xenta-accent">
              <Image
                src="/icons/user-plus.svg"
                alt="wallet"
                width={24}
                height={24}
                priority
                className="h-6 w-6 max-xl:h-5 max-xl:w-5"
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
