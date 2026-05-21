import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, Target, Zap, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    viewport: { once: true, margin: "-50px" }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    whileInView: { opacity: 1, transition: { staggerChildren: 0.1 } },
    viewport: { once: true, margin: "-50px" }
  };

  return (
    <div className="w-full bg-[#F7F7F5] min-h-screen pt-24">
      
      {/* 1. HERO / OPENER SECTION - (Grounded Industry Critique) */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 md:py-32 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial="hidden" animate="whileInView" variants={staggerContainer}
            className="lg:col-span-7 space-y-8"
          >
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-[#0B1A3D] leading-[1.05]">
              Software built for the way property works in India.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-700 font-medium leading-relaxed max-w-2xl">
              Most of the platforms available today were built for large enterprises in the US or UK. They're expensive, complex, and full of features that don't apply to how local property management actually works here.
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[400px] md:h-[600px]"
          >
            <img 
              src="https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Indian Modern Architecture" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. THE MISSION GAP SECTION */}
      <section className="bg-white py-24 border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
              className="relative rounded-[2rem] overflow-hidden aspect-[4/5] md:aspect-square"
            >
              <img 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Focused Startup Team Working" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={staggerContainer}
              className="space-y-6"
            >
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">
                Simpler, reliable tools. No training course required.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-slate-700 leading-relaxed">
                What local operators need is something cleaner: a tool that handles the day-to-day work without the friction of global enterprise frameworks. That’s the gap Citrine is being built to fill.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-lg text-slate-700 leading-relaxed">
                Citrine Management Private Limited is an early-stage software startup focused exclusively on property management technology for the Indian market. We're a small, focused team working remotely out of Jaipur, Rajasthan.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CORPORATE IDENTITY GRID (MANDATORY MCA INFO) */}
      <section className="py-24 bg-[#F7F7F5]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
            className="mb-12"
          >
            <h2 className="text-2xl font-semibold text-[#0B1A3D] uppercase tracking-wider text-sm opacity-50">Corporate Identity</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Building2 />, label: "Registered Name", value: "Citrine Management Private Limited" },
              { icon: <Calendar />, label: "Incorporation Date", value: "14 May 2026" },
              { icon: <MapPin />, label: "Base Location", value: "Ponda, South Goa, India" },
              { icon: <Target />, label: "Current Stage", value: "Pre-launch - Active Development" }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
                className="bg-white p-8 rounded-[2rem] border border-gray-200 shadow-sm"
              >
                <div className="text-[#0066CC] mb-6">{React.cloneElement(item.icon, { size: 32 })}</div>
                <p className="text-[13px] font-bold text-slate-400 uppercase tracking-widest mb-2">{item.label}</p>
                <p className="text-[17px] font-semibold text-[#0B1A3D] leading-tight">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR DEVELOPMENT APPROACH SECTION */}
      <section className="py-24 bg-white border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
              className="lg:col-span-5"
            >
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight mb-6">
                Chasing reliability, <br/>not feature volume.
              </h2>
              <p className="text-lg text-slate-600 font-medium">
                We're building Citrine on a modern cloud infrastructure designed to scale as property managers grow their portfolios.
              </p>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              <motion.div 
                initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
                className="space-y-3"
              >
                <div className="flex items-center gap-3 text-[#0B1A3D]">
                  <Zap size={20} className="text-[#0066CC]" />
                  <h3 className="font-semibold text-lg text-[#0B1A3D]">Speed on the Go</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  A lot of property management happens on the go. Our frontend is built to be fast on both mobile and desktop.
                </p>
              </motion.div>

              <motion.div 
                initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
                className="space-y-3"
              >
                <div className="flex items-center gap-3 text-[#0B1A3D]">
                  <ShieldCheck size={20} className="text-[#0066CC]" />
                  <h3 className="font-semibold text-lg text-[#0B1A3D]">Isolated Data Models</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  The backend is structured around clean data models that keep each property’s records separate and easy to query.
                </p>
              </motion.div>

              <motion.div 
                initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
                className="space-y-3"
              >
                <div className="flex items-center gap-3 text-[#0B1A3D]">
                  <Users size={20} className="text-[#0066CC]" />
                  <h3 className="font-semibold text-lg text-[#0B1A3D]">Built for Operators</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  We're building for independent landlords and growing managers who need practical, useful tools every single day.
                </p>
              </motion.div>

              <motion.div 
                initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
                className="space-y-3"
              >
                <div className="flex items-center gap-3 text-[#0B1A3D]">
                  <Building2 size={20} className="text-[#0066CC]" />
                  <h3 className="font-semibold text-lg text-[#0B1A3D]">Indian Market Focus</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Not a repurposed global tool. Everything from rent tracking to maintenance is built for Indian operational realities.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA SECTION */}
      <section className="py-24 bg-[#0B1A3D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
              Let's build something useful together.
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-300 font-medium">
              We're a small team building for real users. If you're a property manager, we want to hear from you.
            </motion.p>
            <motion.div variants={fadeInUp} className="pt-4">
              <Link to={"/contact"} 
                className="inline-flex justify-center items-center bg-white text-[#0B1A3D] px-10 py-4 rounded-full text-[16px] font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Start a Conversation
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default About;