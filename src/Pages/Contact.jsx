import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Clock, CheckCircle2, Info, Send, Building } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    portfolioSize: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulating API call/network request (1.5 seconds delay for realism)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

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
          className="max-w-3xl mx-auto space-y-4"
        >
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#0B1A3D]">
            Start a Conversation
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 font-medium leading-relaxed">
            We're in active development and always happy to hear from property managers, landlords, or anyone curious about what we're building.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. SPLIT LAYOUT: CONTEXT & FORM */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* LEFT COLUMN: Pre-notes & Contact Details */}
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="lg:col-span-5 space-y-12"
          >
            {/* Things to know (From Boss PDF) */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#0B1A3D] uppercase tracking-wide text-sm mb-4">A few things worth knowing</h2>
              
              <motion.div variants={fadeInUp} className="flex gap-4">
                <div className="flex-shrink-0 mt-1"><Info size={20} className="text-[#0066CC]" /></div>
                <div>
                  <h3 className="font-semibold text-[#0B1A3D] text-[16px] mb-1">We're pre-launch.</h3>
                  <p className="text-[14px] text-slate-600 font-medium leading-relaxed">The platform isn't live yet. If you're interested in early access or want to share feedback on what you'd need, that's exactly the kind of conversation we want to have.</p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex gap-4">
                <div className="flex-shrink-0 mt-1"><Info size={20} className="text-[#0066CC]" /></div>
                <div>
                  <h3 className="font-semibold text-[#0B1A3D] text-[16px] mb-1">Direct line to the team.</h3>
                  <p className="text-[14px] text-slate-600 font-medium leading-relaxed">Messages go straight to the people building the product - not a support queue or marketing inbox.</p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex gap-4">
                <div className="flex-shrink-0 mt-1"><Info size={20} className="text-slate-400" /></div>
                <div>
                  <h3 className="font-semibold text-[#0B1A3D] text-[16px] mb-1">What we're not looking for.</h3>
                  <p className="text-[14px] text-slate-600 font-medium leading-relaxed">Unsolicited vendor pitches or generic partnership proposals. We're focused on building and talking to potential users right now.</p>
                </div>
              </motion.div>
            </div>

            <hr className="border-gray-200" />

            {/* Contact Details (From Boss PDF) */}
            <div className="space-y-6">
              <motion.div variants={fadeInUp} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0"><Mail size={18} className="text-[#0B1A3D]" /></div>
                <div className="pt-2">
                  <div className="text-[15px] font-semibold text-[#0B1A3D] hover:text-[#0066CC] transition-colors">contact@manage-citrine.in</div>
                </div>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0"><Clock size={18} className="text-[#0B1A3D]" /></div>
                <div className="pt-2">
                  <p className="text-[15px] font-semibold text-[#0B1A3D]">We reply within one working day.</p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0"><MapPin size={18} className="text-[#0B1A3D]" /></div>
                <div className="pt-2">
                  <p className="text-[14px] font-medium text-slate-600 leading-relaxed max-w-[250px]">
                    Flat No S-2, Paras Regency, Nr Sai Service, Haveli, Curti, Ponda, South Goa, Goa – 403401, India
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: The Form & Success State */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[2rem] p-6 sm:p-10 border border-gray-200 shadow-lg relative overflow-hidden min-h-[600px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  // THE FORM
                  <motion.form 
                    key="contact-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ duration: 0.4 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="fullName" className="block text-[13px] font-semibold text-[#0B1A3D] uppercase tracking-wider">Full Name *</label>
                        <input 
                          type="text" id="fullName" name="fullName" required
                          value={formData.fullName} onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full bg-[#F7F7F5] border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] text-[#0B1A3D] focus:outline-none focus:ring-2 focus:ring-[#0B1A3D]/20 focus:border-[#0B1A3D] transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-[13px] font-semibold text-[#0B1A3D] uppercase tracking-wider">Email Address *</label>
                        <input 
                          type="email" id="email" name="email" required
                          value={formData.email} onChange={handleChange}
                          placeholder="name@company.in"
                          className="w-full bg-[#F7F7F5] border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] text-[#0B1A3D] focus:outline-none focus:ring-2 focus:ring-[#0B1A3D]/20 focus:border-[#0B1A3D] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="phone" className="block text-[13px] font-semibold text-[#0B1A3D] uppercase tracking-wider">Phone Number</label>
                        <input 
                          type="tel" id="phone" name="phone"
                          value={formData.phone} onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-[#F7F7F5] border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] text-[#0B1A3D] focus:outline-none focus:ring-2 focus:ring-[#0B1A3D]/20 focus:border-[#0B1A3D] transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="portfolioSize" className="block text-[13px] font-semibold text-[#0B1A3D] uppercase tracking-wider">Portfolio Size</label>
                        <select 
                          id="portfolioSize" name="portfolioSize"
                          value={formData.portfolioSize} onChange={handleChange}
                          className="w-full bg-[#F7F7F5] border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] text-[#0B1A3D] focus:outline-none focus:ring-2 focus:ring-[#0B1A3D]/20 focus:border-[#0B1A3D] transition-all appearance-none"
                        >
                          <option value="" disabled>Select unit count</option>
                          <option value="1-10">1-10 Units</option>
                          <option value="11-50">11-50 Units</option>
                          <option value="50+">50+ Units</option>
                          <option value="Just exploring">Just exploring</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="role" className="block text-[13px] font-semibold text-[#0B1A3D] uppercase tracking-wider">Your Role *</label>
                      <select 
                        id="role" name="role" required
                        value={formData.role} onChange={handleChange}
                        className="w-full bg-[#F7F7F5] border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] text-[#0B1A3D] focus:outline-none focus:ring-2 focus:ring-[#0B1A3D]/20 focus:border-[#0B1A3D] transition-all appearance-none"
                      >
                        <option value="" disabled>Select your role</option>
                        <option value="Independent Landlord">Independent Landlord</option>
                        <option value="Property Manager">Property Manager</option>
                        <option value="Commercial Portfolio Owner">Commercial Portfolio Owner</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-[13px] font-semibold text-[#0B1A3D] uppercase tracking-wider">Your Message *</label>
                      <textarea 
                        id="message" name="message" rows="4" required
                        value={formData.message} onChange={handleChange}
                        placeholder="Tell us about your property management setup and what you're looking for..."
                        className="w-full bg-[#F7F7F5] border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] text-[#0B1A3D] focus:outline-none focus:ring-2 focus:ring-[#0B1A3D]/20 focus:border-[#0B1A3D] transition-all resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit" disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-[#0B1A3D] text-white px-8 py-4 rounded-xl text-[16px] font-semibold hover:bg-[#1a2b5e] transition-colors duration-200 shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                          Processing...
                        </span>
                      ) : (
                        <>Send Message <Send size={18} /></>
                      )}
                    </button>
                  </motion.form>

                ) : (
                  
                  // MODERN SUCCESS STATE (Replaces Form inline)
                  <motion.div 
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    className="flex flex-col items-center text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 border border-green-100">
                      <CheckCircle2 size={40} className="text-green-500" />
                    </div>
                    <h3 className="text-3xl font-semibold text-[#0B1A3D] mb-4">Message Received</h3>
                    <p className="text-[16px] text-slate-600 font-medium max-w-md mx-auto leading-relaxed mb-8">
                      Thank you for reaching out. Your message has been sent directly to our core development team. We will respond to <span className="font-semibold text-[#0B1A3D]">{formData.email}</span> within one working day.
                    </p>
                    <button 
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ fullName: '', email: '', phone: '', role: '', portfolioSize: '', message: '' });
                      }}
                      className="text-[#0066CC] font-semibold hover:text-[#0B1A3D] transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;