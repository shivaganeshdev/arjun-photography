"use client";

import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section className="bg-[#fcf6e8] py-24 px-6 md:px-16 relative overflow-hidden text-[#1c3b36]" id="about">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[#ff5722] text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Capturing Perfection
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl text-[#1c3b36] leading-[1.1] mb-8">
            I turn objects into <br /> icons with light <br /> and shadow
          </h2>
          <p className="text-gray-600 mb-8 max-w-md leading-relaxed">
            From the glint on a watch bezel to the texture of silk, I capture the details that sell.
            My studio is where technical mastery meets creative storytelling, ensuring your product
            stands out in a crowded digital marketplace.
          </p>
          <button className="bg-[#eec643] text-[#1c3b36] px-8 py-4 font-bold text-sm tracking-wider uppercase hover:bg-[#ff5722] hover:text-white transition flex items-center gap-2 rounded-sm shadow-md">
            View Portfolio <ArrowRight size={18} />
          </button>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 -left-12 -translate-y-1/2 bg-white rounded-full p-8 shadow-xl z-20 flex flex-col items-center justify-center w-32 h-32 border border-gray-100">
            <p className="text-2xl font-bold text-[#1c3b36]">500+</p>
            <p className="text-[10px] text-gray-500 uppercase text-center leading-tight">
              Products <br /> Shot
            </p>
          </div>

          <div className="w-full aspect-[4/5] arch-mask overflow-hidden relative shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&q=80&w=800"
              alt="Product photography setup"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}