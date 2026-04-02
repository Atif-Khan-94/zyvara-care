import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Plus, 
  Search,
  Stethoscope,
  Heart,
  Activity,
  UserCheck,
  FileText,
  PhoneCall,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Blog, Doctor } from '../types';

const SERVICES = [
  { id: 'doctor_home', name: 'Doctor at Home', price: 1499, description: 'Verified • Experienced • 30m Consults', icon: Stethoscope },
  { id: 'specialist_home', name: 'Specialist at Home', price: 2499, description: 'Orthopaedic • Pediatric • Internal Medicine', icon: Heart },
  { id: 'nurse_home', name: 'Nurse at Home', price: 799, description: 'Injections • IV • Dressing • Catheter', isStartingPrice: true, icon: Activity },
  { id: 'vaccination', name: 'Vaccination', price: 849, description: 'Flu Shot • Rabies • Tetanus • Pneumonia', isStartingPrice: true, icon: ShieldCheck },
  { id: 'ecg_home', name: 'ECG at Home', price: 1799, description: 'Hospital-Grade Setup • Accurate Reports', icon: Activity },
  { id: 'lab_tests', name: 'Lab Tests at Home', price: 199, description: 'HbA1c • Lipid • LFT • KFT • CBC & more', isStartingPrice: true, icon: FileText },
];

