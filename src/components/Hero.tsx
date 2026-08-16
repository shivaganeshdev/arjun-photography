"use client";

import { Camera, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
        {/* Left Text */}
        <div className="md:col-span-4 flex flex-col justify-between z-10">
          <div>
            <h1 className="font-[family-name:var(--font-playfair)] text-6xl md:text-8xl text-white leading-[1.1]">
              Arjun <br />
              <span className="italic text-white/90">Verma</span>
            </h1>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-white/40" />
              <p className="text-xs tracking-[0.2em] text-white/60 uppercase">
                Product Photographer
              </p>
            </div>
          </div>

          <div className="mt-12 md:mt-0 relative">
            <img
              src="https://images.unsplash.com/photo-1516961642265-531546e84af2?auto=format&fit=crop&q=80&w=300"
              alt="Camera Lens"
              className="w-24 h-24 object-cover rounded border border-white/20"
            />
            <div className="mt-4">
              <p className="text-[#ff5722] font-[family-name:var(--font-playfair)] italic text-lg">
                Elevating brands
              </p>
              <p className="text-white font-[family-name:var(--font-playfair)] text-xl uppercase tracking-wide">
                Through precision <br /> imaging
              </p>
            </div>
          </div>
        </div>

        {/* Center Arch Image */}
        <div className="md:col-span-4 relative flex flex-col items-center">
          <div className="relative w-full max-w-md aspect-[3/4]">
            {/* Spinning Badge */}
            <div className="absolute -top-6 -right-6 z-20 bg-[#eec643] rounded-full p-8 flex items-center justify-center animate-spin-slow shadow-lg w-32 h-32">
              <div className="text-[10px] font-bold uppercase tracking-widest text-center text-black leading-tight">
                View <br /> Projects
              </div>
            </div>

            <div className="w-full h-full arch-mask overflow-hidden relative border-4 border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800"
                alt="Luxury Perfume Shot"
                className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition duration-700 ease-in-out"
              />
            </div>

            <div className="absolute -bottom-6 bg-white rounded-full p-3 shadow-xl z-20">
              <Camera className="text-black text-2xl" size={24} />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-4 flex flex-col relative z-10 pl-0 md:pl-8 h-full justify-between">
          <div className="mb-12">
            <p className="font-[family-name:var(--font-playfair)] text-3xl text-[#ff5722] italic mb-4">
              &ldquo;Lighting is the <br /> paint I use&rdquo;
            </p>
            <div className="flex gap-4 items-end">
              <p className="text-white/60 text-sm max-w-[200px] leading-relaxed">
                I don&apos;t just take pictures; I craft desire. Sculpting light around products to reveal their
                true luxury and texture.
              </p>
              <img
                src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=300"
                alt="Color Check"
                className="w-20 h-24 object-cover border border-white/20"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Booking CTA */}
            <div className="bg-[#ff5722] p-8 relative overflow-hidden group cursor-pointer transition-all hover:bg-[#f44336]">
              <div className="absolute top-0 right-0 p-2 opacity-20">
                <div className="border border-black rounded-full p-4 w-24 h-24" />
              </div>
              <p className="text-white text-xs uppercase tracking-widest mb-2">Launch a product?</p>
              <h3 className="text-white font-[family-name:var(--font-playfair)] text-2xl">
                BOOK <br /> A SHOOT
              </h3>
              <div className="absolute bottom-4 right-4 bg-black/20 p-2 rounded-full group-hover:bg-black/40 transition">
                <ArrowUpRight className="text-white text-xl" size={20} />
              </div>
            </div>

            {/* Latest Work */}
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=300"
                alt="Cosmetics Shoot"
                className="w-full h-32 object-cover opacity-80"
              />
              <div className="bg-[#1a2e28] p-4 flex flex-col justify-center border border-white/10">
                <p className="text-white/40 text-xs uppercase mb-2">Latest Campaign</p>
                <p className="text-white text-sm leading-tight">
                  Forest Essentials <br /> Summer &apos;24
                </p>
                <a href="#" className="text-[#ff5722] text-xs mt-2 hover:underline flex items-center gap-1">
                  View Gallery →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-900/40 rounded-full blur-[100px] -z-0 pointer-events-none" />
    </section>
  );
}