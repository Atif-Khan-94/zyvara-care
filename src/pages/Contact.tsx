import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';

export const Contact = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name')?.toString().toLowerCase();
    const email = formData.get('email')?.toString().toLowerCase();
    const message = formData.get('message')?.toString().toLowerCase();
    const subject = formData.get('subject')?.toString();

    // Secret Admin Access Logic
    if (name === 'anas khan' && email === 'anas@gmail.com' && message === 'admin' && subject === 'General Inquiry') {
      navigate('/admin');
      return;
    }
    
    // Email Notification via Web3Forms (Direct)
    const web3Data = {
      access_key: "a50fb3f6-7b2c-471a-856c-4d0e87564b8a",
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
      from_name: "ZYVARA CARE Contact"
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
      
      if (result.success) {
        // Also save to our backend/MongoDB
        try {
          await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: `inq_${Date.now()}`,
              name: formData.get('name'),
              email: formData.get('email'),
              phone: formData.get('phone') || '',
              message: formData.get('message')
            })
          });
        } catch (backendErr) {
          console.error('Failed to save to backend, but email was sent:', backendErr);
        }
        
        setSubmitted(true);
      } else {
        console.error('Web3Forms Error:', result.message);
        alert('Failed to send message: ' + result.message);
      }
    } catch (err) {
      console.error('Web3Forms Fetch Error:', err);
      alert('An error occurred while sending the message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-48 pb-32 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Get in Touch</h4>
            <h1 className="text-5xl md:text-7xl font-black text-[#1B2B4B] leading-tight mb-8">
              We're Here <br />
              <span className="text-[#00B5AD]">to Help You.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-12">
              Have questions about our home visit services? Our team is available 24/7 to assist you with bookings and medical inquiries.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { icon: Phone, title: "Call Us", detail: "+91 89297 64006", sub: "24/7 Emergency Line" },
                { icon: Mail, title: "Email Us", detail: "info@zyvaracare.in", sub: "General Inquiries" },
                { icon: MapPin, title: "Visit Us", detail: "Cyber City, Phase II", sub: "Gurugram, Haryana" },
                { icon: Clock, title: "Working Hours", detail: "24 Hours / 7 Days", sub: "Including Holidays" }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00B5AD] transition-colors">
                    <item.icon className="text-[#00B5AD] w-6 h-6 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="font-bold text-[#1B2B4B] mb-1">{item.title}</h4>
                  <p className="text-[#00B5AD] font-black text-sm mb-1">{item.detail}</p>
                  <p className="text-slate-400 text-xs font-medium">{item.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[3rem] p-10 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden"
          >
            {submitted ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Send className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-black text-[#1B2B4B] mb-4">Message Sent!</h2>
                <p className="text-slate-500 mb-8">Thank you for reaching out. Our team will contact you within the next 30 minutes.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-[#00B5AD] font-black uppercase tracking-widest text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                    <input required name="name" type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Email Address</label>
                    <input required name="email" type="email" placeholder="john@example.com" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Subject</label>
                  <select name="subject" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none appearance-none cursor-pointer font-medium text-slate-700">
                    <option>General Inquiry</option>
                    <option>Booking Support</option>
                    <option>Medical Question</option>
                    <option>Partnership</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Your Message</label>
                  <textarea required name="message" placeholder="How can we help you today?" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all min-h-[180px]" />
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="w-full bg-[#1B2B4B] text-white py-6 rounded-[1.5rem] font-black text-xl shadow-2xl shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                  {!loading && <Send className="w-6 h-6" />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
