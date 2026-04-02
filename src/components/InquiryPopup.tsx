import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export const InquiryPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem('hasSeenInquiry');
      if (!hasSeen) {
        setIsVisible(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const inquiryId = uuidv4();
    
    // 1. Local DB
    await fetch(`${import.meta.env.VITE_API_URL}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: inquiryId, ...formData })
    });

    // 2. Email Notification via Web3Forms (Direct)
    const web3Data = {
      access_key: "a50fb3f6-7b2c-471a-856c-4d0e87564b8a",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: `Inquiry: ${formData.message}`,
      subject: "New Inquiry from ZYVARA CARE",
      from_name: "ZYVARA CARE Inquiry"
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
      console.log('Web3Forms Response:', result);
    } catch (err) {
      console.error('Web3Forms Fetch Error:', err);
    }

    setStatus('success');
    localStorage.setItem('hasSeenInquiry', 'true');
    setTimeout(() => setIsVisible(false), 2000);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsVisible(false)}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-[#00B5AD]" />
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1B2B4B]">How can we help you?</h2>
              <p className="text-slate-500 mt-2">Leave your details and our medical coordinator will call you back within 15 minutes.</p>
            </div>

            {status === 'success' ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="text-emerald-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Thank You!</h3>
                <p className="text-slate-500">We've received your inquiry.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone"
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <textarea
                  required
                  placeholder="How can we assist you today?"
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] min-h-[100px]"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
                <button
                  disabled={status === 'loading'}
                  type="submit"
                  className="w-full bg-[#00B5AD] text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-[#00B5AD]/20 hover:bg-[#009e97] transition-all disabled:opacity-50"
                >
                  {status === 'loading' ? 'Sending...' : 'Request Callback'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
