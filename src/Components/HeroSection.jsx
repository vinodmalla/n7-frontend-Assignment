import React from "react";


const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#020B12] text-white min-h-screen pt-24 sm:pt-28 md:pt-32 lg:pt-40 pb-16 sm:pb-20">

      {/* Background Glow */}
      <div className="absolute top-10 sm:top-20 right-[-80px] sm:right-0 lg:right-20 w-[220px] sm:w-[400px] lg:w-[600px] h-[220px] sm:h-[400px] lg:h-[600px] bg-blue-600/30 blur-[100px] sm:blur-[120px] rounded-full"></div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="text-center md:text-left">

            <h1 className="text-[28px] xs:text-[32px] sm:text-[38px] md:text-[42px] lg:text-[50px] leading-[38px] sm:leading-[46px] md:leading-[54px] lg:leading-[60px] font-semibold tracking-tight max-w-[700px] mx-auto md:mx-0">
              The new foundation of modern banking
            </h1>

            <p className="mt-6 sm:mt-8 text-gray-400 text-[15px] sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-[620px] mx-auto md:mx-0">
              We drive innovation and growth, provide seamless customer
              experience and operational excellence
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 sm:gap-5 mt-8 sm:mt-10">

              <button className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-700 hover:scale-105 transition-all duration-300 px-8 lg:px-10 py-4 rounded-2xl text-base lg:text-lg font-semibold shadow-2xl shadow-blue-500/20">
                REQUEST DEMO
              </button>

              <button className="w-full sm:w-auto border border-white/70 hover:bg-white hover:text-black transition-all duration-300 px-8 lg:px-10 py-4 rounded-2xl text-base lg:text-lg font-semibold">
                CONTACT US
              </button>
            </div>

            {/* Trusted By */}
            <div className="flex flex-col mt-14 sm:mt-16 gap-6 sm:gap-8">

              <span className="text-gray-500 text-base sm:text-lg font-medium shrink-0">
                Trusted By:
              </span>

              <div className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-start gap-x-5 gap-y-4">

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src="./lg1.png"
                    alt="SHELLS"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-50 grayscale"
                  />
                  <span className="text-gray-400 text-sm sm:text-base font-semibold tracking-wide">
                    SHELLS
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src="./lg2.png"
                    alt="SmartFinder"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-50 grayscale"
                  />
                  <span className="text-gray-400 text-sm sm:text-base font-semibold tracking-wide">
                    SmartFinder
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src="./lg3.png"
                    alt="Zoomerr"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-50 grayscale"
                  />
                  <span className="text-gray-400 text-sm sm:text-base font-semibold tracking-wide">
                    Zoomerr
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src="./lg4.png"
                    alt="ArtVenue"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-50 grayscale"
                  />
                  <span className="text-gray-400 text-sm sm:text-base font-semibold tracking-wide">
                    ArtVenue
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src="./lg5.png"
                    alt="kontrastr"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-50 grayscale"
                  />
                  <span className="text-gray-400 text-sm sm:text-base font-semibold tracking-wide">
                    kontrastr
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <img
                    src="./lg6.png"
                    alt="WAVESMARATHON"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-50 grayscale"
                  />
                  <span className="text-gray-400 text-sm sm:text-base font-semibold tracking-wide">
                    WAVESMARATHON
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative flex justify-center md:justify-end">

            <div className="relative w-full max-w-[320px] sm:max-w-[500px] md:max-w-[650px] lg:max-w-[900px] lg:mb-20">

              <img
                src="./img1.png"
                alt="banking"
                className="w-full h-auto object-contain"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;