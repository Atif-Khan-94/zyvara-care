import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Heart, Users, TrendingUp, ArrowRight } from 'lucide-react';

export const About = () => {
  return (
    <div className="overflow-hidden">
      {/* Section 1: Vision */}
      <section className="pt-48 pb-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Our Vision</h4>
            <h1 className="text-5xl md:text-7xl font-black text-[#1B2B4B] leading-tight mb-8">
              Restoring Dignity <br />
              <span className="text-[#00B5AD]">to Healthcare.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              We envision a future where high-quality medical care is not a struggle but a convenience. By leveraging technology and expert medical staff, we bring the hospital experience to your home.
            </p>
          </motion.div>
          <div className="relative">
            <div className="absolute -inset-10 bg-[#00B5AD]/10 rounded-full blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80" 
              alt="Vision" 
              className="relative rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Mission */}
      <section className="py-32 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1">
              <img 
                src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=800&q=80" 
                alt="Mission" 
                className="rounded-[3rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Our Mission</h4>
              <h2 className="text-4xl md:text-5xl font-black text-[#1B2B4B] leading-tight mb-8">
                Accelerating the Future of Home Health.
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed mb-8">
                Our mission is to penetrate urban markets through affordability, speed, and strategic partnerships. We aim to overcome the trust barrier by utilizing transparent, multilingual communication and heavily vetted professional networks.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-white rounded-3xl shadow-sm">
                  <h4 className="text-3xl font-black text-[#00B5AD] mb-1">30m</h4>
                  <p className="text-xs text-slate-400 uppercase font-bold">Dispatch SLA</p>
                </div>
                <div className="p-6 bg-white rounded-3xl shadow-sm">
                  <h4 className="text-3xl font-black text-[#00B5AD] mb-1">100%</h4>
                  <p className="text-xs text-slate-400 uppercase font-bold">Digital Records</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Values */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-[#1B2B4B]">Our Core Values</h2>
            <p className="text-slate-500 mt-4 text-lg">The pillars that support our commitment to excellence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: "Compliance", desc: "100% adherence to Indian medical regulations and NMC ethics." },
              { icon: Target, title: "Precision", desc: "AI-assigned routing and predictive analytics for chronic care." },
              { icon: Heart, title: "Empathy", desc: "Age-friendly, mobile-first interfaces ensuring absolute accessibility." }
            ].map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[3rem] bg-slate-50 text-center"
              >
                <div className="w-20 h-20 bg-[#00B5AD]/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
                  <v.icon className="text-[#00B5AD] w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#1B2B4B] mb-4">{v.title}</h3>
                <p className="text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: The Team */}
      <section className="py-32 bg-[#1B2B4B] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Medical Staffing</h4>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
                Aggressive Acquisition of Top-Tier Talent.
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-10">
                Our workforce model leverages a hybrid of commission-based specialists and in-house Registered Nurses on 12-hour shifts. We prioritize ICU-trained staff to ensure hospital-grade care.
              </p>
              <ul className="space-y-6">
                {[
                  "NMC Ethics Compliant Practitioners",
                  "ICU-Trained Registered Nurses",
                  "Certified Physiotherapists",
                  "Proprietary Tech Routing Specialists"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-white font-bold">
                    <div className="w-6 h-6 bg-[#00B5AD] rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`aspect-square rounded-[2.5rem] overflow-hidden ${i % 2 === 0 ? 'mt-12' : ''}`}>
                  <img 
                    src={`https://images.unsplash.com/photo-${i === 1 ? '1559839734-2b71f1536783' : i === 2 ? '1612349317150-e413f6a5b16d' : i === 3 ? '1594824476967-48c8b964273f' : '1622253692010-333f2da6031d'}?auto=format&fit=crop&w=400&q=80`} 
                    alt="Team" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Our Journey */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#00B5AD]/5 -skew-x-12 translate-x-1/2" />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black text-[#1B2B4B] mb-8">Scaling Compliantly.</h2>
              <p className="text-xl text-slate-500 leading-relaxed mb-12">
                While competitors rely on informal networks, our strict adherence to regulations makes us the only viable partner for major insurance companies and hospital chains.
              </p>
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center gap-4">
                  <TrendingUp className="text-[#00B5AD] w-10 h-10" />
                  <div>
                    <h4 className="text-2xl font-black text-[#1B2B4B]">343M</h4>
                    <p className="text-xs text-slate-400 uppercase font-bold">Aging Population by 2050</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Users className="text-[#00B5AD] w-10 h-10" />
                  <div>
                    <h4 className="text-2xl font-black text-[#1B2B4B]">₹1499</h4>
                    <p className="text-xs text-slate-400 uppercase font-bold">Standardized Visit Fee</p>
                  </div>
                </div>
              </div>
              <Link to="/booking" className="mt-16 inline-flex items-center gap-3 bg-[#00B5AD] text-white px-10 py-5 rounded-2xl font-bold shadow-2xl shadow-[#00B5AD]/20">
                Join Our Journey <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
