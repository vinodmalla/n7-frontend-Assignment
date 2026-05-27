import React from "react";
import { CheckCircle } from "lucide-react";

const features = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];

const CoreBankingSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#020B12] text-white py-16 sm:py-20 md:py-24 lg:py-32">

      {/* Background Glow */}
      <div className="absolute top-10 sm:top-20 right-[-120px] sm:right-0 w-[220px] sm:w-[450px] lg:w-[650px] h-[220px] sm:h-[450px] lg:h-[650px] bg-blue-700/20 blur-[90px] sm:blur-[100px] rounded-full"></div>

      {/* Large Background Text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_50%,_rgba(29,78,216,0.18)_0%,_transparent_65%)] pointer-events-none" />

      {/* CB7 watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <h1
          className="text-[80px] sm:text-[180px] md:text-[260px] lg:text-[480px] font-bold text-transparent leading-none select-none"
          style={{ WebkitTextStroke: "1px rgba(59,130,246,0.25)" }}
        >
          CB7
        </h1>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">

            <h2 className="text-[30px] sm:text-[42px] md:text-[48px] lg:text-[42px] leading-[38px] sm:leading-[50px] lg:leading-[52px] font-semibold max-w-[650px] mx-auto lg:mx-0">
              A complete cloud-based core banking.
            </h2>

            <p className="mt-6 text-gray-400 text-sm sm:text-base lg:text-xl leading-relaxed max-w-[500px] mx-auto lg:mx-0">
              Faster time to market with our cloud-based core banking services
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-5 mt-8 sm:mt-10">

              <button className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-700 hover:scale-105 transition-all duration-300 px-8 lg:px-10 py-3 sm:py-2 rounded-2xl text-sm sm:text-base font-semibold shadow-2xl shadow-blue-500/20">
                REQUEST DEMO
              </button>

              <button className="text-sky-400 font-semibold tracking-wide hover:translate-x-2 transition-all duration-300">
                LEARN MORE →
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">

            <div className="w-full max-w-[320px] sm:max-w-[500px] lg:max-w-[650px]">
              <img
                src="./img2.png"
                alt="dashboard"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mt-16 sm:mt-20 lg:mt-28">

          {/* LEFT IMAGE */}
          <div className="order-2 lg:order-1 flex justify-center lg:justify-start">

            <div className="w-full max-w-[320px] sm:max-w-[500px] lg:max-w-[650px]">
              <img
                src="./img3.png"
                alt="dashboard"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="order-1 lg:order-2 text-center lg:text-left">

            <h3 className="text-[30px] sm:text-[42px] md:text-[48px] lg:text-[42px] leading-[38px] sm:leading-[50px] lg:leading-[52px] font-semibold max-w-[700px] mx-auto lg:mx-0">
              Run a more efficient, flexible, and digitally connected corebanking system
            </h3>

            <p className="mt-6 sm:mt-8 text-base sm:text-lg font-medium text-white">
              What you will get:
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-5 mt-6 sm:mt-8">

              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 text-left"
                >
                  <CheckCircle
                    size={18}
                    className="text-white bg-blue-500 rounded-xl border border-black mt-1 flex-shrink-0"
                  />

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= CTA SECTION ================= */}
        <div className="mt-20 sm:mt-24 lg:mt-32 relative overflow-hidden rounded-[24px] sm:rounded-[30px] border border-white/10 bg-[#07141D] px-5 sm:px-10 lg:px-16 py-12 sm:py-14 lg:py-20">

          {/* Background Text */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_50%,_rgba(29,78,216,0.18)_0%,_transparent_65%)] pointer-events-none" />

          {/* CB7 watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <h1
              className="text-[80px] sm:text-[180px] md:text-[260px] lg:text-[480px] font-bold text-transparent leading-none select-none"
              style={{ WebkitTextStroke: "1px rgba(59,130,246,0.25)" }}
            >
              CB7
            </h1>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 items-center">

            {/* Left */}
            <div className="text-center lg:text-left">

              <h2 className="text-[30px] sm:text-[42px] md:text-[48px] lg:text-[42px] leading-[38px] sm:leading-[50px] lg:leading-[52px] font-semibold max-w-[700px] mx-auto lg:mx-0">
                Take the full advantage of going paper-less now.
              </h2>

              <p className="mt-6 text-gray-400 text-sm sm:text-lg leading-relaxed max-w-[600px] mx-auto lg:mx-0">
                CB7 helps your financial institution improve the client experience,
                automate and optimize procedures, simplify banking operations.
              </p>
            </div>

            {/* Right Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-end gap-4 sm:gap-5">

              <button className="w-full sm:w-auto border border-white/70 hover:bg-white hover:text-black transition-all duration-300 px-10 py-4 rounded-2xl text-sm sm:text-base font-semibold">
                CONTACT US
              </button>

              <button className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-700 hover:scale-105 transition-all duration-300 px-10 py-4 rounded-2xl text-sm sm:text-base font-semibold shadow-2xl shadow-blue-500/20">
                REQUEST DEMO
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreBankingSection;