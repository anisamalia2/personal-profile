import React from "react";

import linkedinIcon from "../assets/icons/linkedin.png";
import githubIcon from "../assets/icons/github.png";
import instagramIcon from "../assets/icons/instagram.png";
import emailIcon from "../assets/icons/email.png";
import phoneIcon from "../assets/icons/phone.png";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#F0E7FF] py-16 sm:py-[72px]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16 lg:px-24 xl:px-[160px] grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[64px] items-center">
        {/* BAGIAN KIRI */}
        <div className="flex flex-col justify-center h-full text-center md:text-left">
          <div>
            <h2 className="text-[22px] md:text-[20px] font-semibold text-gray-800 mb-3">
              Contact Me
            </h2>
            <p className="text-gray-600 mb-5 leading-relaxed text-[15px] md:text-[15px]">
              Tertarik untuk bekerja sama? Ayo bicarakan proyekmu dan ciptakan
              sesuatu yang luar biasa bersama!
            </p>

            <ul className="space-y-2 text-[14px] text-gray-700 justify-center md:justify-start">
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <img src={emailIcon} alt="Email" className="w-4 h-4" />
                <span>anisamliaa2@gmail.com</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <img src={phoneIcon} alt="Phone" className="w-4 h-4" />
                <span>+62 813-4413-3266</span>
              </li>
            </ul>

            <div className="flex gap-5 mt-5 justify-center md:justify-start">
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

        {/* FORM KANAN */}
        <form className="bg-white rounded-xl p-6 sm:p-8 shadow-[0_6px_8px_rgba(0,0,0,0.10),_0_16px_20px_rgba(0,0,0,0.10)] w-full max-w-[380px] mx-auto">
          <div className="mb-4">
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              className="w-full border border-gray-200 rounded-md px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#75F]"
              placeholder="Your Name"
            />
          </div>

          <div className="mb-4">
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full border border-gray-200 rounded-md px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#75F]"
              placeholder="youremail@gmail.com"
            />
          </div>

          <div className="mb-4">
            <label className="block text-[13px] font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              className="w-full border border-gray-200 rounded-md px-3 py-2 h-24 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#75F]"
              placeholder="Type your message..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#75F] to-[#FF54B0] text-white rounded-md py-2 text-[14px] font-semibold hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </footer>
  );
}
