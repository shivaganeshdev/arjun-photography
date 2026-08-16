"use client";

import { Play, Aperture } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1c3b36] pt-24 text-white relative overflow-hidden border-t border-white/10">
      {/* Testimonial Area */}
      <div className="px-6 md:px-16 pb-24 grid grid-cols-1 md:grid-cols-3 gap-12 items-center relative z-10">
        <div>
          <span className="text-[#ff5722] text-5xl font-[family-name:var(--font-playfair)] leading-none">&ldquo;</span>
          <h3 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl leading-snug mt-2">
            Showcasing products <br /> in their absolute <br />
            <span className="text-[#ff5722] border-b-2 border-[#ff5722]">best light</span>
          </h3>
          <div className="mt-8 bg-[#eec643] p-4 inline-block text-[#1c3b36] rounded-lg">
            <Aperture size={28} />
          </div>
        </div>

        <div className="flex justify-center relative">
          <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white/10 relative">
            <img
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=600"
              alt="Arjun Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 md:right-10 bg-[#eec643] rounded-full p-6 text-black font-bold text-xs uppercase tracking-widest flex flex-col items-center justify-center w-24 h-24 rotate-12 shadow-lg transform translate-y-4">
            <span>Play</span>
            <Play className="mt-1" size={14} />
          </div>
        </div>

        <div className="text-left md:text-right">
          <p className="font-[family-name:var(--font-playfair)] italic text-[#ff5722] text-lg mb-4">
            My Philosophy
          </p>
          <h3 className="text-2xl font-light leading-relaxed">
            I explore heritage <br /> every week, defining <br /> modern India.
          </h3>
          <a
            href="#"
            className="inline-block mt-8 border border-white/30 px-6 py-3 text-xs uppercase tracking-widest hover:bg-white hover:text-[#1c3b36] transition-colors duration-300"
          >
            Read Journal
          </a>
        </div>
      </div>

      {/* Footer Marquee */}
      <div className="py-4 border-y bg-[#0f1c18] border-white/10 text-white/60 marquee-container flex items-center">
        <div className="marquee-content font-[family-name:var(--font-playfair)] text-lg tracking-wider uppercase flex items-center gap-8">
          {["Commercial", "E-Commerce", "Stop Motion", "360 Product", "Editorial"].flatMap((item) =>
            [item, item]
          ).map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#ff5722] text-xs">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="bg-[#142925] py-16 px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
          {/* Studios */}
          <div>
            <p className="text-xs font-bold text-[#ff5722] uppercase tracking-widest mb-6">Studio</p>
            <div className="flex flex-wrap gap-4">
              <div className="border border-white/20 rounded-full px-4 py-2 text-xs uppercase hover:bg-white/10 cursor-pointer transition">
                Mumbai
              </div>
              <div className="border border-white/20 rounded-full px-4 py-2 text-xs uppercase hover:bg-white/10 cursor-pointer transition">
                Bangalore
              </div>
              <div className="bg-white text-[#1c3b36] rounded-full px-4 py-2 text-xs uppercase font-bold">
                New Delhi
              </div>
            </div>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs font-bold text-[#ff5722] uppercase tracking-widest mb-6">Socials</p>
            <div className="flex gap-4">
              <a href="#" className="border border-white/20 text-white rounded-full p-2 hover:bg-white/10 cursor-pointer transition">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="border border-white/20 text-white rounded-full p-2 hover:bg-white/10 cursor-pointer transition text-sm font-bold">
                Be
              </a>
              <a href="#" className="border border-white/20 text-white rounded-full p-2 hover:bg-white/10 cursor-pointer transition text-sm font-bold">
                In
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-2">
            <p className="text-xs font-bold text-[#ff5722] uppercase tracking-widest mb-6">Newsletter</p>
            <div className="flex border-b border-white/20 pb-2">
              <input
                type="email"
                placeholder="Get latest design updates..."
                className="bg-transparent w-full outline-none text-white placeholder:text-white/40 font-light"
              />
              <button className="text-xs font-bold uppercase hover:text-[#ff5722] transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Aperture className="text-[#ff5722]" size={16} />
            <span className="text-white">Arjun Verma Photography</span>
          </div>
          <p>© 2024 Arjun Verma Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}