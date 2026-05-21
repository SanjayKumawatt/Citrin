import React from 'react';
import { motion } from 'framer-motion';
import { 
  Cloud, Lock, Workflow, Database, Smartphone, 
  Settings2, CheckCircle2, ArrowRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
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
    <div className="w-full bg-white min-h-screen pt-24">
      
      {/* 1. HERO SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 md:py-28 max-w-[1400px] mx-auto">
        <motion.div 
          initial="hidden" animate="whileInView" variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-8">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F7F7F5] border border-gray-200 shadow-sm">
              <Settings2 size={16} className="text-[#0B1A3D]" />
              <span className="text-[13px] font-semibold text-[#0B1A3D] uppercase tracking-wider">Technical Direction</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#0B1A3D] leading-[1.05]">
              How the platform operates.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
              Here's an honest look at how we're building the platform and the technical decisions we've made so far. No black boxes, just clean architecture designed for independent operators.
            </motion.p>
          </div>
          
          <motion.div 
            variants={fadeInUp}
            className="relative rounded-[2.5rem] overflow-hidden shadow-xl aspect-square md:aspect-[4/3] bg-[#F7F7F5]"
          >
            {/* Pexels Image: Clean Workspace / Tech Planning */}
            <div className="absolute inset-0 bg-black/5 z-10" />
            <img 
              src="https://images.pexels.com/photos/3183170/pexels-photo-3183170.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Engineering and Planning" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. THE MECHANICS (Alternating Flow to show "How It Works") */}
      <section className="bg-[#F7F7F5] py-24 border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-semibold text-[#0B1A3D]">The Core Mechanics</h2>
            <p className="text-lg text-slate-600 mt-4">The fundamental workflows driving the Citrine dashboard.</p>
          </div>

          {/* Mechanic 1: Structured Workflows */}
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <motion.div variants={fadeInUp} className="md:col-span-5 bg-white p-8 rounded-[2rem] border border-gray-200 shadow-sm aspect-square flex flex-col justify-center">
              <Workflow size={48} className="text-[#0066CC] mb-6" />
              <h3 className="text-2xl font-semibold text-[#0B1A3D] mb-4">Structured Workflows</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                Behind the dashboard, tasks like rent collection and maintenance follow defined workflows with clear states - pending, in progress, resolved. This makes it easy to audit what happened and when.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="md:col-span-7 bg-slate-200 rounded-[2rem] overflow-hidden aspect-video relative">
              <img src="https://images.pexels.com/photos/7338541/pexels-photo-7338541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Workflow execution" className="w-full h-full object-cover"/>
            </motion.div>
          </motion.div>

          {/* Mechanic 2: Automated Routine Tasks (Reversed Layout) */}
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <motion.div variants={fadeInUp} className="md:col-span-7 order-2 md:order-1 bg-slate-200 rounded-[2rem] overflow-hidden aspect-video relative">
              <img src="https://images.pexels.com/photos/7652039/pexels-photo-7652039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Mobile management" className="w-full h-full object-cover"/>
            </motion.div>
            <motion.div variants={fadeInUp} className="md:col-span-5 order-1 md:order-2 bg-white p-8 rounded-[2rem] border border-gray-200 shadow-sm aspect-square flex flex-col justify-center">
              <Smartphone size={48} className="text-[#0066CC] mb-6" />
              <h3 className="text-2xl font-semibold text-[#0B1A3D] mb-4">Mobile & Automation</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                We're building lightweight automation for repetitive jobs - things like flagging overdue rent and updating maintenance status. The dashboard is being built to work just as well on a phone as on a laptop, so you're never tied to a desk.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* 3. INFRASTRUCTURE & DATA LAYER (Bento Grid Style) */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={fadeInUp}
            className="mb-16 space-y-4 max-w-3xl"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">The Data Foundation</h2>
            <p className="text-lg text-slate-600 font-medium">
              A stable property management platform requires a clean, separated database architecture. Here is how we are structuring the backend.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Cloud Box */}
            <motion.div variants={fadeInUp} className="md:col-span-2 bg-[#F7F7F5] p-10 rounded-[2rem] border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-white rounded-xl border border-gray-200 flex items-center justify-center text-[#0B1A3D] mb-6">
                <Cloud size={24} />
              </div>
              <h3 className="text-2xl font-semibold text-[#0B1A3D] mb-3">Cloud-First Architecture</h3>
              <p className="text-[16px] text-slate-600 leading-relaxed font-medium max-w-xl">
                The platform runs entirely in the browser - no downloads, no desktop installs. We're building on scalable cloud infrastructure so that performance stays consistent whether a user is managing 2 properties or 200.
              </p>
            </motion.div>

            {/* Security/Separation Box */}
            <motion.div variants={fadeInUp} className="bg-[#0B1A3D] text-white p-10 rounded-[2rem] shadow-sm flex flex-col justify-between">
              <div>
                <Lock size={32} className="text-[#0066CC] mb-6" />
                <h3 className="text-xl font-semibold mb-3">Clean Data Separation</h3>
                <p className="text-[15px] text-white/80 leading-relaxed">
                  Every property portfolio is stored in its own isolated environment. There's no risk of one client's data mixing with another's.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/20">
                <span className="text-sm font-semibold tracking-wider uppercase text-white/50">Core Requirement</span>
              </div>
            </motion.div>

            {/* JSON Box */}
            <motion.div variants={fadeInUp} className="md:col-span-3 bg-white p-10 rounded-[2rem] border border-gray-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <Database size={24} className="text-[#0066CC]" />
                  <h3 className="text-xl font-semibold text-[#0B1A3D]">JSON-Based Data Layer</h3>
                </div>
                <p className="text-[16px] text-slate-600 leading-relaxed font-medium">
                  Our backend uses structured JSON data models to store property records, payment logs, and tenant information. This makes it straightforward to build reliable query systems and generate clean reports without database bloat.
                </p>
              </div>
              <div className="hidden md:flex flex-shrink-0 w-32 h-32 bg-[#F7F7F5] rounded-full items-center justify-center border border-gray-100">
                <CheckCircle2 size={40} className="text-[#0B1A3D]" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="py-24 bg-[#F7F7F5] border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">
              Interested in how it works for you?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
              We're currently in active development. If you want to see how these workflows can apply to your specific portfolio, register your interest for early access.
            </motion.p>
            <motion.div variants={fadeInUp} className="pt-4">
              <Link 
                to="/contact" 
                className="inline-flex justify-center items-center gap-2 bg-[#0B1A3D] text-white px-10 py-4 rounded-full text-[16px] font-semibold hover:bg-[#1a2b5e] transition-colors duration-200 shadow-sm"
              >
                Register Early Interest
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default HowItWorks;