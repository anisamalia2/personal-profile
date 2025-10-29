import React from "react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 md:px-16">
        {/* Logo / Nama */}
        <div className="font-semibold text-sm sm:text-base md:text-lg text-gray-800">
          MyProfile
        </div>

        {/* Menu navigasi (tetap tampil, tapi font & gap menyesuaikan ukuran layar) */}
        <nav className="flex items-center gap-2 sm:gap-4 md:gap-6 text-[10px] sm:text-xs md:text-sm text-gray-700">
          <a href="#about" className="hover:text-primary transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-primary transition-colors">
            Skills
          </a>
          <a href="#portfolio" className="hover:text-primary transition-colors">
            Portfolio
          </a>
          <a href="#contact" className="hover:text-primary transition-colors">
            Contact
          </a>
        </nav>

        {/* Tombol Hire Me */}
        <a
          href="mailto:anisamliaa2@gmail.com"
          className="bg-gradient-to-r from-primary to-accent text-white px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-full text-[10px] sm:text-xs md:text-sm hover:opacity-90 transition"
        >
          Hire Me
        </a>
      </div>
    </header>
  );
}
