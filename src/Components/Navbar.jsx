import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[80%] h-[45px] px-3 sm:px-5">
      
      {/* Navbar */}
      <nav className="max-w-6xl mx-auto bg-[rgb(18,10,10)] backdrop-blur-xl border border-white/10 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between shadow-2xl">
        
        {/* Logo */}
        <h1 className="text-white text-2xl sm:text-3xl md:text-2xl font-semibold tracking-wide">
          N7
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12 text-white text-sm font-medium">
          
          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition">
            <span>SOLUTIONS</span>
            <ChevronDown size={16} />
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition">
            <span>RESOURCES</span>
            <ChevronDown size={16} />
          </div>

          <div className="cursor-pointer hover:text-gray-300 transition">
            ABOUT US
          </div>
        </div>

        {/* Desktop Button */}
        <button className="hidden md:block border border-white/80 text-white px-5 lg:px-10 py-2.5 lg:py-1 rounded-xl text-xs sm:text-sm font-semibold tracking-wide hover:bg-white hover:text-black transition-all duration-300">
          REQUEST DEMO
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="md:hidden text-white"
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileMenu
            ? "max-h-[400px] opacity-100 mt-3"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="max-w-6xl mx-auto bg-[#1F2428]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          
          <div className="flex flex-col gap-6 text-white text-sm font-medium">
            
            <div className="flex items-center justify-between cursor-pointer hover:text-gray-300 transition">
              <span>SOLUTIONS</span>
              <ChevronDown size={18} />
            </div>

            <div className="flex items-center justify-between cursor-pointer hover:text-gray-300 transition">
              <span>RESOURCES</span>
              <ChevronDown size={18} />
            </div>

            <div className="cursor-pointer hover:text-gray-300 transition">
              ABOUT US
            </div>

            <button className="mt-2 border border-white/70 text-white py-3 rounded-xl text-sm font-semibold tracking-wide hover:bg-white hover:text-black transition-all duration-300">
              REQUEST DEMO
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;