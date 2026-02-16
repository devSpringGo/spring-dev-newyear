import React from 'react';
import { motion } from 'framer-motion';

interface GiftBoxProps {
  onClick: () => void;
}

export const GiftBox: React.FC<GiftBoxProps> = ({ onClick }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative z-10 perspective-1000 overflow-hidden px-4">
      
      {/* God Rays / Rotating Light Beams - Smoother animation */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[800px] h-[500px] md:h-[800px] z-0 pointer-events-none opacity-30 mix-blend-screen">
        <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full bg-[conic-gradient(from_0deg_at_50%_50%,rgba(252,211,77,0)_0deg,rgba(252,211,77,0.15)_20deg,rgba(252,211,77,0)_40deg,rgba(252,211,77,0.15)_60deg,rgba(252,211,77,0)_80deg,rgba(252,211,77,0.15)_100deg,rgba(252,211,77,0)_120deg,rgba(252,211,77,0.15)_140deg,rgba(252,211,77,0)_160deg,rgba(252,211,77,0.15)_180deg,rgba(252,211,77,0)_200deg,rgba(252,211,77,0.15)_220deg,rgba(252,211,77,0)_240deg,rgba(252,211,77,0.15)_260deg,rgba(252,211,77,0)_280deg,rgba(252,211,77,0.15)_300deg,rgba(252,211,77,0)_320deg,rgba(252,211,77,0.15)_340deg,rgba(252,211,77,0)_360deg)] rounded-full blur-3xl"
        />
        <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full scale-75 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(252,211,77,0)_0deg,rgba(252,211,77,0.1)_45deg,rgba(252,211,77,0)_90deg,rgba(252,211,77,0.1)_135deg,rgba(252,211,77,0)_180deg,rgba(252,211,77,0.1)_225deg,rgba(252,211,77,0)_270deg,rgba(252,211,77,0.1)_315deg,rgba(252,211,77,0)_360deg)] rounded-full blur-3xl"
        />
      </div>

      {/* Floating Sparkles around the box */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none z-10">
        {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
                key={i}
                className="absolute w-1 h-1 bg-yellow-200 rounded-full shadow-[0_0_4px_2px_rgba(253,224,71,0.6)]"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                    opacity: [0, 1, 0], 
                    scale: [0, 1.5, 0],
                    y: [0, -60 - Math.random() * 40],
                    x: Math.random() * 60 - 30
                }}
                transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeOut"
                }}
                style={{
                    left: `${50 + (Math.random() * 60 - 30)}%`,
                    top: `${60 + (Math.random() * 40 - 20)}%`,
                }}
            />
        ))}
      </div>

      {/* Introduction Text - Improved spacing */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center mb-6 md:mb-10 relative z-20"
      >
        <h1 className="font-['Dancing_Script'] text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-600 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] mb-2">
          Xuân Bính Ngọ
        </h1>
        <div className="flex items-center justify-center gap-4 opacity-90">
            <div className="h-[1px] w-8 md:w-16 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
            <p className="font-['Montserrat'] text-yellow-100 text-[10px] md:text-sm tracking-[0.4em] uppercase font-light">
            2026
            </p>
            <div className="h-[1px] w-8 md:w-16 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
        </div>
      </motion.div>

      {/* Interactive Box Container */}
      <motion.div
        className="relative cursor-pointer group z-20"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
      >
        {/* Glow Effect behind box */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 md:w-60 h-40 md:h-60 bg-gradient-to-r from-red-600/50 to-yellow-600/30 rounded-full blur-[40px] md:blur-[60px] animate-pulse"></div>

        {/* The Box - Slightly smaller on mobile to fit better */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative w-32 h-32 md:w-48 md:h-48"
        >
          {/* Lid (Nắp hộp) */}
          <motion.div
            className="absolute -top-8 md:-top-12 left-0 w-full z-20 transform-style-3d origin-bottom"
            animate={{
              rotateZ: [0, 1.5, -1.5, 0],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              repeatDelay: 2.5
            }}
          >
            {/* Lid Body */}
            <div className="h-10 md:h-14 w-[106%] -ml-[3%] bg-gradient-to-r from-red-800 via-red-600 to-red-800 rounded-lg shadow-2xl border-b-4 border-red-950 flex items-center justify-center relative">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
               {/* Lid Ribbon Horizontal */}
               <div className="h-full w-6 md:w-10 gold-gradient shadow-lg border-x border-yellow-300/30 flex justify-center items-center">
                    <div className="w-[1px] h-full bg-yellow-100/30"></div>
               </div>
            </div>

            {/* Bow (Nơ) */}
            <div className="absolute -top-10 md:-top-14 left-1/2 -translate-x-1/2 w-full flex justify-center filter drop-shadow-xl">
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-full rounded-br-none border-[8px] md:border-[12px] border-yellow-400 gold-gradient transform rotate-[35deg] translate-y-3 md:translate-y-4"></div>
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-full rounded-bl-none border-[8px] md:border-[12px] border-yellow-400 gold-gradient transform -rotate-[35deg] translate-y-3 md:translate-y-4"></div>
              <div className="absolute top-7 md:top-10 flex w-full justify-center space-x-4 md:space-x-6">
                  <div className="w-2 md:w-3 h-8 md:h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 transform rotate-12 rounded-b-lg"></div>
                  <div className="w-2 md:w-3 h-8 md:h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 transform -rotate-12 rounded-b-lg"></div>
              </div>
              <div className="absolute top-6 md:top-8 w-7 h-7 md:w-9 md:h-9 gold-gradient rounded-full shadow-inner z-10 border border-yellow-200/40"></div>
            </div>
          </motion.div>

          {/* Box Body (Thân hộp) */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-red-700 to-red-950 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-red-950 flex justify-center overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
             {/* Body Ribbon Vertical */}
             <div className="h-full w-6 md:w-10 gold-gradient shadow-md border-x border-yellow-300/20 flex justify-center">
                 <div className="w-[1px] h-full bg-yellow-100/20"></div>
             </div>
             <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
          </div>
          
        </motion.div>
        
        {/* Helper Text */}
        <motion.div 
          className="absolute -bottom-12 md:-bottom-20 left-0 w-full text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <span className="inline-block px-6 py-2 md:px-8 md:py-3 bg-gradient-to-r from-red-900/90 to-red-800/90 backdrop-blur-md border border-yellow-500/40 rounded-full text-yellow-200 text-[10px] md:text-sm font-bold tracking-widest shadow-lg uppercase animate-pulse">
            Happy New Year!
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};