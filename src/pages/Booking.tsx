import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { Calendar, Clock, MapPin, User, Phone, Mail, ChevronRight, ShieldCheck, Activity, CreditCard } from 'lucide-react';

const SERVICES = [
  { id: 'doctor_home', name: 'Doctor at Home', price: 1499, description: 'Verified • Experienced • 30m Consults' },
  { id: 'specialist_home', name: 'Specialist at Home', price: 2499, description: 'Orthopaedic • Pediatric • Internal Medicine' },
  { id: 'nurse_home', name: 'Nurse at Home', price: 799, description: 'Injections • IV • Dressing • Catheter', isStartingPrice: true },
  { id: 'vaccination', name: 'Vaccination', price: 849, description: 'Flu Shot • Rabies • Tetanus • Pneumonia', isStartingPrice: true },
  { id: 'ecg_home', name: 'ECG at Home', price: 1799, description: 'Hospital-Grade Setup • Accurate Reports' },
  { id: 'lab_tests', name: 'Lab Tests at Home', price: 199, description: 'HbA1c • Lipid • LFT • KFT • CBC & more', isStartingPrice: true },
];

export const Booking = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    patient_name: '',
    patient_email: '',
    patient_phone: '',
    patient_address: '',
    service_type: 'doctor_home',
    scheduled_at: ''
  });

  useEffect(() => {
    const serviceId = searchParams.get('service');
    if (serviceId && SERVICES.find(s => s.id === serviceId)) {
      setFormData(prev => ({ ...prev, service_type: serviceId }));
    }
  }, [searchParams]);

  const selectedService = SERVICES.find(s => s.id === formData.service_type) || SERVICES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const bookingId = uuidv4();
    let patientId = localStorage.getItem('zyvara_device_id');

    if (!patientId) {
      patientId = 'device_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('zyvara_device_id', patientId);
    }

    try {
      // 1. Save to local DB
      await fetch(`${import.meta.env.VITE_API_URL}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: bookingId,
          patient_id: patientId,
          service_type: selectedService.name,
          price: selectedService.price,
          patient_name: formData.patient_name,
          patient_email: formData.patient_email,
          patient_phone: formData.patient_phone,
          patient_address: formData.patient_address,
          scheduled_at: formData.scheduled_at
        })
      });

      // 2. Email Notification via Web3Forms (Direct)
      const web3Data = {
        access_key: "a50fb3f6-7b2c-471a-856c-4d0e87564b8a",
        name: formData.patient_name,
        email: formData.patient_email,
        phone: formData.patient_phone,
        message: `New Booking: ${selectedService.name} (₹${selectedService.price}) at ${formData.patient_address} on ${formData.scheduled_at}`,
        subject: "New Appointment Request - ZYVARA CARE",
        from_name: "ZYVARA CARE Booking"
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

      navigate('/my-bookings');
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-48 pb-32 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Book a Visit</h4>
          <h1 className="text-5xl md:text-7xl font-black text-[#1B2B4B] leading-tight mb-6">
            Expert Care, <span className="text-[#00B5AD]">Right at Home.</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Fill out the form below to schedule a professional medical visit. Our coordinator will contact you within 15 minutes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl shadow-slate-200/50 border border-slate-100 mb-20"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-lg"
                    value={formData.patient_name}
                    onChange={e => setFormData({...formData, patient_name: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                  <input
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-lg"
                    value={formData.patient_phone}
                    onChange={e => setFormData({...formData, patient_phone: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                <input
                  required
                  type="email"
                  placeholder="john@example.com"
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-lg"
                  value={formData.patient_email}
                  onChange={e => setFormData({...formData, patient_email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-2">Service Type</label>
                <div className="relative">
                  <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5 rotate-90" />
                  <select
                    className="w-full px-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none appearance-none cursor-pointer font-bold text-slate-700 text-lg"
                    value={formData.service_type}
                    onChange={e => setFormData({...formData, service_type: e.target.value})}
                  >
                    {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                {selectedService && (
                  <div className="mt-4 p-6 bg-[#00B5AD]/5 rounded-2xl border border-[#00B5AD]/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-[#00B5AD] uppercase tracking-widest mb-1">Selected Plan Price</p>
                      <p className="text-2xl font-black text-[#1B2B4B]">
                        {selectedService.isStartingPrice ? 'Starts at ' : ''}₹{selectedService.price}
                      </p>
                    </div>
                    <CreditCard className="w-8 h-8 text-[#00B5AD] opacity-20" />
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-2">Preferred Date</label>
                <div className="relative">
                  <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                  <input
                    required
                    type="date"
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-lg"
                    value={formData.scheduled_at}
                    onChange={e => setFormData({...formData, scheduled_at: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-2">Home Address</label>
              <div className="relative">
                <MapPin className="absolute left-5 top-10 text-slate-300 w-5 h-5" />
                <textarea
                  required
                  placeholder="Street, Building, Flat No., Landmark"
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all min-h-[140px] text-lg"
                  value={formData.patient_address}
                  onChange={e => setFormData({...formData, patient_address: e.target.value})}
                />
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-[#00B5AD] text-white py-7 rounded-[2rem] font-black text-2xl shadow-2xl shadow-[#00B5AD]/30 hover:bg-[#009e97] transition-all flex items-center justify-center gap-4 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Confirm Booking'}
              {!loading && <ArrowRight className="w-8 h-8" />}
            </button>

            <p className="text-center text-slate-400 text-sm font-bold uppercase tracking-widest">
              By booking, you agree to our Terms of Service.
            </p>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-12"
        >
          {[
            { icon: ShieldCheck, title: "Verified Professionals", desc: "All our doctors and nurses are background-verified and licensed." },
            { icon: Clock, title: "Sub-30 Min Dispatch", desc: "Rapid response times for urgent medical needs in pilot zones." },
            { icon: Activity, title: "Digital Health Records", desc: "Automated results and history tracked in your secure dashboard." }
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6">
                <item.icon className="text-[#00B5AD] w-8 h-8" />
              </div>
              <h4 className="font-bold text-[#1B2B4B] text-xl mb-3">{item.title}</h4>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
