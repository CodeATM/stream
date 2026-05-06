import React, { useState, useRef } from 'react';
import { Radio, Upload, Copy, Check, Info, FileVideo, Play, X, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LivePlayer from './LivePlayer';

const IngestPage = () => {
  const [mode, setMode] = useState('live'); // 'live' or 'upload'
  const [copied, setCopied] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [pendingFiles, setPendingFiles] = useState([]);
  
  const fileInputRef = useRef(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(file => ({
      name: file.name,
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      id: Math.random().toString(36).substr(2, 9)
    }));
    setPendingFiles(prev => [...prev, ...newFiles]);
  };

  const startUpload = () => {
    if (pendingFiles.length === 0) return;
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setUploadProgress(0);
          setPendingFiles([]);
          alert('Upload completed successfully!');
        }, 500);
      }
    }, 100);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Mode Toggle */}
      <div className="flex gap-4 p-1 bg-zinc-900 border border-zinc-800 rounded-2xl w-fit mx-auto shadow-xl">
        <button
          onClick={() => setMode('live')}
          className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
            mode === 'live' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Radio size={18} />
          Go-Live
        </button>
        <button
          onClick={() => setMode('upload')}
          className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
            mode === 'upload' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Upload size={18} />
          Upload Video
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'live' ? (
          <motion.div
            key="live"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Connection Panel */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-3">
                      Broadcast Configuration
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">Syncing with MediaMTX path: <span className="text-blue-400">/mystream</span></p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-zinc-800 rounded-full border border-zinc-700">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Offline</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    {[
                      { label: 'RTMP Ingest URL', value: 'rtmp://localhost:1935/mystream', id: 'rtmp' },
                      { label: 'SRT Ingest URL', value: 'srt://localhost:8890?streamid=publish:mystream', id: 'srt' },
                      { label: 'Stream Key', value: 'mystream_secure_2026', id: 'key', secret: true },
                    ].map((field) => (
                      <div key={field.id} className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-tighter">{field.label}</label>
                        <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl p-3 group">
                          <input
                            type={field.secret ? "password" : "text"}
                            readOnly
                            value={field.value}
                            className="flex-1 bg-transparent border-none text-sm text-zinc-300 focus:ring-0 cursor-default overflow-hidden text-ellipsis"
                          />
                          <button
                            onClick={() => copyToClipboard(field.value, field.id)}
                            className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white transition-all shrink-0"
                          >
                            {copied === field.id ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Instructions */}
                  <div className="bg-blue-600/5 border border-blue-600/20 rounded-2xl p-6">
                    <h4 className="text-blue-400 font-bold text-sm mb-4 flex items-center gap-2">
                      <Info size={16} /> OBS Setup Guide
                    </h4>
                    <ul className="space-y-3 text-[11px] text-zinc-400 leading-relaxed">
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">01.</span>
                        Set Video Bitrate to 2500 - 4000 kbps.
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">02.</span>
                        Encoder: H.264 (x264) with 'zerolatency'.
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">03.</span>
                        Keyframe Interval: 2s (Required for HLS).
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">04.</span>
                        Audio: 128kbps AAC.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Stream Preview */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
                <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <Monitor size={16} className="text-blue-500" />
                  Live Monitor (fMP4 Preview)
                </h4>
                <div className="max-w-2xl mx-auto border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
                  <LivePlayer src="http://localhost:8888/mystream/index.m3u8" />
                </div>
                <p className="text-[10px] text-zinc-500 text-center mt-4">
                  Note: This preview uses the same HLS output as the public player. High-performance monitoring enabled.
                </p>
              </div>
            </div>

            {/* Quick Actions / Tips */}
            <div className="space-y-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 h-full">
                <h3 className="font-bold text-white mb-6">Stream Health</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Ingest Resolution', value: '1920x1080' },
                    { label: 'Current Bitrate', value: '0 kbps' },
                    { label: 'Stream Health', value: 'Excellent' },
                    { label: 'Dropped Frames', value: '0.0%' },
                    { label: 'CPU Usage', value: '2.4%' },
                  ].map(stat => (
                    <div key={stat.label} className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800">
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</p>
                      <p className="text-lg font-mono font-bold text-white mt-1">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="space-y-6"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl overflow-hidden relative">
              {isUploading && (
                <div className="absolute top-0 left-0 h-1 bg-blue-600 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Form Side */}
                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">Video Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Weekly Stream Recap"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-600/50 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">Description</label>
                    <textarea 
                      rows="4"
                      placeholder="What is this video about?"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-600/50 outline-none transition-all resize-none"
                    />
                  </div>
                  <button 
                    onClick={startUpload}
                    disabled={isUploading || pendingFiles.length === 0}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                      isUploading || pendingFiles.length === 0 
                        ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20'
                    }`}
                  >
                    {isUploading ? (
                      <>Uploading {uploadProgress}%</>
                    ) : (
                      <>Start Upload <Play size={18} fill="currentColor" /></>
                    )}
                  </button>
                </div>

                {/* Dropzone Side */}
                <div>
                  <div 
                    onClick={() => fileInputRef.current.click()}
                    className="h-full border-2 border-dashed border-zinc-800 hover:border-blue-500/50 hover:bg-blue-500/5 rounded-2xl flex flex-col items-center justify-center p-8 transition-all cursor-pointer text-center group"
                  >
                    <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6">
                      <FileVideo size={32} />
                    </div>
                    <p className="text-lg font-bold text-white">Select Video File</p>
                    <p className="text-sm text-zinc-500 mt-1 max-w-[200px]">Drag and drop your file or click to browse</p>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept=".mp4,.mov,.mkv"
                      onChange={handleFileSelect}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Pending Files List */}
            {pendingFiles.length > 0 && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
                <h4 className="font-bold text-white mb-4 flex items-center justify-between">
                  Pending Content
                  <span className="text-xs text-zinc-500">{pendingFiles.length} file(s)</span>
                </h4>
                <div className="space-y-3">
                  {pendingFiles.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-4 bg-zinc-950 rounded-xl border border-zinc-800 group animate-in slide-in-from-left-4 duration-300">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-blue-600/10 text-blue-500 rounded-lg">
                          <FileVideo size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{file.name}</p>
                          <p className="text-xs text-zinc-500">{file.size}</p>
                        </div>
                      </div>
                      <button className="p-2 text-zinc-600 hover:text-red-500 transition-colors">
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IngestPage;
