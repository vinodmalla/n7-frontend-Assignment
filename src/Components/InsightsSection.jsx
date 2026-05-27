import React from "react";
import {
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const blogCards = [
  {
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
  },
  {
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
  },
];

const InsightsSection = () => {
  return (
    <section className="bg-[#020B12] text-white overflow-hidden">

      {/* ================= INSIGHTS SECTION ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.4fr] gap-12 lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">

            <h2 className="text-[24px] sm:text-[32px] md:text-[40px] lg:text-[50px] leading-[34px] sm:leading-[42px] md:leading-[50px] lg:leading-[60px] font-semibold tracking-tight max-w-[700px] mx-auto lg:mx-0">
              Get yourself up-to-speed on all the things happening in fintech
            </h2>

            <button className="mt-8 sm:mt-10 border border-white/60 hover:bg-white hover:text-black transition-all duration-300 px-8 sm:px-10 py-4 rounded-xl text-sm sm:text-base font-semibold tracking-wide w-full sm:w-auto">
              INSIGHTS
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div>

            {/* TOP CARD */}
            <div className="bg-[#07141D] rounded-[26px] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

              {/* IMAGE */}
              <div className="w-full">
                <img
                  src="./img7.png"
                  alt="symbol"
                  className="w-full h-auto rounded-[20px] object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-between h-full text-center lg:text-left">

                <div>
                  <p className="text-sky-500 text-xs tracking-[3px] uppercase">
                    Getting Started
                  </p>

                  <h3 className="mt-5 text-[24px] sm:text-[32px] leading-[34px] sm:leading-[42px] font-medium">
                    How to transition from a traditional to a digital bank
                  </h3>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5 mt-6 text-gray-400 text-sm sm:text-base">
                    <span>David Grohl</span>
                    <span>17/08/24</span>
                  </div>
                </div>

                <button className="mt-8 sm:mt-10 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 py-4 rounded-xl text-sm sm:text-base font-medium w-full sm:w-auto">
                  READ MORE
                </button>
              </div>
            </div>

            {/* BOTTOM SMALL CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">

              {blogCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-[#07141D] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div className="text-center sm:text-left">

                    <p className="text-sky-500 text-xs tracking-[3px] uppercase">
                      Getting Started
                    </p>

                    <h3 className="mt-5 text-[24px] sm:text-[32px] leading-[34px] sm:leading-[42px] font-medium">
                      {card.title}
                    </h3>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-5 mt-6 text-gray-400 text-sm sm:text-base">
                      <span>{card.author}</span>
                      <span>{card.date}</span>
                    </div>
                  </div>

                  <button className="mt-8 sm:mt-10 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 py-4 rounded-xl text-sm sm:text-base font-medium w-full sm:w-auto">
                    READ MORE
                  </button>
                </div>
              ))}
            </div>

            {/* READ ALL */}
            <div className="flex justify-center lg:justify-end mt-8">

              <button className="text-sky-500 font-semibold tracking-wide hover:translate-x-2 transition-all duration-300">
                READ ALL INSIGHTS →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CASE STUDIES ================= */}
      <div className="border-t border-white/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">

        {/* HEADING */}
        <div className="text-center">

          <h2 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[50px] leading-[38px] sm:leading-[46px] md:leading-[54px] lg:leading-[60px] font-semibold tracking-tight max-w-[700px] mx-auto">
            Our Case Studies
          </h2>
        </div>

        {/* MAIN CARD */}
        <div className="relative mt-12 sm:mt-16">

          {/* BACKGROUND CARD */}
          <div className="hidden lg:block absolute left-[-40px] top-10 w-full h-full bg-[#061018] rounded-[32px] opacity-60"></div>

          {/* MAIN CONTENT */}
          <div className="relative z-10 bg-[#07141D] rounded-[32px] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 items-center overflow-hidden">

            {/* IMAGE */}
            <div className="flex justify-center lg:justify-start">

              <div className="w-full max-w-[450px]">
                <img
                  src="./img7.png"
                  alt="symbol"
                  className="w-full h-auto rounded-[26px] object-cover"
                />
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="text-center lg:text-left">

              <p className="text-sky-500 text-xs tracking-[3px] uppercase">
                Getting Started
              </p>

              <h3 className="mt-5 text-[24px] sm:text-[32px] lg:text-[40px] leading-[34px] sm:leading-[42px] lg:leading-[50px] font-medium max-w-[700px]">
                How we help brand reach out to more people
              </h3>

              {/* BRAND */}
              <div className="flex items-center justify-center lg:justify-start gap-3 mt-8 text-gray-400 text-lg sm:text-xl font-semibold">
                <img
                  src="./lg3.png"
                  alt="Zoomerr"
                  className="w-8 h-8 object-contain opacity-50 grayscale"
                />
                <span>Zoomerr</span>
              </div>

              {/* BUTTON */}
              <button className="mt-8 sm:mt-10 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 px-8 sm:px-10 py-4 rounded-xl text-sm sm:text-base font-medium w-full sm:w-auto">
                READ MORE
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM CONTROLS */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mt-12">

          {/* SLIDER */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap">

            <button className="w-12 h-12 rounded-full border border-sky-500 text-sky-500 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all duration-300">
              <ArrowLeft size={20} />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-2 rounded-full bg-sky-500"></div>
              <div className="w-2 h-2 rounded-full bg-sky-500/40"></div>
              <div className="w-2 h-2 rounded-full bg-sky-500/40"></div>
            </div>

            <button className="w-12 h-12 rounded-full border border-sky-500 text-sky-500 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all duration-300">
              <ArrowRight size={20} />
            </button>
          </div>

          {/* VIEW ALL */}
          <button className="text-sky-500 font-semibold tracking-wide hover:translate-x-2 transition-all duration-300">
            VIEW ALL →
          </button>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;