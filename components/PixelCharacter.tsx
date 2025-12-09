import React from 'react';

// A simple SVG robot character
const RobotSvg = () => (
  <svg width="64" height="64" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
    {/* Head */}
    <rect x="4" y="2" width="8" height="6" fill="#A0AEC0" />
    <rect x="5" y="3" width="2" height="2" fill="#2D3748" /> {/* Eye L */}
    <rect x="9" y="3" width="2" height="2" fill="#2D3748" /> {/* Eye R */}
    <rect x="3" y="4" width="1" height="2" fill="#718096" /> {/* Ear L */}
    <rect x="12" y="4" width="1" height="2" fill="#718096" /> {/* Ear R */}
    <rect x="7" y="1" width="2" height="1" fill="#E53E3E" /> {/* Antenna base */}
    <rect x="7" y="0" width="1" height="1" fill="#E53E3E" /> {/* Antenna tip */}
    
    {/* Body */}
    <rect x="5" y="9" width="6" height="5" fill="#4A5568" />
    <rect x="6" y="10" width="4" height="2" fill="#63B3ED" /> {/* Screen */}
    
    {/* Legs */}
    <rect x="5" y="14" width="2" height="2" fill="#2D3748" />
    <rect x="9" y="14" width="2" height="2" fill="#2D3748" />
    
    {/* Arms */}
    <rect x="3" y="10" width="2" height="3" fill="#A0AEC0" />
    <rect x="11" y="10" width="2" height="3" fill="#A0AEC0" />
  </svg>
);

export const PixelCharacter: React.FC<{ isThinking: boolean }> = ({ isThinking }) => {
  return (
    <div className={`w-16 h-16 transition-transform duration-500 ${isThinking ? 'animate-bounce' : 'animate-walk'}`}>
       <RobotSvg />
       {isThinking && (
         <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex space-x-1">
            <div className="w-1 h-1 bg-yellow-400 animate-pulse"></div>
            <div className="w-1 h-1 bg-yellow-400 animate-pulse delay-75"></div>
            <div className="w-1 h-1 bg-yellow-400 animate-pulse delay-150"></div>
         </div>
       )}
    </div>
  );
};