import React from "react";
import profileImg from "../assets/images/profilecard-profile.jpg";
import linkedinIcon from "../assets/icons/linkedin.png";
import githubIcon from "../assets/icons/github.png";
import instagramIcon from "../assets/icons/instagram.png";

export default function ProfileCard() {
  return (
    <section className="relative bg-gradient-to-r from-[#E0EAFE] to-[#F9E5FF]">
      <div className="max-w-6xl mx-auto px-6 md:px-16 pt-12 md:pt-16 pb-32 md:pb-40 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* FOTO PROFIL DENGAN EFEK BULATAN */}
        <div className="relative flex justify-center md:justify-end order-1 md:order-2 md:pr-16">
          <div className="relative">
            {/* BULATAN DEKORATIF */}
            <div className="absolute -top-6 -right-6 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply blur-3xl opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-56 h-56 bg-indigo-200 rounded-full mix-blend-multiply blur-3xl opacity-40"></div>

            {/* GAMBAR PROFIL */}
            <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full flex items-center justify-center">
              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full rounded-full object-cover border-[4px] border-white shadow-[0_25px_50px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>
        </div>

        {/* TEKS PROFIL */}
        <div className="order-2 md:order-1 text-center md:text-left">
          <p className="text-sm md:text-base text-primary font-medium">
            Hello, Saya
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mt-4">
            UI/UX Designer &<br /> Frontend Developer
          </h1>
          <p className="mt-4 text-gray-600 text-sm md:text-base max-w-xl mx-auto md:mx-0">
            Saya bersemangat dalam menciptakan pengalaman digital yang tidak
            hanya indah, tapi juga fungsional. Bagi saya, menggabungkan
            kreativitas dan teknologi adalah cara terbaik untuk menghadirkan
            solusi yang bermakna bagi pengguna maupun brand.
          </p>

          {/* Tombol Aksi */}
          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="https://github.com/anisamalia2"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white shadow-card hover:opacity-90 transition text-sm"
            >
              See My Work
            </a>
            <a
              href="mailto:anisamliaa2@gmail.com"
              className="px-5 py-3 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition text-sm"
            >
              Contact Me
            </a>
          </div>

          {/* Ikon Sosial */}
          <div className="mt-6 flex justify-center md:justify-start gap-5">
            <a
              href="https://linkedin.com/in/anisaamalia2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={linkedinIcon}
                alt="LinkedIn"
                className="w-5 h-5 hover:scale-110 transition-transform duration-200"
              />
            </a>
            <a
              href="https://github.com/anisamalia2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={githubIcon}
                alt="GitHub"
                className="w-5 h-5 hover:scale-110 transition-transform duration-200"
              />
            </a>
            <a
              href="https://www.instagram.com/_anisamliaa/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={instagramIcon}
                alt="Instagram"
                className="w-5 h-5 hover:scale-110 transition-transform duration-200"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
