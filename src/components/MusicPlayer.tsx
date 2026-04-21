import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, Disc } from 'lucide-react';
import { Track } from '../types';

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon City Pulse',
    artist: 'AI Gen / SynthNode',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/300/300',
  },
  {
    id: '2',
    title: 'Cybernetic Dreams',
    artist: 'AI Gen / DataVoid',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber2/300/300',
  },
  {
    id: '3',
    title: 'System Override',
    artist: 'AI Gen / BitCrush',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/system3/300/300',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
    setProgress(0);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="glass p-6 rounded-3xl w-full max-w-sm neon-border overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-pink/5 z-0" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-neon-blue/20 flex items-center justify-center text-neon-blue animate-pulse">
              <Music size={14} />
            </div>
            <span className="text-[10px] font-display tracking-[0.2em] text-gray-400">ATMOSPHERE.OS</span>
          </div>
          <div className="flex items-center gap-2 text-neon-pink">
            <Volume2 size={16} />
            <div className="w-12 h-1 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-neon-pink w-2/3 shadow-[0_0_8px_#ff00ff]" />
            </div>
          </div>
        </div>

        <div className="relative aspect-square mb-6 group">
          <div className="absolute -inset-2 bg-gradient-to-r from-neon-blue to-neon-pink rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition duration-1000" />
          <motion.img
            key={currentTrack.cover}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={currentTrack.cover}
            alt={currentTrack.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-2xl relative z-10 border border-white/5"
          />
          {isPlaying && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute top-4 right-4 z-20 text-white/50 drop-shadow-lg"
            >
              <Disc size={32} strokeWidth={1} />
            </motion.div>
          )}
        </div>

        <div className="text-center mb-6">
          <motion.h3 
            key={currentTrack.title}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xl font-display neon-text-blue mb-1"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={currentTrack.artist}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-gray-500 text-xs font-mono tracking-widest uppercase"
          >
            {currentTrack.artist}
          </motion.p>
        </div>

        <div className="space-y-4">
          <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden cursor-pointer group">
            <div 
              className="h-full bg-neon-blue shadow-[0_0_10px_#00f2ff] transition-all duration-300 relative"
              style={{ width: `${progress}%` }}
            >
               <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white] opacity-0 group-hover:opacity-100" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-8">
            <button 
              onClick={prevTrack}
              className="p-3 text-gray-400 hover:text-neon-blue transition-colors"
            >
              <SkipBack size={24} fill="currentColor" className="opacity-80" />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              {isPlaying ? (
                <Pause size={28} fill="currentColor" />
              ) : (
                <Play size={28} fill="currentColor" className="ml-1" />
              )}
            </button>
            
            <button 
              onClick={nextTrack}
              className="p-3 text-gray-400 hover:text-neon-blue transition-colors"
            >
              <SkipForward size={24} fill="currentColor" className="opacity-80" />
            </button>
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
    </div>
  );
};
