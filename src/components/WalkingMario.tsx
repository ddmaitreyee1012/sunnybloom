import React from 'react';

export default function WalkingMario() {
  return (
    <div id="walking-mario-container" className="relative w-20 h-24 flex-shrink-0 select-none flex items-center justify-center">
      {/* Mario Main Bobbing Body */}
      <div className="absolute w-14 h-20 top-1 animate-mario-bob">
        
        {/* Red Cap */}
        <div className="absolute top-0 left-[-4px] w-[64px] h-[22px] bg-red-600 rounded-t-[14px] rounded-b-[4px] shadow-sm z-30">
          {/* Cap Visor / Peak */}
          <div className="absolute bottom-[1px] right-[-6px] w-[22px] h-[6px] bg-red-700 rounded-r-md"></div>
          {/* White Circle Badge with 'M' */}
          <div className="absolute top-[2px] left-[18px] w-4 h-4 bg-white rounded-full flex items-center justify-center border border-red-500 shadow-sm">
            <span className="text-[9px] font-black leading-none text-red-600" style={{ fontFamily: 'sans-serif' }}>M</span>
          </div>
        </div>

        {/* Brown Side Hair */}
        <div className="absolute top-[16px] left-[-3px] w-[14px] h-[16px] bg-amber-950 rounded-l-[4px] rounded-br-[6px] z-20"></div>
        <div className="absolute top-[17px] right-[-3px] w-[12px] h-[14px] bg-amber-950 rounded-r-[4px] rounded-bl-[6px] z-20"></div>

        {/* Ears */}
        <div className="absolute top-[21px] left-[-5px] w-[7px] h-[10px] bg-yellow-100 rounded-full border-l border-yellow-200 z-10"></div>
        <div className="absolute top-[21px] right-[-5px] w-[7px] h-[10px] bg-yellow-100 rounded-full border-r border-yellow-200 z-10"></div>

        {/* Peach/Cream Skin Head */}
        <div className="absolute top-[14px] left-[5px] w-[46px] h-[30px] bg-amber-100 rounded-b-[10px] shadow-sm z-10">
          
          {/* Active Big Blue Cartoon Eyes */}
          <div className="absolute top-[5px] left-[10px] flex gap-[12px]">
            {/* Eye Left */}
            <div className="w-[8px] h-[10px] bg-white rounded-full relative flex items-center justify-center border border-neutral-300">
              <div className="w-[4px] h-[6px] bg-blue-600 rounded-full absolute right-[1px]">
                <div className="w-[1.5px] h-[1.5px] bg-white rounded-full absolute top-[1px] left-[1px]"></div>
              </div>
            </div>
            {/* Eye Right */}
            <div className="w-[8px] h-[10px] bg-white rounded-full relative flex items-center justify-center border border-neutral-300">
              <div className="w-[4px] h-[6px] bg-blue-600 rounded-full absolute right-[1px]">
                <div className="w-[1.5px] h-[1.5px] bg-white rounded-full absolute top-[1px] left-[1px]"></div>
              </div>
            </div>
          </div>

          {/* Large Round Nose */}
          <div className="absolute top-[12px] left-[14px] w-[18px] h-[12px] bg-amber-200 rounded-full border border-amber-300/40 shadow-sm z-30"></div>

          {/* Mighty Black Mustache */}
          <div className="absolute bottom-[-1px] left-[5px] w-[36px] h-[8px] bg-neutral-900 rounded-[5px] shadow-sm z-20"></div>
        </div>

        {/* Torso & Overalls Section */}
        <div className="absolute top-[42px] left-[7px] w-[42px] h-[24px] bg-red-600 rounded-b-[4px] z-10">
          
          {/* Blue Overalls Center Body */}
          <div className="absolute bottom-0 left-[6px] w-[30px] h-[21px] bg-blue-600 rounded-t-[5px]">
            {/* Overall Straps */}
            <div className="absolute top-[-3px] left-[2px] w-[6px] h-[10px] bg-blue-600 rounded-t-sm"></div>
            <div className="absolute top-[-3px] right-[2px] w-[6px] h-[10px] bg-blue-600 rounded-t-sm"></div>

            {/* Glowing Golden Yellow Buttons */}
            <div className="absolute top-[4px] left-[3px] w-2 h-2 bg-yellow-400 rounded-full border border-yellow-500 shadow-sm"></div>
            <div className="absolute top-[4px] right-[3px] w-2 h-2 bg-yellow-400 rounded-full border border-yellow-500 shadow-sm"></div>
          </div>

          {/* Left Arm Bobbing */}
          <div className="absolute left-[-6px] top-[1px] w-[10px] h-[18px] bg-red-600 rounded-full origin-top animate-mario-arm-left z-20">
            {/* White Glove */}
            <div className="absolute bottom-[-4px] left-[1px] w-[11px] h-[8px] bg-white rounded-full shadow-sm"></div>
          </div>

          {/* Right Arm Bobbing */}
          <div className="absolute right-[-6px] top-[1px] w-[10px] h-[18px] bg-red-600 rounded-full origin-top animate-mario-arm-right z-20">
            {/* White Glove */}
            <div className="absolute bottom-[-4px] right-[1px] w-[11px] h-[8px] bg-white rounded-full shadow-sm"></div>
          </div>
        </div>

        {/* Animated Left Leg */}
        <div className="absolute top-[64px] left-[8px] w-[14px] h-[15px] bg-blue-700 animate-mario-leg-left z-0 rounded-b-[3px]">
          {/* Brown Shoe */}
          <div className="absolute bottom-[-5px] left-[-2px] w-[18px] h-[8px] bg-neutral-800 hover:bg-neutral-900 rounded-full border-t border-neutral-700"></div>
        </div>

        {/* Animated Right Leg */}
        <div className="absolute top-[64px] right-[8px] w-[14px] h-[15px] bg-blue-700 animate-mario-leg-right z-0 rounded-b-[3px]">
          {/* Brown Shoe */}
          <div className="absolute bottom-[-5px] right-[-2px] w-[18px] h-[8px] bg-neutral-800 hover:bg-neutral-900 rounded-full border-t border-neutral-700"></div>
        </div>

      </div>
    </div>
  );
}
