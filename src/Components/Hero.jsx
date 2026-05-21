import React from 'react';
import { motion } from 'framer-motion';

// APNI IMAGE IMPORT KARO
import bgImage from '../assets/hero.jpg';
import { Link } from 'react-router-dom';

const Hero = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <section className="bg-[#F7F7F5] p-4 md:p-6 lg:p-8 min-h-screen pt-28">
      
      {/* MAIN CONTAINER */}
      <div className="relative w-full max-w-[1400px] mx-auto rounded-[2rem] overflow-hidden shadow-xl min-h-[900px]">
        
        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt="Property Management Background"
            className="w-full h-full object-contain object-fill"
          />

          {/* DARK + BLUR OVERLAY */}
          <div className="absolute inset-0 bg-white/15 backdrop-blur-[2px]"></div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 p-6 md:p-12 lg:p-16 pt-20 md:pt-28 pb-24">

          {/* HERO TOP SECTION */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
          >
            {/* LEFT */}
            <div className="lg:col-span-7 space-y-6">
              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-[#0B1A3D] leading-[1.05]"
              >
                It works - <br /> until it doesn't.
              </motion.h1>

              <motion.div
                variants={fadeInUp}
                className="space-y-2 text-lg md:text-xl text-[#0B1A3D]/90 font-medium"
              >
                <p>Rent records in one file.</p>
                <p>Maintenance notes in another.</p>
                <p>Tenant details somewhere in a WhatsApp thread.</p>
              </motion.div>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-5 space-y-6 lg:pt-4">
              <motion.p
                variants={fadeInUp}
                className="text-base sm:text-[17px] text-[#0B1A3D] font-medium leading-relaxed"
              >
                Most property managers in India are still running their
                operations on spreadsheets. We're building Citrine to fix that.
              </motion.p>

              <motion.p
                variants={fadeInUp}
                className="text-[15px] text-[#0B1A3D]/80 leading-relaxed font-medium"
              >
                It's a web-based property management platform designed
                specifically for the way real estate actually works in India -
                smaller portfolios, local operators, and teams that don't have
                time to wrestle with software built for global enterprises.
              </motion.p>

              <motion.div variants={fadeInUp} className="pt-4">
                <Link to={"/contact"}
                  className="inline-flex justify-center items-center bg-[#0B1A3D] text-white px-8 py-3.5 rounded-full text-[15px] font-medium hover:bg-[#1a2b5e] transition-colors duration-200 text-center shadow-sm w-full sm:w-auto"
                >
                  Request Early Access
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* WHAT WE'RE BUILDING */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mt-32 md:mt-40"
          >
            <div className="max-w-3xl mx-auto text-center mb-14 space-y-4">
              <h2 className="text-3xl font-semibold text-[#0B1A3D]">
                What We're Building
              </h2>

              <p className="text-lg text-[#0B1A3D]/90 font-medium">
                Citrine brings your entire property operation into one place.
                Instead of jumping between spreadsheets, bank statements, and
                phone calls, you'll have a single dashboard that shows you
                exactly what's happening.
              </p>
            </div>

            {/* FEATURES */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Rent Collection Tracking',
                  desc: "Log and monitor rent payments across multiple units. Know instantly who's paid, who hasn't, and flag overdue accounts.",
                },
                {
                  title: 'Financial Summaries',
                  desc: 'See rent income, pending dues, and property-level performance at a glance. Export clean reports when you need them.',
                },
                {
                  title: 'Maintenance Request',
                  desc: 'Tenants submit issues directly through the platform. You assign, track, and close each request - no more missed messages.',
                },
                {
                  title: 'Tenant Records',
                  desc: 'Keep lease dates, contact details, and agreement history in one searchable place. No more digging through folders.',
                },
                {
                  title: 'Multi-Property Dashboard',
                  desc: 'Whether you manage 3 units or 30, everything is visible from one screen. Filter by property, unit, or tenant.',
                },
                {
                  title: 'Document Storage',
                  desc: 'Store lease agreements, NOCs, and compliance documents against each property record - accessible from anywhere.',
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white/85 backdrop-blur-sm p-6 rounded-2xl border border-white/60 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h3 className="text-[17px] font-semibold text-[#0B1A3D] mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-[15px] text-slate-800 leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;