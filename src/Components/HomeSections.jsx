import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, FileSpreadsheet, MessageSquare, PieChart, 
  Building, Code, Database, Smartphone, Cloud, CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const HomeSections = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    viewport: { once: true, margin: "-50px" }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    whileInView: { opacity: 1, transition: { staggerChildren: 0.1 } },
    viewport: { once: true, margin: "-50px" }
  };

  return (
    <div className="w-full">
      
      {/* SECTION 1: Deep Dive into Modules (The "Challenge vs What We're Building" format from Boss's PDF) */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
            className="max-w-3xl mb-16 space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">
              Active System Modules
            </h2>
            <p className="text-lg text-slate-600 font-medium">
              We're actively building the core modules of the platform right now. Here's what each one is designed to solve - and how it'll work once we go live.
            </p>
          </motion.div>

          <div className="space-y-8">
            {/* Module 1 */}
            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 rounded-[2rem] overflow-hidden shadow-sm"
            >
              <div className="bg-[#F7F7F5] p-8 md:p-12 border-b md:border-b-0 md:border-r border-gray-200">
                <div className="flex items-center gap-3 mb-4 text-slate-500">
                  <FileSpreadsheet size={24} />
                  <span className="font-semibold uppercase tracking-wider text-sm">The Challenge Today</span>
                </div>
                <h3 className="text-2xl font-semibold text-[#0B1A3D] mb-4">Rent & Payment Tracking</h3>
                <p className="text-slate-700 leading-relaxed">
                  Most landlords track rent in Excel or handwritten registers. It's slow, easy to lose, and impossible to audit properly.
                </p>
              </div>
              <div className="bg-white p-8 md:p-12">
                <div className="flex items-center gap-3 mb-4 text-[#0066CC]">
                  <CheckCircle2 size={24} />
                  <span className="font-semibold uppercase tracking-wider text-sm">What We're Building</span>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium">
                  A rent ledger built into the platform - every payment logged by unit, date, and tenant. You'll see outstanding balances at a glance, and the system will flag late payments automatically. No more end-of-month reconciliation headaches.
                </p>
              </div>
            </motion.div>

            {/* Module 2 */}
            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 rounded-[2rem] overflow-hidden shadow-sm"
            >
              <div className="bg-[#F7F7F5] p-8 md:p-12 border-b md:border-b-0 md:border-r border-gray-200">
                <div className="flex items-center gap-3 mb-4 text-slate-500">
                  <MessageSquare size={24} />
                  <span className="font-semibold uppercase tracking-wider text-sm">The Challenge Today</span>
                </div>
                <h3 className="text-2xl font-semibold text-[#0B1A3D] mb-4">Tenant Communication</h3>
                <p className="text-slate-700 leading-relaxed">
                  Maintenance requests get buried in phone calls and messages. Things fall through the cracks. Tenants get frustrated. Managers lose track of what's been fixed.
                </p>
              </div>
              <div className="bg-white p-8 md:p-12">
                <div className="flex items-center gap-3 mb-4 text-[#0066CC]">
                  <CheckCircle2 size={24} />
                  <span className="font-semibold uppercase tracking-wider text-sm">What We're Building</span>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium">
                  A structured request system where tenants submit issues through the portal, and managers can assign, update, and close them in one place. Both sides always know the current status.
                </p>
              </div>
            </motion.div>

            {/* Module 3 */}
            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 rounded-[2rem] overflow-hidden shadow-sm"
            >
              <div className="bg-[#F7F7F5] p-8 md:p-12 border-b md:border-b-0 md:border-r border-gray-200">
                <div className="flex items-center gap-3 mb-4 text-slate-500">
                  <PieChart size={24} />
                  <span className="font-semibold uppercase tracking-wider text-sm">The Challenge Today</span>
                </div>
                <h3 className="text-2xl font-semibold text-[#0B1A3D] mb-4">Property Analytics & Reporting</h3>
                <p className="text-slate-700 leading-relaxed">
                  Getting a clear financial picture of your portfolio means pulling data from multiple sources - bank statements, spreadsheets, receipts. It takes hours and the result is still messy.
                </p>
              </div>
              <div className="bg-white p-8 md:p-12">
                <div className="flex items-center gap-3 mb-4 text-[#0066CC]">
                  <CheckCircle2 size={24} />
                  <span className="font-semibold uppercase tracking-wider text-sm">What We're Building</span>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium">
                  A reporting dashboard that pulls together rent collection, occupancy, and expense data into clean, readable summaries. Property managers will be able to run monthly reports in minutes, not hours.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Why We're Building This & Context (About Us logic) */}
      <section className="py-24 bg-[#F7F7F5] border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={staggerContainer}
              className="space-y-6"
            >
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">
                Why We're Building This
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-slate-700 leading-relaxed">
                India's real estate market is growing fast - but the software serving property managers hasn't kept up.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-lg text-slate-700 leading-relaxed">
                What local operators need is something simpler: a clean, reliable tool that handles the day-to-day work without requiring a training course. That's the gap Citrine is being built to fill.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="pt-4">
                <Link to={"/about"} className="inline-flex items-center gap-2 text-[#0066CC] font-semibold hover:text-[#0B1A3D] transition-colors">
                  Read our full story <ArrowRight size={18} />
                </Link>
              </motion.div>
            </motion.div>

            {/* Corporate Fact Box - Grounded Startup Reality */}
            <motion.div 
              initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-200 shadow-sm"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-[#F7F7F5] p-3 rounded-xl border border-gray-200">
                  <Building size={28} className="text-[#0B1A3D]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#0B1A3D]">Citrine Management Pvt. Ltd.</h3>
                  <p className="text-sm text-slate-500 font-medium">Pre-launch - Active Development</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="pb-4 border-b border-gray-100">
                  <p className="text-sm text-slate-500 mb-1 uppercase tracking-wider font-semibold">Focus</p>
                  <p className="text-[15px] text-[#0B1A3D] font-medium">Property management SaaS for India</p>
                </div>
                <div className="pb-4 border-b border-gray-100">
                  <p className="text-sm text-slate-500 mb-1 uppercase tracking-wider font-semibold">Base Location</p>
                  <p className="text-[15px] text-[#0B1A3D] font-medium">Remote engineering based in Jaipur, Rajasthan. Registered in Ponda, Goa.</p>
                </div>
                <div className="pt-2">
                  <p className="text-slate-600 text-[15px] leading-relaxed">
                    We're not trying to build an enterprise platform. We're building something lean, practical, and actually useful for independent landlords and growing property managers.
                  </p>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* SECTION 3: Technical Direction / Engineering Approach */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">
              Technical Direction
            </h2>
            <p className="text-lg text-slate-600 font-medium">
              Here's an honest look at how we're building the platform and the technical decisions we've made so far.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { icon: <Cloud size={24}/>, title: "Cloud-First Architecture", desc: "The platform runs entirely in the browser - no downloads, no desktop installs. We're building on scalable cloud infrastructure for consistent performance." },
              { icon: <Database size={24}/>, title: "Clean Data Separation", desc: "Every property portfolio is stored in its own isolated environment. There's no risk of one client's data mixing with another's - a basic requirement we take seriously." },
              { icon: <Code size={24}/>, title: "JSON-Based Data Layer", desc: "Our backend uses structured JSON data models to store property records and payment logs, making it straightforward to build reliable query systems." },
              { icon: <FileSpreadsheet size={24}/>, title: "Structured Workflows", desc: "Behind the dashboard, tasks like rent collection and maintenance follow defined workflows with clear states (pending, in progress, resolved)." },
              { icon: <Smartphone size={24}/>, title: "Mobile-Responsive Interface", desc: "The dashboard is being built to work just as well on a phone as on a laptop. Property managers shouldn't need to be at a desk to check what's going on." },
              { icon: <CheckCircle2 size={24}/>, title: "Automated Routine Tasks", desc: "We're building lightweight automation for repetitive jobs - things like flagging overdue rent and sending payment reminders." }
            ].map((item, idx) => (
              <motion.div 
                key={idx} variants={fadeInUp}
                className="bg-[#F7F7F5] p-8 rounded-[2rem] border border-gray-100 hover:border-gray-300 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-white rounded-xl border border-gray-200 flex items-center justify-center text-[#0B1A3D] mb-6 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-[17px] font-semibold text-[#0B1A3D] mb-3">{item.title}</h3>
                <p className="text-[15px] text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: Final Bottom CTA */}
      <section className="py-24 bg-[#0B1A3D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden" whileInView="whileInView" viewport={fadeInUp.viewport} variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
              We're chasing reliability, <br/>not feature volume.
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
              Our immediate focus is getting the core modules to a state where early users can test them meaningfully. If you're a property manager interested in shaping the platform, we'd love to talk.
            </motion.p>
            <motion.div variants={fadeInUp} className="pt-6">
              <Link to={"/contact"}
                className="inline-flex justify-center items-center bg-white text-[#0B1A3D] px-10 py-4 rounded-full text-[16px] font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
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

export default HomeSections;