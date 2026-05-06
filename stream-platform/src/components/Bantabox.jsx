import React, { useState, useEffect, useRef } from 'react';
import { Send, User as UserIcon, Shield, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Bantabox = () => {
  const [messages, setMessages] = useState([
    { id: 1, user: 'System', text: 'Welcome to the stream!', type: 'system' },
    { id: 2, user: 'Streamer', text: 'Hey guys, welcome back!', type: 'mod' },
    { id: 3, user: 'Viewer123', text: 'The lag is finally gone!', type: 'user' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      user: 'You',
      text: inputValue.trim(),
      type: 'user',
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');

    // Logic: This is where you would emit to Socket.io
    // socket.emit('chatMessage', newMessage);
  };

  const getBadge = (type) => {
    switch (type) {
      case 'mod':
        return <Shield size={12} className="text-emerald-400" />;
      case 'system':
        return <Crown size={12} className="text-amber-400" />;
      default:
        return <UserIcon size={12} className="text-zinc-400" />;
    }
  };

  const getUserColor = (type) => {
    switch (type) {
      case 'mod': return 'text-emerald-400';
      case 'system': return 'text-amber-400';
      default: return 'text-indigo-400';
    }
  };

  return (
    <div className="flex flex-col h-[500px] w-full max-w-md bg-zinc-950/50 backdrop-blur-xl border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
        <h3 className="text-zinc-100 font-bold flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Live Banta
        </h3>
        <span className="text-zinc-500 text-xs font-medium uppercase tracking-widest">1.2k Viewing</span>
      </div>

      {/* Message List */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 px-2 py-0.5 bg-zinc-900/50 rounded-full border border-zinc-800">
                  {getBadge(msg.type)}
                  <span className={`text-[10px] font-bold uppercase tracking-tighter ${getUserColor(msg.type)}`}>
                    {msg.user}
                  </span>
                </div>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed ml-1">
                {msg.text}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
        <form onSubmit={handleSendMessage} className="relative group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Banting..."
            className="w-full bg-zinc-900/80 border border-zinc-800 text-zinc-100 text-sm rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600"
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-zinc-500 hover:text-indigo-400 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
        <div className="mt-2 flex justify-between px-1">
          <span className="text-[10px] text-zinc-600 font-medium">Press Enter to send</span>
          <span className="text-[10px] text-zinc-600 font-medium">Be respectful!</span>
        </div>
      </div>
    </div>
  );
};

export default Bantabox;
