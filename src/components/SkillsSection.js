import React from "react";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="pt-16 pb-24 px-6 sm:px-12 md:px-20 lg:px-32 xl:px-[208px] bg-white flex justify-center items-center"
    >
      <div className="max-w-[1024px] w-full text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-gray-900">
          My Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 justify-items-center">
          {/* Kartu 1 */}
          <div className="bg-pink-50 rounded-xl shadow-card p-6 w-[85%] sm:w-[180px] h-auto sm:h-[160px] flex flex-col items-center justify-center text-center">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="font-semibold text-lg">UI/UX Design</h3>
            <p className="text-sm text-gray-500">Figma, Adobe XD</p>
          </div>

          {/* Kartu 2 */}
          <div className="bg-indigo-50 rounded-xl shadow-card p-6 w-[85%] sm:w-[180px] h-auto sm:h-[160px] flex flex-col items-center justify-center text-center">
            <div className="text-3xl mb-3">💻</div>
            <h3 className="font-semibold text-lg">Frontend Dev</h3>
            <p className="text-sm text-gray-500">React, Tailwind</p>
          </div>

          {/* Kartu 3 */}
          <div className="bg-yellow-100 rounded-xl shadow-card p-6 w-[85%] sm:w-[180px] h-auto sm:h-[160px] flex flex-col items-center justify-center text-center">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="font-semibold text-lg">Web Design</h3>
            <p className="text-sm text-gray-500">
              Responsive Layout, Interaction Design
            </p>
          </div>

          {/* Kartu 4 */}
          <div className="bg-indigo-100 rounded-xl shadow-card p-6 w-[85%] sm:w-[180px] h-auto sm:h-[160px] flex flex-col items-center justify-center text-center">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg">Prototyping</h3>
            <p className="text-sm text-gray-500">Figma Prototype, User Flow</p>
          </div>
        </div>
      </div>
    </section>
  );
}
