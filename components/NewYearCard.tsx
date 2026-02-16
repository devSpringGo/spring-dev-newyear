import React, { useEffect, useState, useRef } from 'react';
import { CardConfig } from '../types';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface NewYearCardProps {
  config: CardConfig;
}

// Falling Apricot Blossom (Hoa Mai)
const ApricotBlossom: React.FC<{ delay: number }> = ({ delay }) => (
    <motion.div
        initial={{ y: -20, opacity: 0, rotate: 0 }}
        animate={{ 
            y: 800, 
            opacity: [0, 1, 1, 0],
            rotate: [0, 90, 180, 270],
            x: [0, 40, -40, 20]
        }}
        transition={{ 
            duration: 12, 
            delay: delay, 
            repeat: Infinity,
            ease: "linear"
        }}
        className="absolute w-3 h-3 md:w-4 md:h-4 pointer-events-none z-30"
        style={{ left: `${Math.random() * 100}%` }}
    >
        <svg viewBox="0 0 24 24" fill="#FCD34D" className="w-full h-full drop-shadow-sm">
            <path d="M12 2L14.5 9.5H22L16 14L18.5 21.5L12 17L5.5 21.5L8 14L2 9.5H9.5L12 2Z" />
        </svg>
    </motion.div>
);

export const NewYearCard: React.FC<NewYearCardProps> = ({ config }) => {
  const [typedMessage, setTypedMessage] = useState('');
  const [currentDate, setCurrentDate] = useState(new Date());
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt Logic
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-3deg", "3deg"]);
  const shine = useTransform(mouseX, [-0.5, 0.5], ["0%", "80%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (rect) {
          x.set((e.clientX - rect.left) / rect.width - 0.5);
          y.set((e.clientY - rect.top) / rect.height - 0.5);
      }
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Typing effect with auto-scroll
  useEffect(() => {
    let i = 0;
    const speed = 35; 
    const fullMessage = config.message;
    setTypedMessage('');

    const startTimeout = setTimeout(() => {
        const typingInterval = setInterval(() => {
        if (i < fullMessage.length) {
            setTypedMessage((prev) => prev + fullMessage.charAt(i));
            i++;
            // Auto scroll to bottom while typing
            if (scrollRef.current) {
                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }
        } else {
            clearInterval(typingInterval);
        }
        }, speed);
        return () => clearInterval(typingInterval);
    }, 1200);

    return () => clearTimeout(startTimeout);
  }, [config.message]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative z-20 perspective-1000">
      
      {/* 
         Responsive Layout Strategy:
         - Mobile: h-[80vh] ensures it fits within typical mobile browser viewports (accounting for URL bars).
         - Desktop: h-[550px] is a standard elegant card size.
         - Width: max-w-[360px] on mobile prevents touching edges.
      */}
      <motion.div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ scale: 0.8, opacity: 0, rotateX: 60 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        className="w-full max-w-[350px] md:max-w-4xl bg-[#fffdf5] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden flex flex-col md:flex-row h-[80vh] md:h-[550px]"
      >
        {/* Shine Overlay */}
        <motion.div 
            className="absolute inset-0 pointer-events-none z-50 opacity-20 mixed-blend-overlay"
            style={{ background: useTransform(shine, (v) => `linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.6) ${v}, transparent 70%)`) }}
        />

        {/* Falling Flowers */}
        {Array.from({ length: 12 }).map((_, i) => (<ApricotBlossom key={i} delay={i * 0.8} />))}

        {/* === LEFT PANEL (Red) === 
            Mobile: Top 35% height
            Desktop: Left 35% width
        */}
        <div className="w-full h-[35%] md:w-[35%] md:h-full flex-shrink-0 bg-[#7f1d1d] text-yellow-50 relative overflow-hidden flex flex-col justify-center items-center py-4 px-4 shadow-xl z-20 border-b-2 md:border-b-0 md:border-r-2 border-red-900/50">
            {/* Background Textures */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/black-felt.png')]"></div>
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/oriental-tiles.png')]"></div>
            <div className="absolute inset-2 border border-yellow-500/20 rounded-lg pointer-events-none"></div>

            <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 text-center w-full flex flex-col items-center justify-center h-full"
            >
                {/* Year Badge */}
                <div className="inline-flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-full border border-yellow-400/30 bg-black/20 backdrop-blur-sm mb-2 md:mb-6 shadow-lg">
                     <span className="font-['Montserrat'] font-bold text-sm md:text-lg text-yellow-400">2026</span>
                </div>

                {/* Clock */}
                <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl font-bold mb-1 md:mb-2 text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-yellow-500 drop-shadow-sm tracking-wide">
                    {formatTime(currentDate)}
                </h2>
                <div className="h-[1px] w-12 md:w-16 bg-yellow-500/40 mx-auto my-1 md:my-4"></div>
                <p className="font-['Dancing_Script'] text-base md:text-2xl text-yellow-100/80 capitalize">
                    {formatDate(currentDate)}
                </p>

                {/* Mobile: Hide recipient here to save space, show in body. Desktop: Show here. */}
                <div className="hidden md:block mt-8 w-full px-4">
                     <div className="bg-black/20 p-4 rounded-lg border border-yellow-600/20 backdrop-blur-sm">
                        <p className="font-['Montserrat'] text-[10px] uppercase tracking-widest text-yellow-400/60 mb-2">Gửi đến</p>
                        <h3 className="font-['Dancing_Script'] text-2xl text-yellow-100 line-clamp-2 leading-tight">
                            {config.recipient}
                        </h3>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* === RIGHT PANEL (Cream) === 
            Mobile: Bottom 65% height
            Desktop: Right 65% width
        */}
        <div className="w-full h-[65%] md:w-[65%] md:h-full bg-[#fffdf5] relative flex flex-col p-4 md:p-10 paper-texture">
            {/* Border Decoration */}
            <div className="absolute inset-2 md:inset-4 border border-double border-red-900/10 pointer-events-none rounded-lg"></div>
            <div className="absolute top-0 right-0 w-24 h-24 opacity-10 pointer-events-none rotate-90">
                <img src="https://www.transparenttextures.com/patterns/flower-trail.png" alt="decor" className="w-full h-full object-cover mix-blend-multiply" />
            </div>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="mb-2 md:mb-6 text-center relative z-10 flex-shrink-0"
            >
                <h1 className="font-['Playfair_Display'] text-2xl md:text-5xl text-red-900 font-bold tracking-tight">
                    Happy <span className="text-yellow-600/90 italic font-serif font-normal">New Year</span>
                </h1>
                <div className="flex justify-center items-center gap-2 mt-1 md:mt-2 opacity-60">
                     <span className="h-[1px] w-6 md:w-8 bg-red-800"></span>
                     <span className="text-[10px] md:text-xs text-red-800 font-serif italic">Xuân Bính Ngọ</span>
                     <span className="h-[1px] w-6 md:w-8 bg-red-800"></span>
                </div>
            </motion.div>

            {/* Mobile Recipient (Shown here only on mobile) */}
            <div className="md:hidden text-center mb-3 flex-shrink-0">
                <p className="font-['Dancing_Script'] text-lg text-red-800/70">Gửi: {config.recipient}</p>
            </div>

            {/* Message Area - Scrollable */}
            <div className="flex-grow relative z-10 flex flex-col overflow-hidden min-h-0">
                <div 
                    ref={scrollRef}
                    className="w-full h-full overflow-y-auto pr-2 custom-scrollbar"
                >
                    <p className="font-['Dancing_Script'] text-[17px] md:text-2xl leading-relaxed md:leading-loose text-gray-800 text-justify md:text-justify drop-shadow-sm whitespace-pre-line px-1">
                        {typedMessage}
                        <motion.span 
                            animate={{ opacity: [0, 1, 0] }} 
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="text-red-600 inline-block ml-1"
                        >🖊</motion.span>
                    </p>
                </div>
            </div>

            {/* Footer */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 1 }}
                className="mt-2 md:mt-6 flex justify-end items-center relative z-10 flex-shrink-0 pt-2 border-t border-red-100/50"
            >
                <div className="text-right mr-3">
                    <p className="font-['Montserrat'] text-[7px] md:text-[9px] text-gray-500 uppercase tracking-widest mb-0.5">Thân gửi</p>
                    <p className="font-['Dancing_Script'] text-lg md:text-2xl font-bold text-red-800">
                        {config.sender}
                    </p>
                </div>
                <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-red-700/80 rounded-sm flex items-center justify-center transform rotate-12 opacity-80 mix-blend-multiply bg-red-50">
                    <span className="text-red-700 font-bold text-[9px] md:text-[10px] uppercase border border-red-700 p-[1px] leading-none">Phúc</span>
                </div>
            </motion.div>
        </div>
      </motion.div>
    </div>
  );
};