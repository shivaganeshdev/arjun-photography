"use client";

import { useState } from "react";
import { Menu, X, Aperture } from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "Main", href: "#" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1c3b36]/90 backdrop-blur-sm border-b border-white/10">
      <nav className="flex justify-between items-center py-6 px-6 md:px-16 text-white/90">
        <div className="flex items-center gap-2">
          <Aperture className="text-[#ff5722] text-lg" size={20} />
          <span className="font-[family-name:var(--font-playfair)] text-xl font-medium tracking-wide">
            Arjun Studio
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 text-sm font-light tracking-wider uppercase">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#ff5722] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white hover:text-[#ff5722] transition-colors duration-300"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1c3b36] border-t border-white/10 absolute left-0 right-0 top-full shadow-2xl h-screen bg-opacity-95 backdrop-blur-xl">
          <div className="flex flex-col p-8 gap-8 text-center items-center justify-center h-3/4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/90 hover:text-[#ff5722] font-[family-name:var(--font-playfair)] text-2xl transition-colors duration-300"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}