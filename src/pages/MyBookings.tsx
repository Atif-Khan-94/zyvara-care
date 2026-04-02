import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle2, User, Phone, MapPin, Calendar, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { Appointment } from '../types';

export const MyBookings = () => {
  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = () => {
    const patientId = localStorage.getItem('zyvara_device_id') || 'guest';
    fetch(`${import.meta.env.VITE_API_URL}/api/my-bookings/${patientId}`)
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBookings();

    const handleNotification = (e: any) => {
      if (e.detail.type === 'doctor_assigned' || e.detail.type === 'doctor_arrived') {
        fetchBookings();
      }
    };

    window.addEventListener('app_notification', handleNotification);
    return () => window.removeEventListener('app_notification', handleNotification);
  }, []);

  if (loading) return <div className="pt-48 text-center font-bold text-[#1B2B4B]">Retrieving your medical records...</div>;

  return (
    <div className="pt-48 pb-32 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Patient Dashboard</h4>
            <h1 className="text-5xl md:text-6xl font-black text-[#1B2B4B] leading-tight">
              Your <span className="text-[#00B5AD]">Bookings.</span>
            </h1>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Active Status</p>
              <p className="font-bold text-[#1B2B4B]">{bookings.filter(b => b.status !== 'completed').length} Pending Visits</p>
            </div>
          </div>
        </div>

        {bookings.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[4rem] p-20 text-center shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
              <Calendar className="w-10 h-10 text-slate-300" />
            </div>
            <h2 className="text-3xl font-black text-[#1B2B4B] mb-4">No Bookings Yet</h2>
            <p className="text-slate-500 mb-10 max-w-md mx-auto">You haven't scheduled any home visits yet. Expert medical care is just a few clicks away.</p>
            <a href="/booking" className="inline-flex items-center gap-3 bg-[#00B5AD] text-white px-10 py-5 rounded-2xl font-black text-lg shadow-xl shadow-[#00B5AD]/20 hover:bg-[#009e97] transition-all">
              Book Your First Visit <ArrowRight className="w-6 h-6" />
            </a>
          </motion.div>
        ) : (
          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {bookings.map((booking, i) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
                >
                  <div className="flex flex-col lg:flex-row justify-between gap-10">
                    <div className="flex-1 space-y-8">
                        <div className="flex items-center gap-4">
                          <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${
                            booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                            booking.status === 'assigned' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {booking.status}
                          </span>
                          <h3 className="text-2xl font-black text-[#1B2B4B]">{booking.service_type}</h3>
                          {booking.price && (
                            <span className="ml-auto text-2xl font-black text-[#00B5AD]">₹{booking.price}</span>
                          )}
                        </div>

                      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                            <Calendar className="w-5 h-5 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Scheduled For</p>
                            <p className="font-bold text-[#1B2B4B]">{booking.scheduled_at || 'Pending'}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                            <MapPin className="w-5 h-5 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Location</p>
                            <p className="font-bold text-[#1B2B4B] line-clamp-1">{booking.patient_address}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                            <Clock className="w-5 h-5 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Booked On</p>
                            <p className="font-bold text-[#1B2B4B]">{new Date(booking.created_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>

                      {booking.status === 'assigned' && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-[#00B5AD]/5 p-8 rounded-[2rem] border border-[#00B5AD]/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
                        >
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#00B5AD] shadow-sm">
                              <User className="w-8 h-8" />
                            </div>
                            <div>
                              <p className="text-[10px] text-[#00B5AD] font-black uppercase tracking-widest mb-1">Assigned Practitioner</p>
                              <h4 className="text-xl font-black text-[#1B2B4B]">{booking.doctor_name}</h4>
                              <p className="text-sm text-slate-500 font-medium">ETA: {booking.doctor_eta}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <a href={`tel:${booking.doctor_contact}`} className="bg-white text-[#1B2B4B] px-6 py-3 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
                              <Phone className="w-4 h-4" /> Call Doctor
                            </a>
                            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                              <CheckCircle2 className="w-5 h-5" /> On the way
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};
