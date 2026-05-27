import React from "react";
import { ArrowRight } from "lucide-react";

const solutions = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination System",
  "Loan Management System",
  "Digital Transformation",
];

const companyLinks = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center",
];

const socials = ["LinkedIn", "X"];

const FooterSection = () => {
  return (
    <footer className="bg-[#020B12] text-white overflow-hidden">

      {/* ================= CTA SECTION ================= */}
      <div className="border-t border-white/10 border-b">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 items-center">

            {/* Left */}
            <div className="text-center lg:text-left">

              <h2 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[50px] leading-[38px] sm:leading-[46px] md:leading-[54px] lg:leading-[60px] font-semibold tracking-tight max-w-[700px] mx-auto lg:mx-0">
                Take the full advantage of going paper-less now.
              </h2>

              <p className="mt-5 sm:mt-6 text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-[620px] mx-auto lg:mx-0">
                CB7 helps your financial institution improve the client
                experience, automate and optimize procedures, simplify
                banking operations.
              </p>
            </div>

            {/* Right Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-end gap-4 sm:gap-5">

              <button className="w-full sm:w-auto border border-white/70 hover:bg-white hover:text-black transition-all duration-300 px-8 sm:px-10 py-4 rounded-xl text-sm sm:text-base font-semibold">
                CONTACT US
              </button>

              <button className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-700 hover:scale-105 transition-all duration-300 px-8 sm:px-10 py-4 rounded-xl text-sm sm:text-base font-semibold shadow-xl shadow-blue-500/20">
                REQUEST DEMO
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute left-[-120px] top-20 w-[250px] sm:w-[500px] lg:w-[700px] h-[250px] sm:h-[500px] lg:h-[700px] bg-sky-500/10 blur-[120px] sm:blur-[140px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">

          {/* Top Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-16">

            {/* Left Logo */}
            <div className="flex justify-center lg:justify-start">

              <h1 className="text-[90px] sm:text-[150px] md:text-[200px] lg:text-[260px] font-bold leading-none bg-gradient-to-b from-sky-400 to-blue-600 bg-clip-text text-transparent">
                N7
              </h1>
            </div>

            {/* Right Content */}
            <div>

              {/* Locations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-5">
                    London
                  </h3>

                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                    Linktia Infosystems Ltd – CB7,
                    26 Main Road Sundridge,
                    TN14 6EP, England,
                    United Kingdom.
                  </p>
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-5">
                    Dubai
                  </h3>

                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                    Linktia Infosystems Ltd –
                    CB7, Jumeirah Business,
                    Center 5 Cluster W,
                    Jumeirah Lakes Towers,
                    Dubai, United Arab Emirates
                  </p>
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-5">
                    India
                  </h3>

                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                    Linktia Infosystems Ltd –
                    CB7, Nirmal, Anand Nagar,
                    Suncity Road, Pune,
                    Maharashtra, 411041, India
                  </p>
                </div>
              </div>

              {/* Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-14 mt-14 sm:mt-16">

                {/* Solutions */}
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-6">
                    Solutions
                  </h3>

                  <div className="space-y-4">

                    {solutions.map((item, index) => (
                      <button
                        key={index}
                        className="flex items-center justify-center sm:justify-start whitespace-nowrap gap-3 text-gray-400 hover:text-sky-400 transition-all duration-300 text-sm sm:text-base"
                      >
                        {item}
                        <ArrowRight color="#0EA5E9" size={15} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Company */}
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-6">
                    N7 Banking
                  </h3>

                  <div className="space-y-4">

                    {companyLinks.map((item, index) => (
                      <button
                        key={index}
                        className="flex items-center justify-center sm:justify-start gap-3 text-gray-400 hover:text-sky-400 transition-all duration-300 text-sm sm:text-base"
                      >
                        {item}
                        <ArrowRight color="#0EA5E9" size={15} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Socials */}
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-6">
                    Our Socials
                  </h3>

                  <div className="space-y-4">

                    {socials.map((item, index) => (
                      <button
                        key={index}
                        className="flex items-center justify-center sm:justify-start gap-3 text-gray-400 hover:text-sky-400 transition-all duration-300 text-sm sm:text-base"
                      >
                        {item}
                        <ArrowRight color="#0EA5E9" size={15} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Copyright */}
              <div className="mt-14 sm:mt-16 pt-8 border-t border-white/10">

                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed text-center lg:text-left">
                  Copyright © 2022 by Linktia Infosystems Limited —
                  (CB7 and N7 as Commercial Brand) —
                  [Registered under the Companies Act 2006 in England and Wales |
                  Number of Incorporation 13100992]
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;