export const Home = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const banners = [
    {
      title: "Healthcare That Comes Home",
      subtitle: "Medical Excellence at Your Doorstep",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1920&q=80",
      cta: "Book Now"
    },
    {
      title: "Restoring Dignity to Patients",
      subtitle: "Convenience meets Compassion",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80",
      cta: "Learn More"
    },
    {
      title: "Hospital-Grade Expertise",
      subtitle: "ICU-Trained Nurses & Verified Doctors",
      image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1920&q=80",
      cta: "Our Team"
    },
    {
      title: "Seamless Care Journey",
      subtitle: "From Booking to Recovery",
      image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&w=1920&q=80",
      cta: "How it Works"
    },
    {
      title: "Transparent Pricing",
      subtitle: "Premium Care Without Hidden Costs",
      image: "https://images.unsplash.com/photo-1505751172107-573967a4f39a?auto=format&fit=crop&w=1920&q=80",
      cta: "View Pricing"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/blogs`).then(res => res.json()).then(setBlogs);
    fetch(`${import.meta.env.VITE_API_URL}/api/doctors`).then(res => res.json()).then(setDoctors);
  }, []);

  const specialties = [
    { title: "General Physician", icon: Stethoscope, doctors: ["Dr. Sarah Smith", "Dr. James Wilson"] },
    { title: "Pediatrics", icon: Heart, doctors: ["Dr. Elena Rodriguez", "Dr. Amit Shah"] },
    { title: "Cardiology", icon: Activity, doctors: ["Dr. Michael Chen", "Dr. Priya Sharma"] },
    { title: "Physiotherapy", icon: UserCheck, doctors: ["Dr. Robert Brown", "Dr. Lisa Ray"] }
  ];

  const faqs = [
    { q: "How quickly can a doctor arrive?", a: "We target sub-30 minute dispatch times in our pilot zones." },
    { q: "Are the doctors verified?", a: "Yes, every practitioner undergoes a rigorous 5-step background and license verification." },
    { q: "What services are provided at home?", a: "We provide consultations, ICU setups, lab collections, and nursing care." }
  ];

  return (
    <div className="overflow-hidden">
      {/* Section 1: Dynamic Banner */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-slate-900/60 z-10" />
              <img 
                src={banners[currentBanner].image} 
                alt="Banner" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight">
              Healthcare That <span className="text-[#00B5AD]">Comes Home</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mt-6 font-medium max-w-2xl">
              Premium medical excellence delivered at your doorstep. ICU-trained nurses, verified doctors, and hospital-grade care.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="bg-[#00B5AD] text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-[#009e97] transition-all shadow-2xl shadow-[#00B5AD]/30 text-center">
                Book Appointment Now
              </Link>
              <Link to="/about" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/20 transition-all text-center">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Banner dots removed as per request */}
      </section>

      {/* Section 2: Pricing Plans */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Transparent Pricing</h4>
            <h2 className="text-4xl md:text-6xl font-black text-[#1B2B4B]">Premium Care Plans</h2>
            <p className="text-slate-500 mt-6 text-xl max-w-2xl mx-auto">Hospital-grade expertise delivered at your doorstep with clear, upfront costs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-[#00B5AD] transition-colors">
                  <service.icon className="text-[#00B5AD] group-hover:text-white w-8 h-8 transition-colors" />
                </div>
                <h3 className="text-2xl font-black text-[#1B2B4B] mb-2">{service.name}</h3>
                <p className="text-slate-500 font-medium mb-8 text-sm">{service.description}</p>
                <div className="flex items-baseline gap-1 mb-10">
                  <span className="text-slate-400 text-sm font-bold">{service.isStartingPrice ? 'Starts at' : ''}</span>
                  <span className="text-4xl font-black text-[#1B2B4B]">₹{service.price}</span>
                </div>
                <Link 
                  to={`/booking?service=${service.id}`} 
                  className="w-full inline-block text-center bg-[#1B2B4B] text-white py-5 rounded-2xl font-bold hover:bg-slate-800 transition-all"
                >
                  Book Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: How it Works */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-[#1B2B4B]">The Seamless Care Journey</h2>
            <p className="text-slate-500 mt-4 text-lg">A frictionless digital journey from booking to recovery.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { step: "1. Book", title: "One-Click Booking", desc: "Select service and time via our multilingual portal.", icon: FileText },
              { step: "2. Dispatch", title: "AI-Assigned", desc: "Background-verified professionals tracked via live GPS.", icon: MapPin },
              { step: "3. Care", title: "Expert Visit", desc: "Service delivered seamlessly (Consult, ECG, Vitals, Labs).", icon: Stethoscope },
              { step: "4. Digitize", title: "Digital Records", desc: "Automated results delivered directly to your dashboard.", icon: Activity }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-[#00B5AD] transition-colors duration-500">
                  <item.icon className="text-[#00B5AD] group-hover:text-white w-10 h-10 transition-colors" />
                </div>
                <h4 className="text-xs font-black text-[#00B5AD] uppercase tracking-widest mb-2">{item.step}</h4>
                <h3 className="text-xl font-bold text-[#1B2B4B] mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                {i < 3 && <div className="hidden lg:block absolute top-10 -right-6 text-slate-200"><ChevronRight className="w-8 h-8" /></div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Doctor Profiles */}
      <section className="py-32 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Our Medical Team</h4>
              <h2 className="text-4xl md:text-5xl font-black text-[#1B2B4B]">Expert Doctors</h2>
              <p className="text-slate-500 mt-4 text-lg">Verified professionals trained at AIIMS, Max, Medanta & more.</p>
            </div>
            <Link to="/booking" className="bg-[#1B2B4B] text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all">
              Book a Consultation
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doc, i) => (
              <motion.div 
                key={doc.id}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden group"
              >
                <div className="aspect-square rounded-[2rem] overflow-hidden mb-6">
                  <img 
                    src={doc.photo_url || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80"} 
                    alt={doc.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#1B2B4B] mb-1">{doc.name}</h3>
                <p className="text-[#00B5AD] font-black text-xs uppercase tracking-widest mb-4">{doc.speciality}</p>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-tighter">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> Verified Professional
                </div>
              </motion.div>
            ))}
            {doctors.length === 0 && (
              <div className="col-span-full text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-200">
                <p className="text-slate-400 font-bold">Our doctor profiles are being updated. Please check back soon.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 5: Reviews */}
      <section className="py-32 bg-[#1B2B4B] px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-[#00B5AD] rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#00B5AD] rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white">Trusted by Families</h2>
            <p className="text-slate-400 mt-4 text-lg">Real experiences from our home health community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah J.", role: "Mother", text: "The doctor arrived in 15 minutes. My son was terrified of hospitals, but being at home made all the difference." },
              { name: "Michael C.", role: "Caretaker", text: "Managing my father's chronic condition was a struggle until ZYVARA. Transparent pricing and expert care." },
              { name: "Priya R.", role: "Patient", text: "Post-surgery recovery was so much easier with their nursing shifts. Professional, punctual, and caring." }
            ].map((rev, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-lg p-10 rounded-[3rem] border border-white/10 text-white"
              >
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-lg italic leading-relaxed text-slate-200">"{rev.text}"</p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00B5AD]/20 flex items-center justify-center font-bold text-[#00B5AD]">
                    {rev.name[0]}
                  </div>
                  <div>
                    <p className="font-bold">{rev.name}</p>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">{rev.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Blog & FAQ */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-20">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-4xl font-black text-[#1B2B4B]">Medical Insights</h2>
                <Link to="/blog" className="text-[#00B5AD] font-bold flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {blogs.slice(0, 2).map((blog) => (
                  <motion.div 
                    key={blog.id}
                    whileHover={{ y: -10 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedBlog(blog)}
                  >
                    <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-6 relative">
                      <img src={blog.image_url} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-[#00B5AD]">
                        Health Tips
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-[#1B2B4B] group-hover:text-[#00B5AD] transition-colors mb-3">{blog.title}</h3>
                    <p className="text-slate-500 line-clamp-2 mb-6">{blog.excerpt}</p>
                    <button className="flex items-center gap-2 text-[#00B5AD] font-bold text-sm">
                      Read Full <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-4xl font-black text-[#1B2B4B] mb-12">Common FAQs</h2>
              <div className="space-y-6">
                {faqs.map((faq, i) => (
                  <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-[#1B2B4B] mb-2">{faq.q}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-8 bg-[#00B5AD] rounded-[2.5rem] text-white">
                <h4 className="text-xl font-bold mb-2">Still have questions?</h4>
                <p className="text-white/80 text-sm mb-6">Our medical coordinators are available 24/7 to assist you.</p>
                <Link to="/contact" className="inline-block bg-white text-[#00B5AD] px-6 py-3 rounded-xl font-bold text-sm">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Popup */}
      <AnimatePresence>
        {selectedBlog && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setSelectedBlog(null)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setSelectedBlog(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/90 backdrop-blur-md hover:bg-white rounded-full transition-colors shadow-lg"
              >
                <X className="w-5 h-5 text-slate-900" />
              </button>
              
              <div className="overflow-y-auto">
                <div className="h-80 relative">
                  <img src={selectedBlog.image_url} alt={selectedBlog.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                </div>
                <div className="p-10 md:p-16 -mt-20 relative z-10">
                  <h2 className="text-4xl md:text-5xl font-black text-[#1B2B4B] leading-tight mb-8">{selectedBlog.title}</h2>
                  <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed">
                    {selectedBlog.content}
                    <p className="mt-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                    <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
