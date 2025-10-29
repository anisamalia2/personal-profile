import React from "react";
import p1 from "../assets/images/portfolio-1.jpg";
import p2 from "../assets/images/portfolio-2.jpg";
import p3 from "../assets/images/portfolio-3.jpg";

export default function PortfolioSection() {
  const list = [
    {
      img: p1,
      title: "Luppy Florist Web",
      subtitle: "UI/UX, Frontend",
      link: "https://revou-coding-camp.github.io/codingcamp-28-jul-2025-anisamalia2/",
    },
    {
      img: p2,
      title: "Abon Gulung Pawai Web",
      subtitle: "Design, Branding",
      link: "https://abongulungpawai.netlify.app/",
    },
    {
      img: p3,
      title: "Pengelola Keuangan Web",
      subtitle: "UI/UX Design, Frontend",
      link: "https://github.com/anisamalia2/pengelola-keuangan",
    },
  ];

  return (
    <section
      id="portfolio"
      className="pt-20 pb-20 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-[160px] bg-transparent"
    >
      <div className="max-w-6xl mx-auto">
        {/* JUDUL */}
        <h3 className="text-center text-2xl md:text-[30px] font-bold text-[#232946] mb-12 leading-[30px]">
          Portfolio
        </h3>

        {/* GRID PROJECT */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
          {list.map((it, i) => (
            <a
              key={i}
              href={it.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-2xl overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.10),_0_4px_6px_rgba(0,0,0,0.10)] hover:shadow-[0_8px_12px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02]"
            >
              <img
                src={it.img}
                alt={it.title}
                className="w-full h-[180px] sm:h-[200px] md:h-[220px] object-cover"
              />
              <div className="p-5 sm:p-6 md:p-[24px]">
                <div className="font-semibold text-[16px] text-[#232946]">
                  {it.title}
                </div>
                <div className="text-sm text-gray-500 mt-1">{it.subtitle}</div>
              </div>
            </a>
          ))}
        </div>

        {/* TOMBOL GITHUB */}
        <div className="flex justify-center mt-12">
          <a
            href="https://github.com/anisamalia2"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 sm:px-[28px] py-[12px] rounded-full bg-gradient-to-r from-[#75F] to-[#FF54B0] text-white shadow-[0_2px_4px_rgba(0,0,0,0.10),_0_4px_6px_rgba(0,0,0,0.10)] hover:opacity-90 transition"
          >
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
