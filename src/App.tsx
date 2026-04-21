/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Zap, Cpu, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 242, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }} 
      />

      {/* Header */}
      <header className="relative z-10 p-6 flex items-center justify-between">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-neon-blue/10 rounded-lg flex items-center justify-center border border-neon-blue/30 shadow-[0_0_15px_#00f2ff33]">
            <Zap className="neon-text-blue" size={20} />
          </div>
          <div>
            <h1 className="font-display text-lg tracking-tighter leading-none">NEON<span className="neon-text-blue">PULSE</span></h1>
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">System v2.4.0</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-6"
        >
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
            <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse" />
            <span className="text-[10px] font-mono text-gray-400">SERVER ONLINE</span>
          </div>
          <Cpu className="text-gray-600" size={18} />
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 flex items-center justify-center p-6 gap-12 flex-col lg:flex-row">
        {/* Left Side: Game */}
        <motion.section 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex justify-center lg:justify-end"
        >
          <div className="relative">
             <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-neon-blue/40 rounded-tl-3xl opacity-50" />
             <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-neon-pink/40 rounded-br-3xl opacity-50" />
             <SnakeGame />
          </div>
        </motion.section>

        {/* Right Side: Music */}
        <motion.section 
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 flex justify-center lg:justify-start"
        >
          <div className="relative">
            <div className="absolute -top-12 -right-8 text-neon-blue/10 rotate-12 select-none">
               <Terminal size={120} />
            </div>
            <MusicPlayer />
          </div>
        </motion.section>
      </main>

      {/* Footer / Status Bar */}
      <footer className="relative z-10 p-4 border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between text-[10px] font-mono text-gray-600 tracking-[0.3em]">
          <div className="flex gap-8">
            <span>SYNC://ACTIVE</span>
            <span>DATA_STREAM://ENCRYPTED</span>
          </div>
          <div className="hidden sm:block">
            ESTABLISHED_LINK_8422-X
          </div>
          <div className="flex gap-8">
             <span className="text-neon-blue/40 uppercase">Latency: 14ms</span>
             <span>© 2026 NEONPULSE_NET</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
