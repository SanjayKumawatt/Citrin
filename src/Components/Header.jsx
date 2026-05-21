import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from "../assets/logo.png"


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Exact nav items from the new PDF
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'About', path: '/about' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#F7F7F5] border-b border-gray-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo - lowercase, plain weight */}
          <Link to="/" className="flex gap-1 items-center">
          <img src={logo} className='h-9' alt="" />
            <span className="font-normal text-2xl tracking-tight text-[#0B1A3D]">
              citrine
            </span>
          </Link>

          {/* Desktop Navigation with Middle Dot (·) separator */}
          <nav className="hidden lg:flex items-center">
            {navLinks.map((link, index) => (
              <React.Fragment key={link.name}>
                <Link 
                  to={link.path}
                  className="text-[15px] font-medium text-[#0B1A3D] hover:text-[#0066CC] transition-colors duration-200"
                >
                  {link.name}
                </Link>
                {/* Add separator except for the last item */}
                {index < navLinks.length - 1 && (
                  <span className="mx-4 text-gray-400 font-bold">·</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link 
              to="/contact" 
              className="bg-[#0B1A3D] text-white px-7 py-3 rounded-full text-[15px] font-medium hover:bg-[#1a2b5e] transition-colors duration-200 shadow-sm"
            >
              Request Early Access
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            className="lg:hidden p-2 text-[#0B1A3D] focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden absolute top-full left-0 w-full bg-[#F7F7F5] border-b border-gray-200 shadow-lg overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="block text-[16px] font-medium text-[#0B1A3D] hover:bg-gray-100/50 px-4 py-3.5 rounded-lg transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-5 px-4 pb-2">
                <Link 
                  to="/contact" 
                  className="flex justify-center w-full bg-[#0B1A3D] text-white py-3.5 rounded-full text-[15px] font-medium hover:bg-[#1a2b5e] transition-colors"
                >
                  Request Early Access
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;