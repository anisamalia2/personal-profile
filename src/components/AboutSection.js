import React from "react";
import aboutImg from "../assets/images/about-profile.jpg";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white px-6 sm:px-12 md:px-[180px] py-16 md:py-24" // ✅ responsif padding
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* FOTO KIRI */}
        <div className="flex justify-center md:justify-start md:px-[88px]">
          <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-xl overflow-hidden border-[4px] border-[#E0EAFE] shadow-[0_8px_10px_rgba(0,0,0,0.10),_0_20px_25px_rgba(0,0,0,0.10)]">
            <img
              src={aboutImg}
              alt="About"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* TEKS KANAN */}
        <div className="space-y-4 md:pr-[40px] md:-ml-[40px] text-center md:text-left">
          <h3 className="text-[26px] md:text-[30px] font-bold text-[#232946] leading-[30px]">
            About Me
          </h3>

          <p className="text-[16px] md:text-[18px] text-[#5A5F73] leading-[26px] text-justify">
            Hai! Saya Anisa, seorang desainer dan pengembang frontend yang
            berfokus pada UI/UX Design dan pengembangan web interaktif. Saya
            memiliki ketertarikan besar pada bagaimana desain dan kode dapat
            berkolaborasi dalam menciptakan pengalaman digital yang menarik, dan
            responsif bagi pengguna.
          </p>

          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
            {["UI/UX Design", "Web Development"].map((t, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex justify-center md:justify-start">
            <a
              href="https://linkedin.com/in/anisaamalia2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-[#75F] to-[#FF54B0] text-white shadow-[0_2px_4px_rgba(0,0,0,0.10),_0_4px_6px_rgba(0,0,0,0.10)] hover:opacity-90 transition"
            >
              Let's Connect
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
