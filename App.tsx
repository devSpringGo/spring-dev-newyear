import React, { useState, useRef } from 'react';
import { GiftBox } from './components/GiftBox';
import { NewYearCard } from './components/NewYearCard';
import { CardConfig } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';

// Icons
import { Volume2, VolumeX } from 'lucide-react';

// Hardcoded Beautiful Configuration
const APP_CONFIG: CardConfig = {
  recipient: "Bạn của tôi",
  sender: "Xuân Tiến",
  message: "    Năm tháng thoi đưa, xuân Bính Ngọ 2026 đã tới rồi và bạn và tôi vẫn ở đây. \nCảm ơn bạn đã luôn đồng hành và là một phần ý nghĩa trong hành trình của tôi. Mến chúc bạn và gia đình một năm mới thật nhiều sức khỏe, tâm hồn an nhiên và vạn sự viên mãn.\nMong rằng năm nay sẽ dịu dàng và rực rỡ với bạn như những đóa hoa xuân!"
};

// Couplet Component (Câu Đối)
const Couplet: React.FC<{ text: string; side: 'left' | 'right' }> = ({ text, side }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: -50, rotate: 0 }}
            animate={{ 
                opacity: 1, 
                y: 0,
                rotate: [2, -2, 2] // Lắc lư nhẹ qua lại
            }}
            transition={{ 
                opacity: { delay: 2, duration: 1 },
                y: { delay: 2, duration: 1 },
                rotate: { delay: 3, duration: 6, repeat: Infinity, ease: "easeInOut" } // Lặp lại vô tận
            }}
            style={{ transformOrigin: "top center" }} // Xoay từ điểm treo
            className={`hidden lg:flex flex-col items-center absolute top-[10%] ${side === 'left' ? 'left-4 xl:left-12' : 'right-4 xl:right-12'} z-0 w-12 xl:w-16 bg-red-800 border-2 border-yellow-500 shadow-2xl py-4 rounded-b-lg`}
        >
            {/* Hanger */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-1 h-4 bg-yellow-600"></div>
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-yellow-500 shadow-md"></div>

            {/* Text Vertical */}
            <div className="flex flex-col gap-1 xl:gap-2 text-center">
                {text.split(' ').map((word, i) => (
                    <span key={i} className="font-['Playfair_Display'] font-bold text-lg xl:text-xl text-yellow-300 uppercase drop-shadow-md">
                        {word}
                    </span>
                ))}
            </div>

            {/* Decorative Tassel */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center">
                 <div className="w-1 h-6 bg-red-700"></div>
                 <div className="w-8 h-8 rounded-full border-2 border-yellow-500 bg-red-900 flex items-center justify-center">
                    <span className="text-yellow-500 text-xs">福</span>
                 </div>
                 <div className="w-full flex justify-center mt-[-2px]">
                     {Array.from({length: 5}).map((_, i) => (
                         <div key={i} className="w-[2px] h-8 bg-red-600 mx-[1px]"></div>
                     ))}
                 </div>
            </div>
        </motion.div>
    );
};

// Mobile Ornament Component (Khánh treo cho điện thoại)
const MobileOrnament: React.FC<{ side: 'left' | 'right'; text: string; delay: number }> = ({ side, text, delay }) => (
    <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: [3, -3, 3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay }}
        style={{ transformOrigin: "top center" }}
        className={`absolute top-[-10px] ${side === 'left' ? 'left-4' : 'right-4'} z-20 lg:hidden flex flex-col items-center`}
    >
        {/* String */}
        <div className="w-[2px] h-16 bg-yellow-600/80"></div>
        
        {/* Knot Body */}
        <div className="w-10 h-10 bg-red-900 rotate-45 border-2 border-yellow-400 shadow-lg flex items-center justify-center relative z-10">
            <div className="w-8 h-8 border border-yellow-500/50 flex items-center justify-center">
                 <span className="-rotate-45 font-['Playfair_Display'] font-bold text-yellow-300 text-sm">{text}</span>
            </div>
        </div>

        {/* Tassel */}
        <div className="flex flex-col items-center -mt-1">
            <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full relative z-10"></div>
            <div className="w-full flex justify-center mt-0">
                 <div className="w-4 h-8 bg-gradient-to-b from-red-700 to-red-900 rounded-b-md opacity-90"></div>
            </div>
        </div>
    </motion.div>
);

// Mobile-only Falling Characters (Chữ Hán rơi)
const FallingCharacter: React.FC<{ char: string; delay: number }> = ({ char, delay }) => {
    const duration = 15 + Math.random() * 10;
    const initialX = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 80; // Horizontal drift in vw

    return (
        <motion.div
            initial={{ y: -100, x: `${initialX}vw`, opacity: 0, rotate: 0 }}
            animate={{
                y: '100vh',
                x: `${initialX + drift}vw`,
                opacity: [0, 0.6, 0.6, 0],
                rotate: [0, (Math.random() - 0.5) * 60, 0]
            }}
            transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: "linear"
            }}
            className="absolute top-0 left-0 text-yellow-500 font-serif text-3xl pointer-events-none z-10 lg:hidden"
            style={{
                textShadow: '0 0 10px rgba(252, 211, 77, 0.4)'
            }}
        >
            {char}
        </motion.div>
    );
};

