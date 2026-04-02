import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, User, Star, ArrowRight, Activity, Heart, Baby, Brain, Bone } from 'lucide-react';

export const Specialties = () => {
  const specialties = [
    {
      id: "gp",
      name: "General Physician",
      icon: ShieldCheck,
      desc: "Comprehensive primary care for adults and children, including chronic disease management and acute illness.",
      doctors: [
        { name: "Dr. Sameer Khanna", exp: "12+ Years", rating: 4.9 },
        { name: "Dr. Anjali Verma", exp: "8+ Years", rating: 4.8 }
      ]
    },
    {
      id: "peds",
      name: "Pediatrics",
      icon: Baby,
      desc: "Specialized care for infants, children, and adolescents, focusing on growth and development.",
      doctors: [
        { name: "Dr. Rohan Gupta", exp: "15+ Years", rating: 5.0 },
        { name: "Dr. Meera Nair", exp: "10+ Years", rating: 4.7 }
      ]
    },
    {
      id: "cardio",
      name: "Cardiology",
      icon: Heart,
      desc: "Expert heart care, including blood pressure management, ECG at home, and post-cardiac recovery.",
      doctors: [
        { name: "Dr. Vikram Sethi", exp: "20+ Years", rating: 4.9 }
      ]
    },
    {
      id: "neuro",
      name: "Neurology",
      icon: Brain,
      desc: "Management of neurological disorders like migraine, stroke recovery, and epilepsy at home.",
      doctors: [
        { name: "Dr. Sanya Malhotra", exp: "14+ Years", rating: 4.8 }
      ]
    },
    {
      id: "ortho",
      name: "Orthopedics",
      icon: Bone,
      desc: "Joint pain, fracture management, and post-surgery orthopedic care in the comfort of your home.",
      doctors: [
        { name: "Dr. Amit Bhardwaj", exp: "18+ Years", rating: 4.9 }
      ]
    },
    {
      id: "physio",
      name: "Physiotherapy",
      icon: Activity,
      desc: "Personalized rehabilitation programs for sports injuries, post-op recovery, and mobility issues.",
      doctors: [
        { name: "Dr. Priya Das", exp: "7+ Years", rating: 4.9 },
        { name: "Dr. Rahul Singh", exp: "9+ Years", rating: 4.8 }
      ]
    }
  ];

  return (
    <div className="pt-48 pb-32 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Our Expertise</h4>
          <h1 className="text-5xl md:text-7xl font-black text-[#1B2B4B] leading-tight mb-8">
            Specialized Care <br />
            <span className="text-[#00B5AD]">Tailored for You.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            From primary care to advanced specialties, we bring the hospital's expertise directly to your doorstep.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {specialties.map((spec, i) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#00B5AD] transition-colors">
                <spec.icon className="text-[#00B5AD] w-8 h-8 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-black text-[#1B2B4B] mb-4">{spec.name}</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-sm">
                {spec.desc}
              </p>

              <div className="space-y-4 mb-10">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Featured Doctors</h4>
                {spec.doctors.map((doc, j) => (
                  <div key={j} className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#00B5AD] font-black">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-[#1B2B4B] text-sm">{doc.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{doc.exp} Exp</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                      <Star className="w-3 h-3 fill-current" /> {doc.rating}
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href="/booking" 
                className="flex items-center gap-2 text-[#00B5AD] font-black uppercase tracking-widest text-xs group-hover:gap-4 transition-all"
              >
                Book Appointment <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 bg-[#1B2B4B] rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00B5AD]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 relative z-10">
            Don't see what you're looking for?
          </h2>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto relative z-10">
            Our network includes over 500+ specialists. Contact us for specific medical requirements or custom care plans.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
            <a href="/contact" className="bg-[#00B5AD] text-white px-12 py-6 rounded-2xl font-black text-lg shadow-xl shadow-[#00B5AD]/20 hover:bg-[#009e97] transition-all">
              Contact Coordinator
            </a>
            <a href="tel:+918929764006" className="bg-white/10 text-white px-12 py-6 rounded-2xl font-black text-lg backdrop-blur-md hover:bg-white/20 transition-all">
              Call Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
