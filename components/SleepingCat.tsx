import React from 'react';

export const SleepingCat: React.FC = () => {
  return (
    <div className="relative w-16 h-12 group cursor-pointer" title="Zzz...">
      {/* 
        Cat in 'Loaf' position (Pain de viande).
        Compact, tail tucked in, very stable visually.
      */}
      <svg viewBox="0 0 32 24" className="w-full h-full drop-shadow-md z-10" fill="none" shapeRendering="crispEdges">
        
        {/* Main Body (Loaf shape) */}
        <path d="M8 12H24V22H8V12Z" fill="#D6BCFA" /> {/* Center */}
        <path d="M4 14H8V22H4V14Z" fill="#D6BCFA" /> {/* Bum (Left) */}
        <path d="M24 14H28V22H24V14Z" fill="#D6BCFA" /> {/* Chest (Right) */}
        
        {/* Head (Slightly higher) */}
        <path d="M22 8H30V16H22V8Z" fill="#D6BCFA" />
        <path d="M23 5H25V8H23V5Z" fill="#D6BCFA" /> {/* Ear L */}
        <path d="M27 5H29V8H27V5Z" fill="#D6BCFA" /> {/* Ear R */}
        
        {/* Face */}
        <rect x="24" y="11" width="2" height="1" fill="#553C9A" /> {/* Eye L */}
        <rect x="27" y="11" width="2" height="1" fill="#553C9A" /> {/* Eye R */}
        <rect x="26" y="13" width="1" height="1" fill="#F687B3" /> {/* Nose */}

        {/* Tail (Tucked around the bum/side) */}
        <path d="M2 18H4V20H2V18Z" fill="#9F7AEA" />
        <path d="M4 20H8V22H4V20Z" fill="#9F7AEA" />

        {/* Paws (Tucked under) */}
        <rect x="24" y="22" width="4" height="1" fill="#FFF" />
        
        {/* Zzz Animation */}
        <g className="opacity-0 group-hover:opacity-100 transition-opacity">
            <text x="28" y="6" className="text-[8px] fill-white animate-bounce font-pixel">z</text>
            <text x="32" y="3" className="text-[10px] fill-white animate-bounce delay-75 font-pixel">Z</text>
        </g>
      </svg>
    </div>
  );
};