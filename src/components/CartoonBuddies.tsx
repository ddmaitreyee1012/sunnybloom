import React, { useState, useEffect } from 'react';

interface CartoonBuddiesProps {
  onPlaySound?: (frequency: number, duration?: number) => void;
}

export default function CartoonBuddies({ onPlaySound }: CartoonBuddiesProps) {
  const [activeSpeech, setActiveSpeech] = useState<string>("Welcome to SunnyBloom Palace! 🌟");
  const [jumpCount, setJumpCount] = useState({
    flower: false,
    mushroom: false,
    lily: false,
    bubble: false
  });
  const [particleSparkles, setParticleSparkles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);

  const welcomeLines = [
    "Welcome to SunnyBloom Palace! Let's play! 🌟",
    "Enter your email to step into our magical bio-dome chambers! 🗝️",
    "Tap us to watch us jump and hear magical synth tones! 🎵",
    "A sunny hybrid world of Yellow, Green, Blue & Pink is waiting for you! 💖",
    "Hi there, friend! Let's make some flowers bloom together! 🌸"
  ];

  useEffect(() => {
    const speechInterval = setInterval(() => {
      const idx = Math.floor(Math.random() * welcomeLines.length);
      setActiveSpeech(welcomeLines[idx]);
    }, 5000);
    return () => clearInterval(speechInterval);
  }, []);

  const triggerJump = (character: 'flower' | 'mushroom' | 'lily' | 'bubble') => {
    // Sound feedback
    if (onPlaySound) {
      const frequencies = {
        flower: 440,     // A4 note
        mushroom: 523.25, // C5 note
        lily: 659.25,    // E5 note
        bubble: 783.99    // G5 note
      };
      onPlaySound(frequencies[character], 0.25);
    }

    // Toggle Jump Animation
    setJumpCount(prev => ({ ...prev, [character]: true }));
    setTimeout(() => {
      setJumpCount(prev => ({ ...prev, [character]: false }));
    }, 600);

    // Create colorful yellow, green, blue, pink sparkles!
    const colors = ['#FFEB3B', '#4CAF50', '#03A9F4', '#E91E63'];
    const newSparkles = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 80 - 40,
      y: Math.random() * -60 - 20,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticleSparkles(prev => [...prev.slice(-18), ...newSparkles]);
  };

  return (
    <div id="cartoon-playzone" className="w-full bg-gradient-to-br from-yellow-100/60 via-green-100/50 via-sky-100/50 to-pink-100/60 rounded-[32px] border-2 border-dashed border-pink-300/60 p-6 shadow-md relative overflow-hidden flex flex-col items-center">
      
      {/* Dynamic Animated Bubble Floating Background (Yellow, Green, Blue, Pink) */}
      <div id="floating-orbs" className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute w-8 h-8 rounded-full bg-yellow-300/30 -bottom-4 left-[15%] animate-bubble" style={{ animationDelay: '0s', animationDuration: '8s' }} />
        <div className="absolute w-12 h-12 rounded-full bg-green-300/20 -bottom-6 left-[40%] animate-bubble" style={{ animationDelay: '2s', animationDuration: '10s' }} />
        <div className="absolute w-10 h-10 rounded-full bg-sky-300/30 -bottom-5 left-[65%] animate-bubble" style={{ animationDelay: '4s', animationDuration: '7s' }} />
        <div className="absolute w-9 h-9 rounded-full bg-pink-300/30 -bottom-4 left-[85%] animate-bubble" style={{ animationDelay: '1s', animationDuration: '9s' }} />
      </div>

      {/* Cloud-like speech bubble */}
      <div className="relative z-10 w-full mb-6 max-w-sm">
        <div className="bg-white/90 shadow-lg border border-pink-100 px-4 py-3 rounded-2xl text-center relative animate-pulse-gentle transition-all duration-300">
          <p className="text-neutral-800 text-xs font-black tracking-wide leading-relaxed">
            {activeSpeech}
          </p>
          {/* Stem of speech bubble */}
          <div className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white/90" />
        </div>
      </div>

      {/* Main jumping/living playground with vertical movement */}
      <div className="relative z-10 flex items-end justify-around w-full h-[150px] px-2 mb-2">
        
        {/* CHARACTER 1: Sunny Sunflower (Canary Yellow) */}
        <div 
          onClick={() => triggerJump('flower')} your-id="sunflower-buddy"
          className={`group flex flex-col items-center cursor-pointer transition-transform duration-100 select-none ${
            jumpCount.flower ? 'animate-cartoon-jump' : 'hover:-translate-y-1.5'
          }`}
        >
          <div className="relative w-16 h-16">
            {/* Petals */}
            <div className="absolute inset-0 bg-yellow-400 rounded-full animate-spin duration-[24s] border border-yellow-500/50 opacity-90 shadow-sm" />
            <div className="absolute inset-2 bg-yellow-500 rounded-full flex items-center justify-center border border-amber-600/35">
              {/* Face */}
              <div className="flex flex-col items-center justify-center">
                <div className="flex gap-2">
                  <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                </div>
                <div className="w-4 h-2 bg-pink-500 rounded-b-full border-t border-pink-600/40 mt-1" />
              </div>
            </div>
            {/* Blushing cheeks */}
            <div className="absolute top-[28px] left-[15px] w-2 h-1 bg-red-400/70 rounded-full" />
            <div className="absolute top-[28px] right-[15px] w-2 h-1 bg-red-400/70 rounded-full" />
          </div>
          <span className="text-[10px] font-black text-amber-900 bg-yellow-200/90 px-2 py-0.5 rounded-full border border-yellow-300 mt-1 shadow-sm">
            Sunny 🌻
          </span>
        </div>

        {/* CHARACTER 2: Minty Shroom (Grass Green) */}
        <div 
          onClick={() => triggerJump('mushroom')} your-id="mushroom-buddy"
          className={`group flex flex-col items-center cursor-pointer transition-transform duration-100 select-none ${
            jumpCount.mushroom ? 'animate-cartoon-jump' : 'hover:-translate-y-1.5'
          }`}
          style={{ animationDelay: '0.15s' }}
        >
          <div className="relative w-14 h-16 flex flex-col items-center">
            {/* Cap */}
            <div className="w-14 h-9 bg-green-500 rounded-t-full border border-green-600 relative overflow-hidden flex justify-around p-1 shadow-sm z-10">
              <div className="w-2.5 h-2.5 bg-white rounded-full mt-1" />
              <div className="w-2 h-2 bg-white rounded-full mt-3" />
              <div className="w-2.5 h-2.5 bg-white rounded-full mt-0.5" />
            </div>
            {/* Stem */}
            <div className="w-8 h-8 bg-neutral-100 border border-neutral-300 rounded-b-md z-0 flex items-center justify-center -mt-1 shadow-inner">
              {/* Cute Eyes */}
              <div className="flex gap-1.5 mt-[-6px]">
                <div className="w-1 h-2 bg-neutral-900 rounded-full" />
                <div className="w-1 h-2 bg-neutral-900 rounded-full" />
              </div>
            </div>
          </div>
          <span className="text-[10px] font-black text-green-900 bg-green-200/95 px-2 py-0.5 rounded-full border border-green-300 mt-1 shadow-sm">
            Minty 🍄
          </span>
        </div>

        {/* CHARACTER 3: Lilac Lily (Floral Pink) */}
        <div 
          onClick={() => triggerJump('lily')} your-id="lily-buddy"
          className={`group flex flex-col items-center cursor-pointer transition-transform duration-100 select-none ${
            jumpCount.lily ? 'animate-cartoon-jump' : 'hover:-translate-y-1.5'
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          <div className="relative w-14 h-16 flex flex-col items-center justify-end">
            {/* Tulip petals block */}
            <div className="w-12 h-11 bg-pink-500 rounded-b-2xl rounded-t-lg relative flex items-center justify-center border border-pink-650 shadow-sm z-10 animate-pulse-gentle">
              {/* Inner Petal overlay */}
              <div className="absolute top-0 left-[2px] w-4 h-6 bg-pink-400 rotate-[-15deg] rounded-b-xl" />
              <div className="absolute top-0 right-[2px] w-4 h-6 bg-pink-400 rotate-[15deg] rounded-b-xl" />
              
              {/* Tiny Face */}
              <div className="flex flex-col items-center mt-2 z-20">
                <div className="flex gap-1.5">
                  <div className="w-1 h-1 bg-neutral-900 rounded-full" />
                  <div className="w-1 h-1 bg-neutral-900 rounded-full" />
                </div>
                <div className="w-3 h-1.5 border-b-2 border-neutral-900 rounded-b-full mt-0.5" />
              </div>
            </div>
            {/* Stem & leaf */}
            <div className="w-1.5 h-4 bg-green-500 border-x border-green-600 flex items-center relative z-0">
              <div className="absolute right-[-8px] top-[-2px] w-4 h-2 bg-green-400 rounded-full rotate-45 border border-green-500" />
            </div>
          </div>
          <span className="text-[10px] font-black text-pink-900 bg-pink-200/95 px-2 py-0.5 rounded-full border border-pink-300 mt-1 shadow-sm">
            Lily 🌸
          </span>
        </div>

        {/* CHARACTER 4: Float Bubble (Sky Blue) */}
        <div 
          onClick={() => triggerJump('bubble')} your-id="bubble-buddy"
          className={`group flex flex-col items-center cursor-pointer transition-transform duration-100 select-none ${
            jumpCount.bubble ? 'animate-cartoon-jump' : 'hover:-translate-y-1.5'
          }`}
          style={{ animationDelay: '0.45s' }}
        >
          <div className="relative w-12 h-16 flex flex-col items-center justify-end">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-sky-400 to-sky-200 border-2 border-sky-300 flex items-center justify-center shadow-lg relative">
              {/* Highlight shine */}
              <div className="absolute top-1 left-2 w-2 h-2 bg-white rounded-full opacity-70" />
              {/* Cute face */}
              <div className="flex flex-col items-center">
                <div className="flex gap-1">
                  <span className="text-[6px]">👀</span>
                </div>
                <span className="text-[6px] font-bold text-sky-800 leading-none">Hi!</span>
              </div>
            </div>
            {/* String to dangle */}
            <div className="w-0.5 h-5 bg-sky-300 animate-wiggle origin-top" />
          </div>
          <span className="text-[10px] font-black text-sky-900 bg-sky-200/95 px-2 py-0.5 rounded-full border border-sky-300 mt-1 shadow-sm">
            Bubbly 🎈
          </span>
        </div>

      </div>

      {/* Little Walking Mario buddy crossing the grass screen path */}
      <div className="w-full relative h-10 border-t-2 border-green-500/35 bg-green-100/40 rounded-b-2xl overflow-hidden flex items-center">
        {/* Animated Green meadow hills background */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-green-400/20" />
        <div className="absolute bottom-0 inset-x-0 flex justify-between px-6 pointer-events-none text-green-600/40 text-xs">
          <span>🌱</span><span>🍀</span><span>🌿</span><span>🌱</span><span>🍀</span>
        </div>

        {/* Crossing Cartoon buddy runner container */}
        <div className="absolute left-0 bottom-[-4px] animate-running-cartoons flex items-center gap-1">
          <div className="w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center shadow-sm text-xs animate-bounce" style={{ animationDuration: '0.4s' }}>
            🐥
          </div>
          <span className="text-[8px] bg-yellow-400 text-amber-950 px-1 rounded font-bold uppercase tracking-wider scale-90">
            Welcome!
          </span>
        </div>
      </div>

      {/* Render Dynamic Click Sparkle Particles (Yellow, Green, Blue, Pink) */}
      {particleSparkles.map((p) => (
        <span
          key={p.id}
          className="absolute text-sm pointer-events-none animate-particle-spark font-bold"
          style={{
            left: `calc(50% + ${p.x}px)`,
            bottom: `calc(40px + ${p.y}px)`,
            color: p.color
          }}
        >
          ✨
        </span>
      ))}

    </div>
  );
}
