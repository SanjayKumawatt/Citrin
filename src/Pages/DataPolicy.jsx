import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Globe, MapPin, Building2 } from 'lucide-react';

const PrivacyPolicy = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="w-full bg-[#F7F7F5] min-h-screen pt-24 pb-24">
      
      {/* 1. PAGE HEADER */}
      <section className="px-4 sm:px-6 lg:px-8 pt-16 pb-12 max-w-[1400px] mx-auto text-center">
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="max-w-3xl mx-auto space-y-6"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white border border-gray-200 shadow-sm mb-2 text-[#0B1A3D]">
            <ShieldCheck size={32} />
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#0B1A3D]">
            Privacy & Data Policy
          </motion.h1>
          
        </motion.div>
      </section>

      {/* 2. POLICY CONTENT CARD */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-[900px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-[2rem] p-8 sm:p-12 md:p-16 border border-gray-200 shadow-sm space-y-12"
        >
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#0B1A3D] tracking-tight">What This Page Covers</h2>
            <p className="text-[16px] text-slate-700 leading-relaxed font-medium">
              This page explains how Citrine Management Private Limited handles the information you share with us through our website at manage-citrine.in. We're in pre-launch development, so our data processing is limited to contact enquiries at this stage.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#0B1A3D] tracking-tight">What We Collect</h2>
            <p className="text-[16px] text-slate-700 leading-relaxed font-medium">
              We only collect information you choose to give us - typically your name, email address, and the message you send through our contact form. We don't run background tracking, advertising cookies, or third-party analytics on this website.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#0B1A3D] tracking-tight">How We Use It</h2>
            <p className="text-[16px] text-slate-700 leading-relaxed font-medium">
              We use your contact details to respond to your enquiry and, if you've expressed interest in early access, to follow up when the platform is ready. We don't sell your information or share it with external parties.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#0B1A3D] tracking-tight">Your Rights</h2>
            <p className="text-[16px] text-slate-700 leading-relaxed font-medium">
              You can ask us to show you what information we hold about you, correct anything that's wrong, or delete it entirely. Just email us at <a href="mailto:contact@manage-citrine.in" className="text-[#0066CC] hover:underline">contact@manage-citrine.in</a> and we'll handle it within 30 days.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#0B1A3D] tracking-tight">Security</h2>
            <p className="text-[16px] text-slate-700 leading-relaxed font-medium">
              We take reasonable precautions to protect the information we receive. As the platform develops, we'll apply appropriate security measures to all stored data before opening it to users.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#0B1A3D] tracking-tight">Jurisdiction</h2>
            <p className="text-[16px] text-slate-700 leading-relaxed font-medium">
              Any disputes related to this website or our data practices are governed by the courts in Ponda, South Goa, Goa, India.
            </p>
          </div>

          {/* 3. FOOTNOTE / REGISTERED INFO */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F7F5] flex items-center justify-center text-[#0B1A3D]">
                  <Building2 size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Registered Entity</p>
                  <p className="text-[14px] font-semibold text-[#0B1A3D]">Citrine Management Private Limited</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F7F5] flex items-center justify-center text-[#0B1A3D]">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Jurisdiction</p>
                  <p className="text-[14px] font-semibold text-[#0B1A3D]">Ponda, South Goa, India</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F7F5] flex items-center justify-center text-[#0B1A3D]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Contact</p>
                  <a href="mailto:contact@manage-citrine.in" className="text-[14px] font-semibold text-[#0066CC] hover:underline">contact@manage-citrine.in</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F7F5] flex items-center justify-center text-[#0B1A3D]">
                  <Globe size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Website</p>
                  <p className="text-[14px] font-semibold text-[#0B1A3D]">manage-citrine.in</p>
                </div>
              </div>

            </div>
          </div>

        </motion.div>
      </section>

    </div>
  );
};

export default PrivacyPolicy;