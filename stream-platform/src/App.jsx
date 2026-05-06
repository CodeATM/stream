import React, { useState } from 'react';
import LivePlayer from './components/LivePlayer';
import Bantabox from './components/Bantabox';
import IngestPage from './components/IngestPage';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [view, setView] = useState('live'); // 'live' or 'upload'

  return (
    <div className="min-h-screen bg-[#08060d] text-zinc-100 font-sans selection:bg-indigo-500/30">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-[#08060d]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('live')}>
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-indigo-500/20" />
            <h1 className="text-xl font-bold tracking-tight m-0">
              ULTA<span className="text-indigo-500">PLAY</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setView('live')}
              className={`relative text-sm font-bold tracking-widest uppercase transition-all flex items-center gap-2 ${
                view === 'live' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {view === 'live' && (
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
              )}
              LIVE
            </button>
            <button 
              onClick={() => setView('upload')}
              className={`text-sm font-bold tracking-widest uppercase transition-all ${
                view === 'upload' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              BROADCAST
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg transition-all transform active:scale-95 shadow-lg shadow-indigo-600/20">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {view === 'live' ? (
            <motion.div 
              key="live"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Main Column: Player */}
              <div className="lg:col-span-8 space-y-6">
                <LivePlayer src="http://localhost:8888/mystream/index.m3u8" />
                
                <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">ULTA LIVE: THE NEXT GENERATION</h2>
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-full border-2 border-zinc-900 bg-zinc-800 overflow-hidden">
                              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="avatar" />
                            </div>
                          ))}
                        </div>
                        <span className="text-sm text-zinc-400">
                          Streaming <span className="text-indigo-400 font-semibold">Special Event</span> to 1.2k viewers
                        </span>
                      </div>
                    </div>
                    <button className="px-6 py-2.5 bg-zinc-100 hover:bg-white text-zinc-950 font-bold rounded-xl transition-all shadow-xl whitespace-nowrap">
                      Follow Streamer
                    </button>
                  </div>
                  
                  <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
                    Experience ultra-low latency streaming with built-in DVR support. Go back in time up to 20 minutes and jump back to live with a single click. High-performance playback powered by HLS.js.
                  </p>
                </div>
              </div>

              {/* Sidebar: Chat */}
              <div className="lg:col-span-4 order-last lg:order-none">
                <Bantabox />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <IngestPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-800 mt-20 py-12 bg-zinc-950/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-zinc-500 text-sm font-medium">
            &copy; 2026 ULTAPLAY. Built for high-performance streaming.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
