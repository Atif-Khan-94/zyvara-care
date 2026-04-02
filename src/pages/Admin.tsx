import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Check, User, Phone, Clock, ArrowRight, ShieldCheck, Plus, Trash2, FileText, Briefcase, LayoutDashboard, X, MapPin } from 'lucide-react';
import { Appointment, Blog, Career, Inquiry, Doctor } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const Admin = () => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'blogs' | 'careers' | 'inquiries' | 'doctors'>('bookings');
  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [careers, setCareers] = useState<Career[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [doctorInfo, setDoctorInfo] = useState({ name: '', contact: '', eta: '15 mins' });

  // Blog Form
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [newBlog, setNewBlog] = useState({ title: '', excerpt: '', content: '', image_url: '' });

  // Career Form
  const [showCareerForm, setShowCareerForm] = useState(false);
  const [newCareer, setNewCareer] = useState({ title: '', requirements: '' });

  // Doctor Form
  const [showDoctorForm, setShowDoctorForm] = useState(false);
  const [newDoctor, setNewDoctor] = useState({ name: '', specialty: '', photo_url: '' });

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // Poll less frequently now that we have real-time

    const handleNotification = (e: any) => {
      if (e.detail.type === 'new_booking') {
        fetchData();
      }
    };

    window.addEventListener('app_notification', handleNotification);
    return () => {
      clearInterval(interval);
      window.removeEventListener('app_notification', handleNotification);
    };
  }, []);

  const fetchData = async () => {
    try {
      const [bRes, blRes, cRes, iRes, dRes] = await Promise.all([
        fetch('/api/admin/bookings'),
        fetch('/api/blogs'),
        fetch('/api/careers'),
        fetch('/api/admin/inquiries'),
        fetch('/api/doctors')
      ]);
      setBookings(await bRes.json());
      setBlogs(await blRes.json());
      setCareers(await cRes.json());
      setInquiries(await iRes.json());
      setDoctors(await dRes.json());
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningId) return;

    const booking = bookings.find(b => b.id === assigningId);
    if (!booking) return;

    await fetch('/api/admin/assign-doctor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: assigningId, ...doctorInfo })
    });

    // WhatsApp Integration
    const message = `Hello ${booking.patient_name}, this is ZYVARA CARE. We have assigned ${doctorInfo.name} for your ${booking.service_type} visit.\n\nDoctor Contact: ${doctorInfo.contact}\nEstimated Arrival: ${doctorInfo.eta}\n\nOur professional is on the way!`;
    const encodedMessage = encodeURIComponent(message);
    // Clean phone number (remove non-digits)
    const cleanPhone = booking.patient_phone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');

    setAssigningId(null);
    fetchData();
  };

  const handleArrived = async (id: string) => {
    await fetch('/api/admin/mark-arrived', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchData();
  };

  const handleComplete = async (id: string) => {
    await fetch('/api/admin/complete-booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchData();
  };

  const handleAddBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: uuidv4(), ...newBlog })
    });
    setShowBlogForm(false);
    setNewBlog({ title: '', excerpt: '', content: '', image_url: '' });
    fetchData();
  };

  const handleDeleteBlog = async (id: string) => {
    await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleAddCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/careers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: uuidv4(), ...newCareer })
    });
    setShowCareerForm(false);
    setNewCareer({ title: '', requirements: '' });
    fetchData();
  };

  const handleDeleteCareer = async (id: string) => {
    await fetch(`/api/careers/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/doctors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: uuidv4(), ...newDoctor })
    });
    setShowDoctorForm(false);
    setNewDoctor({ name: '', specialty: '', photo_url: '' });
    fetchData();
  };

  const handleDeleteDoctor = async (id: string) => {
    await fetch(`/api/doctors/${id}`, { method: 'DELETE' });
    fetchData();
  };

  if (loading) return <div className="pt-48 text-center font-bold text-[#1B2B4B]">Loading Admin Dashboard...</div>;

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-[#1B2B4B]">Admin Dashboard</h1>
            <p className="text-slate-500 mt-2">Manage appointments, content, and inquiries.</p>
          </div>
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
            {[
              { id: 'bookings', label: 'Bookings', icon: LayoutDashboard },
              { id: 'doctors', label: 'Doctors', icon: User },
              { id: 'blogs', label: 'Blog', icon: FileText },
              { id: 'careers', label: 'Careers', icon: Briefcase },
              { id: 'inquiries', label: 'Inquiries', icon: Bell }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id ? 'bg-[#00B5AD] text-white shadow-lg shadow-[#00B5AD]/20' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'bookings' && (
            <motion.div key="bookings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              {bookings.map((booking) => (
                <div key={booking.id} className={`bg-white p-8 rounded-[2.5rem] shadow-sm border ${booking.is_new ? 'border-[#00B5AD] bg-[#00B5AD]/5' : 'border-slate-100'} flex flex-col md:flex-row justify-between items-start md:items-center gap-6`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold text-[#1B2B4B]">{booking.patient_name}</h3>
                      <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                        booking.status === 'assigned' ? 'bg-blue-100 text-blue-700' : 
                        booking.status === 'arrived' ? 'bg-indigo-100 text-indigo-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {booking.status}
                      </span>
                      {booking.is_new && <span className="bg-[#00B5AD] text-white px-3 py-1 rounded-full text-[10px] font-bold animate-pulse">NEW</span>}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-slate-500">
                      <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> {booking.service_type}</div>
                      <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> {booking.patient_phone}</div>
                      <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {booking.scheduled_at}</div>
                      <div className="flex items-center gap-2"><ArrowRight className="w-4 h-4" /> {booking.patient_address}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {booking.status === 'pending' && (
                      <button onClick={() => {
                        setDoctorInfo({ name: '', contact: '', eta: '15 mins' });
                        setAssigningId(booking.id);
                      }} className="bg-[#1B2B4B] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all">
                        Assign Doctor
                      </button>
                    )}
                    {booking.status === 'assigned' && (
                      <>
                        <button onClick={() => {
                          setDoctorInfo({ name: booking.doctor_name || '', contact: booking.doctor_contact || '', eta: booking.doctor_eta || '15 mins' });
                          setAssigningId(booking.id);
                        }} className="bg-amber-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-amber-600 transition-all">
                          Reassign
                        </button>
                        <button onClick={() => handleArrived(booking.id)} className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all flex items-center gap-2">
                          <MapPin className="w-4 h-4" /> Mark Arrived
                        </button>
                      </>
                    )}
                    {(booking.status === 'assigned' || booking.status === 'arrived') && (
                      <button onClick={() => handleComplete(booking.id)} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all flex items-center gap-2">
                        <Check className="w-4 h-4" /> Complete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'blogs' && (
            <motion.div key="blogs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#1B2B4B]">Manage Blog Articles</h2>
                <button onClick={() => setShowBlogForm(true)} className="bg-[#00B5AD] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Add Article
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {blogs.map(blog => (
                  <div key={blog.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 group">
                    <div className="h-48 relative">
                      <img src={blog.image_url} alt="" className="w-full h-full object-cover" />
                      <button onClick={() => handleDeleteBlog(blog.id)} className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-8">
                      <h3 className="font-bold text-[#1B2B4B] mb-2">{blog.title}</h3>
                      <p className="text-sm text-slate-500 line-clamp-2">{blog.excerpt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'careers' && (
            <motion.div key="careers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#1B2B4B]">Manage Career Listings</h2>
                <button onClick={() => setShowCareerForm(true)} className="bg-[#00B5AD] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Add Requirement
                </button>
              </div>
              <div className="space-y-4">
                {careers.map(career => (
                  <div key={career.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-[#1B2B4B]">{career.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{career.requirements}</p>
                    </div>
                    <button onClick={() => handleDeleteCareer(career.id)} className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'inquiries' && (
            <motion.div key="inquiries" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {inquiries.map(inq => (
                <div key={inq.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-[#1B2B4B]">{inq.name}</h3>
                      <p className="text-sm text-slate-500">{inq.email} • {inq.phone}</p>
                    </div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{new Date(inq.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-slate-600 bg-slate-50 p-6 rounded-2xl border border-slate-100 italic">"{inq.message}"</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'doctors' && (
            <motion.div key="doctors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#1B2B4B]">Manage Doctor Profiles</h2>
                <button onClick={() => setShowDoctorForm(true)} className="bg-[#00B5AD] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Add Doctor
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {doctors.map(doctor => (
                  <div key={doctor.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 group">
                    <div className="h-48 relative">
                      <img src={doctor.photo_url} alt="" className="w-full h-full object-cover" />
                      <button onClick={() => handleDeleteDoctor(doctor.id)} className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-8">
                      <h3 className="font-bold text-[#1B2B4B] mb-1">{doctor.name}</h3>
                      <p className="text-sm text-[#00B5AD] font-bold uppercase tracking-widest">{doctor.specialty}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Doctor Form Modal */}
      <AnimatePresence>
        {showDoctorForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowDoctorForm(false)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl">
              <h2 className="text-2xl font-bold text-[#1B2B4B] mb-8">Add New Doctor</h2>
              <form onSubmit={handleAddDoctor} className="space-y-4">
                <input required type="text" placeholder="Doctor Name" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={newDoctor.name} onChange={e => setNewDoctor({...newDoctor, name: e.target.value})} />
                <input required type="text" placeholder="Specialty (e.g. Cardiologist)" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={newDoctor.specialty} onChange={e => setNewDoctor({...newDoctor, specialty: e.target.value})} />
                <input required type="text" placeholder="Photo URL" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={newDoctor.photo_url} onChange={e => setNewDoctor({...newDoctor, photo_url: e.target.value})} />
                <button type="submit" className="w-full bg-[#00B5AD] text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-[#00B5AD]/20 hover:bg-[#009e97] transition-all">Add Doctor Profile</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Assign Doctor Modal */}
      <AnimatePresence>
        {assigningId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setAssigningId(null)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl">
              <h2 className="text-2xl font-bold text-[#1B2B4B] mb-8">Assign Medical Staff</h2>
              <form onSubmit={handleAssign} className="space-y-4">
                <input required type="text" placeholder="Doctor/Nurse Name" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={doctorInfo.name} onChange={e => setDoctorInfo({...doctorInfo, name: e.target.value})} />
                <input required type="text" placeholder="Contact Number" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={doctorInfo.contact} onChange={e => setDoctorInfo({...doctorInfo, contact: e.target.value})} />
                <input required type="text" placeholder="Estimated Arrival (e.g. 15 mins)" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={doctorInfo.eta} onChange={e => setDoctorInfo({...doctorInfo, eta: e.target.value})} />
                <button type="submit" className="w-full bg-[#00B5AD] text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-[#00B5AD]/20 hover:bg-[#009e97] transition-all">Confirm Assignment</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Blog Form Modal */}
      <AnimatePresence>
        {showBlogForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowBlogForm(false)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-2xl bg-white rounded-[2.5rem] p-10 shadow-2xl overflow-y-auto max-h-[90vh]">
              <h2 className="text-2xl font-bold text-[#1B2B4B] mb-8">Add New Blog Article</h2>
              <form onSubmit={handleAddBlog} className="space-y-4">
                <input required type="text" placeholder="Title" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={newBlog.title} onChange={e => setNewBlog({...newBlog, title: e.target.value})} />
                <input required type="text" placeholder="Excerpt" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={newBlog.excerpt} onChange={e => setNewBlog({...newBlog, excerpt: e.target.value})} />
                <input required type="text" placeholder="Image URL" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={newBlog.image_url} onChange={e => setNewBlog({...newBlog, image_url: e.target.value})} />
                <textarea required placeholder="Full Content" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] min-h-[200px]" value={newBlog.content} onChange={e => setNewBlog({...newBlog, content: e.target.value})} />
                <button type="submit" className="w-full bg-[#00B5AD] text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-[#00B5AD]/20 hover:bg-[#009e97] transition-all">Publish Article</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Career Form Modal */}
      <AnimatePresence>
        {showCareerForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowCareerForm(false)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl">
              <h2 className="text-2xl font-bold text-[#1B2B4B] mb-8">Add Career Requirement</h2>
              <form onSubmit={handleAddCareer} className="space-y-4">
                <input required type="text" placeholder="Job Title (e.g. ICU Nurse)" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD]" value={newCareer.title} onChange={e => setNewCareer({...newCareer, title: e.target.value})} />
                <textarea required placeholder="Requirements (e.g. 3+ years experience, license required)" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#00B5AD] min-h-[120px]" value={newCareer.requirements} onChange={e => setNewCareer({...newCareer, requirements: e.target.value})} />
                <button type="submit" className="w-full bg-[#00B5AD] text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-[#00B5AD]/20 hover:bg-[#009e97] transition-all">Add Requirement</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
