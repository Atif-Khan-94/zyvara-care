import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Stethoscope, Menu, X, User } from 'lucide-react';

export const Navbar = ({ scrolled }: { scrolled: boolean }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* News Ticker / Announcement Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-[#1B2B4B] text-white py-2 overflow-hidden h-10 flex items-center">
        <div className="whitespace-nowrap animate-marquee flex items-center gap-10">
          <span className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-[#00B5AD] rounded-full animate-pulse" />
            We are hiring doctors for our team. Scroll down to the footer and go to Careers.
          </span>
          <span className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-[#00B5AD] rounded-full animate-pulse" />
            We are hiring doctors for our team. Scroll down to the footer and go to Careers.
          </span>
          <span className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-[#00B5AD] rounded-full animate-pulse" />
            We are hiring doctors for our team. Scroll down to the footer and go to Careers.
          </span>
        </div>
      </div>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-10 left-0 right-0 z-50 transition-all duration-300 bg-white shadow-md py-3`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <div className="h-12 md:h-14 flex items-center justify-start">
              <img 
                src="./logo.png" 
                alt="Zyvara Care Logo" 
                className="h-full w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-[#00B5AD] transition-colors relative group ${
                  location.pathname === link.path ? 'text-[#00B5AD]' : ''
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00B5AD] transition-all group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`} />
              </Link>
            ))}
            <div className="flex items-center gap-4 ml-4">
              <Link to="/my-bookings" className="text-slate-600 hover:text-[#00B5AD] transition-colors flex items-center gap-2">
                <User className="w-4 h-4" /> My Bookings
              </Link>
              <Link to="/booking" className="bg-[#00B5AD] text-white px-7 py-3 rounded-xl hover:bg-[#009e97] transition-all shadow-xl shadow-[#00B5AD]/30 font-bold flex items-center gap-2">
                Book Appointment
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-xl"
            >
              <div className="p-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block text-lg font-medium text-slate-600 hover:text-[#00B5AD]"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 flex flex-col gap-3">
                  <Link to="/my-bookings" onClick={() => setIsOpen(false)} className="text-center py-3 text-slate-600 font-bold border border-slate-200 rounded-2xl flex items-center justify-center gap-2">
                    <User className="w-5 h-5" /> My Bookings
                  </Link>
                  <Link to="/booking" onClick={() => setIsOpen(false)} className="text-center py-4 bg-[#00B5AD] text-white rounded-2xl font-bold shadow-lg shadow-[#00B5AD]/20">Book Now</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};