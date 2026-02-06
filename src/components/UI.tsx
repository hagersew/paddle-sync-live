import React from 'react';
import { Volume2, VolumeX, Wifi, WifiOff, Trophy, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HUDProps {
  scoreLeft: number;
  scoreRight: number;
  connected: boolean;
  isMuted: boolean;
  toggleMute: () => void;
  playerSide: 'left' | 'right';
}

export const HUD: React.FC<HUDProps> = ({ scoreLeft, scoreRight, connected, isMuted, toggleMute, playerSide }) => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-4xl mx-auto mb-4">
      <div className="flex justify-between items-center bg-gray-800/50 backdrop-blur-md p-4 rounded-2xl border border-gray-700 shadow-xl">
        {/* Connection Status */}
        <div className="flex items-center gap-2">
          {connected ? (
            <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
              <Wifi size={18} />
              <span className="hidden sm:inline">CONNECTED</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-red-400 text-sm font-medium animate-pulse">
              <WifiOff size={18} />
              <span className="hidden sm:inline">DISCONNECTED</span>
            </div>
          )}
        </div>

        {/* Scores */}
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center">
             <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Player 1</span>
             <span className="text-4xl font-black text-white tabular-nums">{scoreLeft}</span>
          </div>
          <div className="text-gray-600 text-2xl font-bold">:</div>
          <div className="flex flex-col items-center">
             <span className="text-[10px] text-red-400 font-bold uppercase tracking-widest">Player 2</span>
             <span className="text-4xl font-black text-white tabular-nums">{scoreRight}</span>
          </div>
        </div>

        {/* Sound & Settings */}
        <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-end mr-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Playing as</span>
                <span className={`text-xs font-bold ${playerSide === 'left' ? 'text-blue-400' : 'text-red-400'}`}>
                    {playerSide === 'left' ? 'LEFT SIDE' : 'RIGHT SIDE'}
                </span>
            </div>
          <button 
            onClick={toggleMute}
            className="p-2.5 rounded-xl bg-gray-700 hover:bg-gray-600 transition-colors text-white"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export const Lobby: React.FC<{ onJoin: (side: 'left' | 'right') => void }> = ({ onJoin }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-12 bg-gray-800/80 backdrop-blur-xl border border-gray-700 rounded-3xl shadow-2xl max-w-md mx-auto text-center"
    >
      <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
        <Users className="text-white" size={40} />
      </div>
      <h1 className="text-4xl font-black text-white mb-2 tracking-tight">NEON PONG</h1>
      <p className="text-gray-400 mb-8 font-medium">Select your side to enter the arena</p>
      
      <div className="grid grid-cols-2 gap-4 w-full">
        <button 
          onClick={() => onJoin('left')}
          className="group relative overflow-hidden p-6 rounded-2xl bg-blue-600 hover:bg-blue-500 transition-all active:scale-95"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative text-white font-bold text-lg">LEFT</span>
        </button>
        <button 
          onClick={() => onJoin('right')}
          className="group relative overflow-hidden p-6 rounded-2xl bg-red-600 hover:bg-red-500 transition-all active:scale-95"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative text-white font-bold text-lg">RIGHT</span>
        </button>
      </div>
      
      <div className="mt-8 flex items-center gap-2 text-gray-500 text-xs font-semibold uppercase tracking-widest">
        <Trophy size={14} />
        <span>First to 10 points wins</span>
      </div>
    </motion.div>
  );
};