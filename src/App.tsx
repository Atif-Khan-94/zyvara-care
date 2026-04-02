import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Booking } from './pages/Booking';
import { MyBookings } from './pages/MyBookings';
import { Admin } from './pages/Admin';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Specialties } from './pages/Specialties';
import { InquiryPopup } from './components/InquiryPopup';
import { WhatsAppButton } from './components/WhatsAppButton';
import { NotificationProvider } from './components/NotificationProvider';
import { FileUp, Briefcase, Mail, Phone, MapPin, X, ArrowRight } from 'lucide-react';

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="pt-48 pb-20 px-6 text-center">
    <h1 className="text-5xl font-black text-[#1B2B4B]">{title}</h1>
    <p className="text-slate-500 mt-6 max-w-lg mx-auto text-lg">
      This is a placeholder for the {title.toLowerCase()} page. ZYVARA CARE is expanding rapidly to serve your healthcare needs.
    </p>
  </div>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showCareers, setShowCareers] = useState(false);
  const [careerForm, setCareerForm] = useState({ name: '', phone: '', cv: '', linkedin: '' });
  const [careerLoading, setCareerLoading] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const location = useLocation();

  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCareerLoading(true);
    
    const web3Data = {
      access_key: "a50fb3f6-7b2c-471a-856c-4d0e87564b8a",
      subject: "New Career Application - ZYVARA CARE",
      from_name: "ZYVARA CARE Careers",
      name: careerForm.name,
      phone: careerForm.phone,
      message: `Name: ${careerForm.name}\nPhone: ${careerForm.phone}\nCV Link: ${careerForm.cv}\nLinkedIn: ${careerForm.linkedin}`
    };
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(web3Data)
      });
      const result = await response.json();
      if (result.success) {
        console.log('Application submitted successfully!');
        setShowCareers(false);
        setCareerForm({ name: '', phone: '', cv: '', linkedin: '' });
      } else {
        console.error('Web3Forms Career Error:', result.message);
      }
    } catch (err) {
      console.error('Career submission error:', err);
    } finally {
      setCareerLoading(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterLoading(true);

    const web3Data = {
      access_key: "a50fb3f6-7b2c-471a-856c-4d0e87564b8a",
      subject: "New Newsletter Subscription",
      from_name: "ZYVARA CARE Newsletter",
      email: newsletterEmail,
      message: `New subscriber: ${newsletterEmail}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(web3Data)
      });
      const result = await response.json();
      if (result.success) {
        console.log('Subscribed successfully!');
        setNewsletterEmail('');
      } else {
        console.error('Web3Forms Newsletter Error:', result.message);
      }
    } catch (err) {
      console.error('Newsletter error:', err);
    } finally {
      setNewsletterLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <NotificationProvider>
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-[#00B5AD]/20 selection:text-[#00B5AD]">
        <Navbar scrolled={scrolled} />
        <InquiryPopup />
        <WhatsAppButton />

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/specialties" element={<Specialties />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/login" element={<PlaceholderPage title="Login" />} />
              <Route path="/signup" element={<PlaceholderPage title="Sign Up" />} />
            </Routes>
          </motion.div>
        </AnimatePresence>

        <footer className="pt-32 pb-10 bg-[#1B2B4B] text-white px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 relative z-10">
            <div className="col-span-2">
              <div className="flex items-center mb-8">
                <div className="h-14 md:h-16 flex items-center justify-start">
                  <img 
                    src="/logo-white.png" 
                    alt="Zyvara Care Logo" 
                    className="h-full w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <p className="text-slate-400 max-w-sm leading-relaxed text-lg">
                Bridging the gap between the stethoscope and the sofa. Premium home-visit medical care scaling across India.
              </p>
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-4 text-slate-400">
                  <Mail className="w-5 h-5 text-[#00B5AD]" /> info@zyvaracare.in
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                  <Phone className="w-5 h-5 text-[#00B5AD]" /> +91 8929764006
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                  <MapPin className="w-5 h-5 text-[#00B5AD]" /> Delhi NCR, India
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-xl mb-8">Quick Links</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="/" className="hover:text-[#00B5AD] transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-[#00B5AD] transition-colors">About Us</a></li>
                <li><a href="/blog" className="hover:text-[#00B5AD] transition-colors">Medical Blog</a></li>
                <li><a href="/booking" className="hover:text-[#00B5AD] transition-colors">Book a Visit</a></li>
                <li>
                  <button 
                    onClick={() => setShowCareers(true)}
                    className="text-[#00B5AD] font-bold hover:underline"
                  >
                    Careers (Hiring Doctors)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-8">Newsletter</h4>
              <p className="text-slate-400 mb-6 text-sm">Get the latest health tips and updates.</p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full focus:ring-2 focus:ring-[#00B5AD] outline-none"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button 
                  type="submit"
                  disabled={newsletterLoading}
                  className="bg-[#00B5AD] p-3 rounded-xl hover:bg-[#009e97] transition-colors disabled:opacity-50"
                >
                  {newsletterLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <ArrowRight className="w-5 h-5" />}
                </button>
              </form>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs uppercase tracking-widest font-bold">
            <p>© 2026 ZYVARA CARE. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </footer>

        {/* Careers Modal */}
        <AnimatePresence>
          {showCareers && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                onClick={() => setShowCareers(false)}
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-[#00B5AD]" />
                <button 
                  onClick={() => setShowCareers(false)}
                  className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>

                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-black text-[#1B2B4B]">Join Our Network</h2>
                  <p className="text-slate-500 mt-2 text-sm">We are looking for verified doctors and ICU-trained nurses.</p>
                </div>

                <form onSubmit={handleCareerSubmit} className="space-y-6">
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold text-[#1B2B4B] mb-3 flex items-center gap-2 text-sm">
                      <Briefcase className="w-4 h-4 text-[#00B5AD]" /> Current Requirements
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-600 font-medium">
                      <li className="flex items-center gap-2">• General Physicians (MBBS/MD)</li>
                      <li className="flex items-center gap-2">• Registered Nurses (GNM/B.Sc)</li>
                      <li className="flex items-center gap-2">• Certified Physiotherapists</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="John Doe" 
                          className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-sm"
                          value={careerForm.name}
                          onChange={(e) => setCareerForm({...careerForm, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Phone Number</label>
                        <input 
                          required
                          type="tel" 
                          placeholder="+91 98765 43210" 
                          className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-sm"
                          value={careerForm.phone}
                          onChange={(e) => setCareerForm({...careerForm, phone: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Google Drive CV Link</label>
                      <input 
                        required
                        type="url" 
                        placeholder="https://drive.google.com/..." 
                        className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-sm"
                        value={careerForm.cv}
                        onChange={(e) => setCareerForm({...careerForm, cv: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">LinkedIn Profile Link (Optional)</label>
                      <input 
                        type="url" 
                        placeholder="https://linkedin.com/in/..." 
                        className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-sm"
                        value={careerForm.linkedin}
                        onChange={(e) => setCareerForm({...careerForm, linkedin: e.target.value})}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={careerLoading}
                    className="w-full bg-[#1B2B4B] text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 disabled:opacity-50"
                  >
                    {careerLoading ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </NotificationProvider>
  );
}