const App: React.FC = () => {
  const [stage, setStage] = useState<'gift' | 'card'>('gift');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const triggerFireworks = (x: number, y: number) => {
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };
    
    // Convert coordinates to normalized 0-1 range for canvas-confetti
    const xNorm = x / window.innerWidth;
    const yNorm = y / window.innerHeight;

    confetti({
      ...defaults,
      particleCount: 50,
      origin: { x: xNorm, y: yNorm },
      colors: ['#FFE15D', '#FF4C29', '#FFFFFF', '#FFD700']
    });
  };

  const handleGlobalClick = (e: React.MouseEvent) => {
      // Only trigger manual fireworks in card stage to avoid distracting from gift
      if (stage === 'card') {
          triggerFireworks(e.clientX, e.clientY);
      }
  };

  const handleOpenGift = () => {
    // 1. Play Music
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      // We rely on the onClick event to allow playback
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.error("Audio playback failed:", error);
          });
      }
    }
    
    // 2. Trigger visual transition
    setTimeout(() => {
        setStage('card');
        // Big opening explosion
        const duration = 3000;
        const end = Date.now() + duration;
        const frame = () => {
            confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#EF4444', '#FCD34D'] });
            confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#EF4444', '#FCD34D'] });
            if (Date.now() < end) requestAnimationFrame(frame);
        };
        frame();
    }, 500);
  };

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent fireworks triggering
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Resume playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div 
        className="min-h-screen relative overflow-hidden font-sans text-gray-900 bg-[#2b0505] cursor-pointer"
        onClick={handleGlobalClick}
    >
      {/* Background Layer: Deep Night Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0202] via-[#2b0505] to-[#3f0a0a] z-0"></div>

      {/* Mobile-only Shimmering Background */}
      <motion.div
          className="absolute inset-0 z-0 lg:hidden bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-repeat"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.05, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Mobile-only Falling Characters */}
      <div className="lg:hidden">
          {['福', '祿', '壽', '安', '康'].map((char, i) => (
              <FallingCharacter key={i} char={char} delay={i * 4.5} />
          ))}
      </div>

      {/* Mobile Decorations: Hanging Ornaments (Chỉ hiện trên mobile) */}
      <MobileOrnament side="left" text="Tết" delay={0} />
      <MobileOrnament side="right" text="Xuân" delay={1.5} />

      {/* Tet Decoration: Vertical Couplets (Câu Đối) - Visible on Large Screens */}
      <AnimatePresence>
        {stage === 'card' && (
            <>
                <Couplet side="left" text="Tết Đến An Khang" />
                <Couplet side="right" text="Xuân Sang Thịnh Vượng" />
            </>
        )}
      </AnimatePresence>

      {/* Floating Lanterns Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
         {Array.from({ length: 15 }).map((_, i) => (
            <motion.div 
                key={i}
                initial={{ y: window.innerHeight + 100, opacity: 0 }}
                animate={{ 
                    y: -200, 
                    opacity: [0, 0.8, 0],
                    x: Math.random() * 50 - 25,
                    rotate: [-5, 5, -5] // Lồng đèn xoay nhẹ khi bay
                }}
                transition={{ 
                    duration: Math.random() * 15 + 20, 
                    repeat: Infinity, 
                    delay: Math.random() * 20,
                    ease: "linear"
                }}
                className="absolute flex flex-col items-center"
                style={{
                    left: `${Math.random() * 100}%`,
                    scale: Math.random() * 0.5 + 0.5
                }}
            >
                {/* Lantern Body */}
                <div className="w-6 h-10 md:w-8 md:h-12 bg-gradient-to-b from-yellow-200 to-orange-500 rounded-t-lg rounded-b-md blur-[1px] opacity-80"></div>
                {/* Glow */}
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-400 rounded-full blur-xl -mt-8 md:-mt-10 opacity-60"></div>
            </motion.div>
         ))}
      </div>

      {/* Audio Element with Multiple Sources for Reliability */}
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
        onError={(e) => console.error("Audio Error:", e.currentTarget.error)}
      >
        <source src="music.mp3" type="audio/mpeg" />
      </audio>

      {/* Floating Music Control */}
      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={toggleMusic}
        className="fixed top-4 right-4 md:top-6 md:right-6 z-50 p-2 md:p-3 bg-black/30 backdrop-blur-md rounded-full text-yellow-100 hover:bg-yellow-500 hover:text-red-900 transition-all border border-yellow-500/30 shadow-lg"
        title={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
      >
        {isPlaying ? <Volume2 size={20} className="md:w-6 md:h-6" /> : <VolumeX size={20} className="md:w-6 md:h-6" />}
      </motion.button>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {stage === 'gift' ? (
            <motion.div 
                key="gift-scene"
                exit={{ opacity: 0, scale: 2, filter: "blur(20px)" }}
                transition={{ duration: 1 }}
                className="relative z-10 w-full h-full"
            >
                <GiftBox onClick={handleOpenGift} />
            </motion.div>
        ) : (
            <motion.div 
                key="card-scene"
                className="relative z-10 w-full h-screen flex flex-col justify-center items-center"
            >
                <div className="scale-[0.85] md:scale-90 xl:scale-100 origin-center">
                    <NewYearCard config={APP_CONFIG} />
                </div>
                
                {/* Instruction Hint */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 5 }}
                    className="fixed bottom-4 w-full text-center text-yellow-100/30 text-[10px] md:text-xs pointer-events-none"
                >
                    * Bấm vào màn hình để bắn pháo hoa *
                </motion.div>

                {/* Reset Button */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 6 }}
                    onClick={(e) => {
                        e.stopPropagation();
                        setStage('gift');
                        setIsPlaying(false);
                        if(audioRef.current) {
                            audioRef.current.pause();
                            audioRef.current.currentTime = 0;
                        }
                    }}
                    className="fixed bottom-4 right-4 text-white/20 hover:text-white text-[10px] uppercase tracking-widest transition-colors z-50 p-2"
                >
                    Xem lại
                </motion.button>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;