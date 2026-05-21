import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import logo from '../assets/logofooter.png'

const Footer = () => {
  return (
    <footer className="bg-[#0B1A3D] text-white pt-20 pb-8 px-4 sm:px-6 lg:px-8 border-t border-[#152754]">
      <div className="max-w-[1400px] mx-auto">

        {/* Top Section: Modern oversized typography + Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

          {/* Brand & Tagline - Takes up more space for a modern look */}
          <div className="lg:col-span-5 space-y-8">
            <Link to="/" className="flex gap-1">
              <img src={logo} className='h-9' alt="" />

              <span className="font-normal text-3xl tracking-tight text-white">
                citrine
              </span>
            </Link>
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-white/90 pr-4">
              Property management software built for India.
            </h2>
          </div>

          {/* Links Section - Neat, organized columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">

            {/* Column 1: Company */}
            <div className="space-y-5">
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white/40">
                Company
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/about" className="text-[15px] font-medium text-white/70 hover:text-white transition-colors duration-200">About Us</Link>
                </li>
                <li>
                  <Link to="/features" className="text-[15px] font-medium text-white/70 hover:text-white transition-colors duration-200">Features</Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="text-[15px] font-medium text-white/70 hover:text-white transition-colors duration-200">How It Works</Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Legal */}
            <div className="space-y-5">
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white/40">
                Legal
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/privacy-policy" className="text-[15px] font-medium text-white/70 hover:text-white transition-colors duration-200">
                    Privacy & Data Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Get in Touch */}
            <div className="space-y-5">
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white/40">
                Get in Touch
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/contact" className="text-[15px] font-medium text-white/70 hover:text-white transition-colors duration-200">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <div className="group flex items-center gap-1 text-[15px] font-medium text-white/70 hover:text-white transition-colors duration-200">
                    contact@manage-citrine.in

                  </div>
                </li>

              </ul>

            </div>

          </div>
        </div>

        {/* Bottom Section: Copyright & Registered Info */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-center items-center gap-4 text-[14px] font-medium text-white/50">
          <div className="text-center md:text-left">
            <span>© 2026 Citrine Management Private Limited</span>
            <span className="hidden md:inline mx-3 font-bold text-white/30">·</span>
            <span className="block md:inline mt-1 md:mt-0">Ponda, South Goa, India</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;