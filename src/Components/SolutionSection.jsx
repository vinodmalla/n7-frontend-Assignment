import React from "react";
import {

  ArrowRight,
} from "lucide-react";

const solutions = [
  {
    icon: "./Ic1.png",
    title: "Core Banking CB7",
    desc: "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
  },
  {
    icon: "./Ic2.png",
    title: "Digital Banking N7",
    desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
  },
  {
    icon: "./Ic3.png",
    title: "Open Banking",
    desc: "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation.",
  },
  {
    icon: "./Ic4.png",
    title: "Loan Origination System",
    desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
  },
  {
    icon: "./Ic5.png",
    title: "Loan Management System",
    desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
  },
];

const SolutionsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#020B12] text-white py-16 sm:py-20 md:py-24 lg:py-32">

      {/* Background Glow */}
      <div className="absolute top-32 sm:top-40 right-[-100px] sm:right-0 w-[220px] sm:w-[400px] lg:w-[550px] h-[220px] sm:h-[400px] lg:h-[550px] bg-blue-700/20 blur-[100px] sm:blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.4fr] gap-14 md:gap-16 lg:gap-24">

          {/* ================= LEFT CONTENT ================= */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">

            <h2 className="text-[26px] sm:text-[34px] md:text-[42px] lg:text-[52px] leading-[36px] sm:leading-[46px] md:leading-[54px] lg:leading-[62px] font-semibold max-w-[500px] mx-auto lg:mx-0">
              All of our solutions are tailor-made to your needs
            </h2>

            <button className="mt-8 sm:mt-10 border border-white/70 hover:bg-white hover:text-black transition-all duration-300 px-8 sm:px-12 py-4 rounded-xl text-sm sm:text-base font-semibold tracking-wide w-full sm:w-auto">
              REQUEST DEMO
            </button>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-14 gap-y-12 sm:gap-y-14">

            {solutions.map((item, index) => (
              <div
                key={index}
                className="group text-center sm:text-left"
              >
                {/* Icon */}
                <div className="text-gray-300 mb-5 sm:mb-6 flex justify-center sm:justify-start">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                  />
                </div>

                {/* Title */}
                <h3 className="text-[22px] sm:text-2xl md:text-3xl font-medium mb-4 sm:mb-5 leading-snug">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {item.desc}
                </p>

                {/* Learn More */}
                <button className="mt-6 sm:mt-7 flex items-center justify-center sm:justify-start gap-2 text-sky-400 text-sm font-semibold tracking-wide hover:gap-4 hover:underline transition-all duration-300 w-full sm:w-auto">
                  LEARN MORE
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;