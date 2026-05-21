import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Receipt, Wrench, BarChart3, Users, LayoutDashboard, 
  FileText, Cloud, Lock, Workflow, Database, Smartphone, 
  Zap, ArrowRight 
} from 'lucide-react';

const Features = () => {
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
      
      {/* 1. HERO SECTION FOR FEATURES */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-32 max-w-[1400px] mx-auto text-center">
        <motion.div 
          initial="hidden" animate="whileInView" variants={staggerContainer}
          className="max-w-4xl mx-auto space-y-6"
        >
          
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#0B1A3D] leading-[1.1]">
            Everything you need. <br className="hidden md:block"/> Nothing you don't.
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Citrine brings your entire property operation into one place. Instead of jumping between spreadsheets, bank statements, and phone calls, you'll have a single dashboard that shows you exactly what's happening.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. CORE MODULES DEEP DIVE (Alternating Layout with Pexels Images) */}
      <section className="bg-white py-24 border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          
          {/* Module 1: Rent Tracking */}
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <motion.div variants={fadeInUp} className="order-2 lg:order-1 space-y-6">
              <div className="w-14 h-14 bg-[#F7F7F5] border border-gray-200 rounded-2xl flex items-center justify-center text-[#0066CC]">
                <Receipt size={28} />
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D]">Rent & Payment Tracking</h2>
              <div className="space-y-4">
                <div className="p-6 bg-slate-50 border-l-4 border-slate-300 rounded-r-2xl">
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">The Challenge Today</p>
                  <p className="text-slate-700 font-medium">Most landlords track rent in Excel or handwritten registers. It's slow, easy to lose, and impossible to audit properly.</p>
                </div>
                <div className="p-6 bg-blue-50/50 border-l-4 border-[#0066CC] rounded-r-2xl">
                  <p className="text-sm font-semibold text-[#0066CC] uppercase tracking-wider mb-2">What we're building</p>
                  <p className="text-[#0B1A3D] font-medium leading-relaxed">A rent ledger built into the platform - every payment logged by unit, date, and tenant. You'll see outstanding balances at a glance, and the system will flag late payments automatically.</p>
                </div>
              </div>
            </motion.div>
            
            {/* Pexels Image 1: Laptop/Dashboard Focus */}
            <motion.div variants={fadeInUp} className="order-1 lg:order-2 relative aspect-square lg:aspect-auto lg:h-[500px] rounded-[2rem] overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-black/10 z-10" />
              <img 
                src="https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Property Management Rent Tracking" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-sm border border-white/50">
                <p className="text-sm font-semibold text-[#0B1A3D]">Centralized Financial Logs</p>
                <p className="text-xs text-slate-600">Replacing disconnected spreadsheets.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Module 2: Maintenance & Communication */}
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Pexels Image 2: Property Maintenance / Mobile Communication */}
            <motion.div variants={fadeInUp} className="relative aspect-square lg:aspect-auto lg:h-[500px] rounded-[2rem] overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-black/10 z-10" />
              <img 
                src="https://images.pexels.com/photos/7415039/pexels-photo-7415039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Tenant Communication and Maintenance" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-sm border border-white/50">
                <p className="text-sm font-semibold text-[#0B1A3D]">Direct Request Portal</p>
                <p className="text-xs text-slate-600">Assign, update, and close issues from anywhere.</p>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="w-14 h-14 bg-[#F7F7F5] border border-gray-200 rounded-2xl flex items-center justify-center text-[#0066CC]">
                <Wrench size={28} />
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D]">Tenant Communication</h2>
              <div className="space-y-4">
                <div className="p-6 bg-slate-50 border-l-4 border-slate-300 rounded-r-2xl">
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">The Challenge Today</p>
                  <p className="text-slate-700 font-medium">Maintenance requests get buried in phone calls and messages. Things fall through the cracks. Tenants get frustrated.</p>
                </div>
                <div className="p-6 bg-blue-50/50 border-l-4 border-[#0066CC] rounded-r-2xl">
                  <p className="text-sm font-semibold text-[#0066CC] uppercase tracking-wider mb-2">What we're building</p>
                  <p className="text-[#0B1A3D] font-medium leading-relaxed">A structured request system where tenants submit issues through the portal, and managers can assign, update, and close them in one place. Both sides always know the current status.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* 3. COMPREHENSIVE FEATURE GRID */}
      <section className="py-24 bg-[#F7F7F5]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">Everything in its place</h2>
            <p className="text-lg text-slate-600 font-medium">Here's a complete look at the toolset we are engineering for independent property operators.</p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { icon: <Receipt />, title: "Rent Collection Tracking", desc: "Log and monitor rent payments across multiple units. Know instantly who's paid, who hasn't, and flag overdue accounts without chasing spreadsheet rows." },
              { icon: <BarChart3 />, title: "Financial Summaries", desc: "See rent income, pending dues, and property-level performance at a glance. Export clean reports when you need them." },
              { icon: <Wrench />, title: "Maintenance Request", desc: "Tenants submit issues directly through the platform. You assign, track, and close each request - no more missed WhatsApp messages." },
              { icon: <Users />, title: "Tenant Records", desc: "Keep lease dates, contact details, and agreement history in one searchable place. No more digging through folders at renewal time." },
              { icon: <LayoutDashboard />, title: "Multi-Property Dashboard", desc: "Whether you manage 3 units or 30, everything is visible from one screen. Filter by property, unit, or tenant." },
              { icon: <FileText />, title: "Document Storage", desc: "Store lease agreements, NOCs, and compliance documents against each property record - accessible from anywhere." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx} variants={fadeInUp}
                className="bg-white p-8 rounded-[2rem] border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-10 h-10 bg-[#F7F7F5] rounded-xl flex items-center justify-center text-[#0B1A3D] mb-5 border border-gray-100">
                  {React.cloneElement(feature.icon, { size: 20 })}
                </div>
                <h3 className="text-[17px] font-semibold text-[#0B1A3D] mb-3">{feature.title}</h3>
                <p className="text-[15px] text-slate-600 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. UNDER THE HOOD (Technical Direction) */}
      <section className="py-24 bg-white border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={fadeInUp}
            className="mb-16 space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1A3D] tracking-tight">Under the Hood</h2>
            <p className="text-lg text-slate-600 font-medium max-w-2xl">
              An honest look at how we're building the platform and the technical decisions we've made to ensure reliability.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
          >
            {[
              { icon: <Cloud />, title: "Cloud-First Architecture", desc: "Runs entirely in the browser - no downloads, no installs. We're building on scalable cloud infrastructure so performance stays consistent whether a user manages 2 properties or 200." },
              { icon: <Lock />, title: "Clean Data Separation", desc: "Every property portfolio is stored in its own isolated environment. There's no risk of one client's data mixing with another's - a basic requirement we take seriously." },
              { icon: <Workflow />, title: "Structured Workflows", desc: "Behind the dashboard, tasks like rent collection and maintenance follow defined workflows with clear states (pending, in progress, resolved) for easy auditing." },
              { icon: <Database />, title: "JSON-Based Data Layer", desc: "Our backend uses structured JSON data models to store property records, payment logs, and tenant information. This makes building reliable query systems straightforward." },
              { icon: <Smartphone />, title: "Mobile-Responsive Interface", desc: "The dashboard is being built to work just as well on a phone as on a laptop. Property managers shouldn't need to be at a desk to check what's going on." },
              { icon: <Zap />, title: "Automated Routine Tasks", desc: "We're building lightweight automation for repetitive jobs - things like flagging overdue rent, sending payment reminders, and updating maintenance status." }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 bg-[#F7F7F5] border border-gray-200 rounded-xl flex items-center justify-center text-[#0B1A3D]">
                  {React.cloneElement(item.icon, { size: 24 })}
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#0B1A3D] mb-2">{item.title}</h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="py-24 bg-[#0B1A3D]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden" whileInView="whileInView" variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
              Ready to fix your workflow?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-300 font-medium leading-relaxed">
              We're focused on building and talking to potential users right now. If you're interested in early access, let's have a conversation.
            </motion.p>
            <motion.div variants={fadeInUp} className="pt-4">
              <Link 
                to="/contact" 
                className="inline-flex justify-center items-center gap-2 bg-white text-[#0B1A3D] px-9 py-4 rounded-full text-[16px] font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-md"
              >
                Request Early Access
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Features;