import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, ArrowRight, X, Search, Tag } from 'lucide-react';
import { Blog as BlogType } from '../types';

export const Blog = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState<BlogType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/blogs`)
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      });
  }, []);

  const filteredBlogs = blogs.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="pt-48 text-center font-bold text-[#1B2B4B]">Loading ZYVARA Insights...</div>;

  return (
    <div className="pt-48 pb-32 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h4 className="text-[#00B5AD] font-black uppercase tracking-widest mb-4">Health Insights</h4>
          <h1 className="text-5xl md:text-7xl font-black text-[#1B2B4B] leading-tight mb-8">
            The ZYVARA <br />
            <span className="text-[#00B5AD]">Care Journal.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Expert advice, medical breakthroughs, and wellness tips from our leading practitioners to help you live a healthier life.
          </p>
        </div>

        <div className="mb-16 relative max-w-2xl mx-auto">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-6 h-6" />
          <input 
            type="text" 
            placeholder="Search articles..."
            className="w-full pl-16 pr-8 py-6 bg-white border-none rounded-[2rem] shadow-xl shadow-slate-200/50 focus:ring-2 focus:ring-[#00B5AD] outline-none transition-all text-lg"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredBlogs.map((blog, i) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group cursor-pointer"
              onClick={() => setSelectedBlog(blog)}
            >
              <div className="h-64 relative overflow-hidden">
                <img 
                  src={blog.image_url} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-[#00B5AD] text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#00B5AD]/20">
                    Medical
                  </span>
                </div>
              </div>
              <div className="p-10">
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">
                  <div className="flex items-center gap-2"><Calendar className="w-3 h-3" /> {new Date(blog.created_at).toLocaleDateString()}</div>
                  <div className="flex items-center gap-2"><User className="w-3 h-3" /> Dr. Zyvara</div>
                </div>
                <h3 className="text-2xl font-black text-[#1B2B4B] mb-4 group-hover:text-[#00B5AD] transition-colors leading-tight">
                  {blog.title}
                </h3>
                <p className="text-slate-500 mb-8 line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>
                <div className="flex items-center gap-2 text-[#00B5AD] font-black uppercase tracking-widest text-xs">
                  Read Full Article <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 font-bold">No articles found matching your search.</p>
          </div>
        )}
      </div>

      {/* Article Popup */}
      <AnimatePresence>
        {selectedBlog && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#1B2B4B]/90 backdrop-blur-xl"
              onClick={() => setSelectedBlog(null)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-4xl bg-white rounded-[4rem] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setSelectedBlog(null)}
                className="absolute top-8 right-8 z-10 w-12 h-12 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#1B2B4B] transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="h-[40vh] relative shrink-0">
                <img 
                  src={selectedBlog.image_url} 
                  alt={selectedBlog.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-12 left-12 right-12">
                  <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-white/80 mb-4">
                    <div className="flex items-center gap-2"><Calendar className="w-3 h-3" /> {new Date(selectedBlog.created_at).toLocaleDateString()}</div>
                    <div className="flex items-center gap-2"><User className="w-3 h-3" /> Dr. Zyvara Care</div>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                    {selectedBlog.title}
                  </h2>
                </div>
              </div>

              <div className="p-12 md:p-16 overflow-y-auto">
                <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed space-y-6">
                  {selectedBlog.content.split('\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                
                <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#00B5AD] rounded-2xl flex items-center justify-center text-white font-black text-xl">Z</div>
                    <div>
                      <h4 className="font-bold text-[#1B2B4B]">ZYVARA CARE Editorial</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Medical Review Board</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedBlog(null)}
                    className="bg-[#1B2B4B] text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all"
                  >
                    Close Article
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
