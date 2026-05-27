/* ========================= FIXES APPLIED =========================
1. Removed fixed ml-[180px] and ml-[480px] causing overflow on mobile
2. Added responsive text scaling
3. Added responsive image sizing
4. Fixed CTA heading responsiveness
5. Added proper center alignment on mobile
6. Improved spacing for tablets & small devices
7. Prevented horizontal scroll issues
8. Existing design & styling preserved
================================================================= */

const CheckIcon = () => (
  <svg className="w-5 h-5 shrink-0 mt-0.5" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="11" fill="#2563eb" opacity="0.15" />
    <circle cx="11" cy="11" r="11" stroke="#2563eb" strokeWidth="1.5" />
    <path
      d="M6.5 11.5l3 3 6-6"
      stroke="#2563eb"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ── Animated Marquee ───────────────────────────────────────── */
const MarqueeTicker = () => {
  const items = [
    { icon: "✳️" },
    { label: "Say" },
    { icon: "👋" },
    { label: "to the new way of banking" },
    { icon: "✳️" },
    { label: "CB7", blue: true },
    { icon: "✳️" },
    { label: "Say" },
    { icon: "👋" },
    { label: "to the new way of banking" },
    { icon: "✳️" },
    { label: "N7", blue: true },
  ];

  return (
    <div className="w-full overflow-hidden border-y border-gray-200 bg-white py-3.5">
      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: ticker 28s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="ticker-track flex">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center mx-3 shrink-0">
            {item.icon && (
              <span
                className={`text-lg ${
                  item.icon === "👋"
                    ? "inline-block origin-bottom animate-[wave_1.5s_ease-in-out_infinite]"
                    : ""
                }`}
              >
                {item.icon}
              </span>
            )}

            {item.label && (
              <span
                className={`text-sm sm:text-base lg:text-lg font-semibold whitespace-nowrap ml-2 ${
                  item.blue ? "text-blue-600" : "text-gray-900"
                }`}
              >
                {item.label}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ── Bracket corners around phone ───────────────────────────── */
const BracketCorners = () => (
  <>
    <div className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-blue-400/50 pointer-events-none z-20" />
    <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-t-2 border-blue-400/30 pointer-events-none z-20" />
    <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-blue-400/50 pointer-events-none z-20" />
    <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-b-2 border-blue-400/30 pointer-events-none z-20" />
  </>
);

/* ── Section 1 ───────────────────────────────────────────── */
const Section1 = () => (
  <section className="relative bg-[#eaf0f9] overflow-hidden">

    {/* N7 watermark */}
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
      <span
        className="font-black leading-none text-transparent"
        style={{
          fontSize: "clamp(120px, 25vw, 380px)",
          WebkitTextStroke: "2px rgba(29,78,216,0.08)",
          opacity: 1,
        }}
      >
        N7
      </span>
    </div>

    <div className="absolute -bottom-28 -left-28 w-80 h-80 rounded-full border border-blue-300/40 pointer-events-none" />

    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr] gap-10 lg:gap-6 items-center">

        {/* LEFT */}
        <div className="order-1 flex flex-col justify-center text-center lg:text-left">

          <h1
            className="font-bold text-gray-900 leading-[1.1] mb-5"
            style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
          >
            Digital banking
            <br />
            out-of-the-box
          </h1>

          <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-[260px] mx-auto lg:mx-0">
            N7 helps your financial institution improve the client experience,
            automate and optimize procedures
          </p>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row justify-center lg:justify-start gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold tracking-[0.13em] uppercase px-6 py-3.5 rounded-lg transition-colors w-full sm:w-fit shadow-md shadow-blue-200">
              Request Demo
            </button>

            <button className="text-gray-800 text-[11px] font-bold tracking-[0.1em] uppercase underline underline-offset-4 hover:text-blue-600 transition-colors flex items-center justify-center lg:justify-start gap-1 w-full sm:w-fit">
              Learn More →
            </button>
          </div>
        </div>

        {/* PHONE */}
        <div className="order-2 flex justify-center">
          <div className="relative p-4 sm:p-6">
            <BracketCorners />

            <img
              src="./img4.png"
              alt="Banking app home screen"
              className="relative z-10 w-[180px] sm:w-[230px] lg:w-[260px] drop-shadow-2xl"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="order-3 flex flex-col justify-center text-center lg:text-left">

          <p className="text-sm font-bold text-gray-900 mb-3 leading-snug">
            Fully compliant with regulatory requirement
          </p>

          <p className="text-[13px] text-gray-500 leading-relaxed mb-6">
            The governance of risk management with regulations is achieved by our
            risk management framework.
          </p>

          <div className="flex flex-col gap-3">
            {[
              "Pre-integrated Security System",
              "Fully Compliant With Regulatory Requirement",
              "Digitally Connected Core",
            ].map((f) => (
              <div
                key={f}
                className="flex items-start gap-2.5 text-left"
              >
                <CheckIcon />
                <span className="text-[13px] text-gray-700 leading-snug">
                  {f}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  </section>
);

/* ================= SECTION 2 ================= */

const Section2 = () => (
  <section className="relative bg-[#eaf0f9] overflow-hidden">

    <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-16 py-14 sm:py-20">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT */}
        <div className="order-2 lg:order-1 flex justify-center lg:justify-start">
          <div className="relative p-4 sm:p-6">
            <BracketCorners />

            <img
              src="./img5.png"
              alt="Banking app stats screen"
              className="relative z-10 w-[180px] sm:w-[230px] lg:w-[280px] drop-shadow-2xl"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="order-1 lg:order-2 flex flex-col justify-center text-center lg:text-left">

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            No legacy IT systems
          </h2>

          <p className="text-[13px] sm:text-sm text-gray-500 leading-relaxed mb-8 max-w-sm mx-auto lg:mx-0">
            Our Digital Banking solution and multilayered approach help financial
            institutions take advantage of digital transformation.
          </p>

          <div className="flex flex-col gap-3.5">
            {[
              "Adaptive & Intelligent API monetization",
              "Ambient User Experience",
              "Cloud-native With lower TCO",
            ].map((f) => (
              <div
                key={f}
                className="flex items-start gap-2.5 text-left"
              >
                <CheckIcon />
                <span className="text-[13px] sm:text-sm text-gray-700">
                  {f}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  </section>
);

/* ================= SECTION 3 ================= */

const Section3 = () => (
  <section className="relative bg-[#eaf0f9] overflow-hidden">

    <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-16 py-14 sm:py-20">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT */}
        <div className="order-2 flex justify-center lg:justify-start">
          <div className="relative p-4 sm:p-6">
            <BracketCorners />

            <img
              src="./img6.png"
              alt="Banking app profile screen"
              className="relative z-10 w-[180px] sm:w-[230px] lg:w-[280px] drop-shadow-2xl"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="order-1 flex flex-col justify-center text-center lg:text-left">

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            No traditional branches
          </h2>

          <p className="text-[13px] sm:text-sm text-gray-500 leading-relaxed mb-8 max-w-sm mx-auto lg:mx-0">
            Our Digital Banking out-of-the-box helps you to accelerate innovation
            while reducing risks.
          </p>

          <div className="flex flex-col gap-3.5">
            {[
              "Branchless & Paperless Banking",
              "Digital Transformation Capability",
              "Optimized, Adoptable and Scalable",
            ].map((f) => (
              <div
                key={f}
                className="flex items-start gap-2.5 text-left"
              >
                <CheckIcon />
                <span className="text-[13px] sm:text-sm text-gray-700">
                  {f}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  </section>
);

/* ================= CTA SECTION ================= */

const CTASection = () => (
  <section className="bg-[#eaf0f9] px-4 sm:px-6 lg:px-8 pb-12 pt-4">

    <div className="relative bg-[#06101f] rounded-2xl overflow-hidden">

      <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-12 sm:py-16">

        <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-10">

          {/* LEFT */}
          <div className="max-w-md text-center lg:text-left">

            <h2 className="text-[28px] sm:text-[38px] lg:text-[48px] leading-[36px] sm:leading-[46px] lg:leading-[56px] font-semibold tracking-tight text-white">
              Take the full advantage of
              <br />
              going paper-less now.
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-4 max-w-xs mx-auto lg:mx-0">
              N7 helps your financial institution improve the client experience,
              automate and optimize procedures.
            </p>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

            <button className="border border-white/25 hover:border-white/50 text-white text-[11px] font-bold tracking-[0.13em] uppercase px-10 py-4 rounded-xl transition-colors w-full sm:w-auto">
              Contact Us
            </button>

            <button className="bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold tracking-[0.13em] uppercase px-10 py-4 rounded-xl transition-colors shadow-lg shadow-blue-900/40 w-full sm:w-auto">
              Request Demo
            </button>

          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ================= ROOT ================= */

export default function DigitalBankingSection() {
  return (
    <div className="font-sans antialiased overflow-hidden">
      <MarqueeTicker />
      <Section1 />
      <Section2 />
      <Section3 />
      <CTASection />
    </div>
  );
}