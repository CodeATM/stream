import React from 'react';
import { Upload, Play, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const WatchLater = () => {
  const mockContent = [
    { id: 1, title: "Mastering HLS.js", duration: "12:45", date: "2 days ago", thumbnail: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400" },
    { id: 2, title: "Ultra Low Latency Tips", duration: "08:20", date: "5 days ago", thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400" },
    { id: 3, title: "MediaMTX Configuration", duration: "15:10", date: "1 week ago", thumbnail: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=400" },
    { id: 4, title: "React Performance", duration: "22:30", date: "2 weeks ago", thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* Upload Dropzone */}
      <section>
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Upload size={20} className="text-indigo-500" />
          Add to Watch Later
        </h2>
        <div className="group relative border-2 border-dashed border-zinc-800 hover:border-indigo-500/50 bg-zinc-900/20 rounded-3xl p-12 transition-all cursor-pointer text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all transform group-hover:rotate-12">
              <Upload size={32} />
            </div>
            <div>
              <p className="text-lg font-semibold text-zinc-100">Drop your stream recordings here</p>
              <p className="text-sm text-zinc-500 mt-1">Support MP4, MOV, and MKV up to 2GB</p>
            </div>
            <button className="mt-4 px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-bold rounded-xl transition-all">
              Select Files
            </button>
          </div>
        </div>
      </section>

      {/* Recent Content Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Clock size={20} className="text-indigo-500" />
            Recently Saved
          </h2>
          <button className="text-sm font-medium text-zinc-500 hover:text-white flex items-center gap-1 transition-colors">
            View all <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockContent.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all hover:shadow-2xl hover:shadow-indigo-500/5"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-zinc-950 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 backdrop-blur-md rounded text-[10px] font-bold text-white uppercase tracking-wider">
                  {item.duration}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-white line-clamp-1 mb-1 group-hover:text-indigo-400 transition-colors">{item.title}</h3>
                <p className="text-xs text-zinc-500 mb-4">{item.date}</p>
                <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2">
                  Watch Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WatchLater;
