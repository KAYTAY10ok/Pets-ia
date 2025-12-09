import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { WeatherType } from '../types';

type CharacterType = 'ROBOT' | 'SLIME' | 'BUNNY';

interface InteractiveCharacterProps {
  type: CharacterType;
  startX: number;
  groundLevel: number;
  weather: WeatherType;
  isThinking?: boolean;
}

// --- High Resolution SVGs ---

const SantaHat = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={`absolute w-8 h-8 z-20 pointer-events-none drop-shadow-sm ${className}`} fill="none">
        <path d="M4 18H20V20H4V18Z" fill="white" /> 
        <path d="M6 8H18V18H6V8Z" fill="#E53E3E" />
        <path d="M8 6H16V8H8V6Z" fill="#E53E3E" /> 
        <path d="M10 4H14V6H10V4Z" fill="#E53E3E" />
        <rect x="18" y="10" width="6" height="6" fill="white" rx="3" /> 
    </svg>
);

const SlimeSvg = ({ isBlinking }: { isBlinking: boolean }) => (
  <svg viewBox="0 0 32 32" className="w-12 h-12 drop-shadow-md pointer-events-none" fill="none" shapeRendering="crispEdges">
     <path d="M8 28H24V26H28V20H24V16H28V14H24V10H20V8H12V10H8V14H4V16H8V20H4V26H8V28Z" fill="#2F855A" />
     <path d="M10 26H22V24H24V20H20V16H22V12H20V10H12V12H10V16H12V20H8V24H10V26Z" fill="#48BB78" />
     <rect x="10" y="14" width="4" height="4" fill="#9AE6B4" opacity="0.8" />
     <g className={`${isBlinking ? 'scale-y-0 origin-[50%_70%]' : ''} transition-transform duration-100`}>
        <rect x="12" y="18" width="2" height="4" fill="#1A202C" /> 
        <rect x="20" y="18" width="2" height="4" fill="#1A202C" /> 
     </g>
     <rect x="15" y="21" width="4" height="2" fill="#22543D" opacity="0.4" />
  </svg>
);

const BunnySvg = ({ isBlinking }: { isBlinking: boolean }) => (
  <svg viewBox="0 0 32 32" className="w-12 h-12 drop-shadow-md pointer-events-none" shapeRendering="crispEdges">
      <rect x="8" y="2" width="4" height="10" fill="#D69E2E" />
      <rect x="20" y="2" width="4" height="10" fill="#D69E2E" />
      <rect x="9" y="4" width="2" height="6" fill="#F687B3" />
      <rect x="21" y="4" width="2" height="6" fill="#F687B3" />
      <path d="M6 12H26V28H6V12Z" fill="#FAF089" />
      <rect x="6" y="12" width="1" height="16" fill="#D69E2E" />
      <rect x="25" y="12" width="1" height="16" fill="#D69E2E" />
      <g className={`${isBlinking ? 'scale-y-0 origin-[50%_60%]' : ''} transition-transform duration-100`}>
        <rect x="10" y="18" width="2" height="4" fill="#1A202C" /> 
        <rect x="20" y="18" width="2" height="4" fill="#1A202C" /> 
      </g>
      <rect x="15" y="22" width="2" height="2" fill="#F687B3" />
      <rect x="8" y="28" width="6" height="4" fill="#D69E2E" /> 
      <rect x="18" y="28" width="6" height="4" fill="#D69E2E" /> 
  </svg>
);

const RobotSvg = ({ isBlinking }: { isBlinking: boolean }) => (
    <svg viewBox="0 0 32 32" fill="none" className="w-12 h-12 drop-shadow-md pointer-events-none" shapeRendering="crispEdges">
      <rect x="15" y="2" width="2" height="4" fill="#718096" />
      <rect x="14" y="0" width="4" height="2" fill="#E53E3E" className="animate-pulse" />
      <rect x="6" y="6" width="20" height="12" fill="#A0AEC0" />
      <rect x="6" y="6" width="1" height="12" fill="#4A5568" />
      <rect x="25" y="6" width="1" height="12" fill="#4A5568" />
      <rect x="6" y="6" width="20" height="1" fill="#CBD5E0" />
      <g className={`${isBlinking ? 'opacity-50' : 'opacity-100'} transition-opacity`}>
        <rect x="10" y="10" width="4" height="4" fill="#4FD1C5" className="animate-pulse" /> 
        <rect x="18" y="10" width="4" height="4" fill="#4FD1C5" className="animate-pulse" /> 
      </g>
      <rect x="10" y="18" width="12" height="10" fill="#4A5568" />
      <rect x="12" y="20" width="8" height="4" fill="#63B3ED" />
      <rect x="4" y="20" width="4" height="8" fill="#718096" />
      <rect x="24" y="20" width="4" height="8" fill="#718096" />
      <rect x="10" y="28" width="4" height="4" fill="#2D3748" />
      <rect x="18" y="28" width="4" height="4" fill="#2D3748" />
    </svg>
);

export const InteractiveCharacter: React.FC<InteractiveCharacterProps> = ({ 
  type, startX, groundLevel, weather, isThinking 
}) => {
  const pos = useRef({ x: startX, y: groundLevel });
  const vel = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const lastMouse = useRef({ x: 0, y: 0 });
  
  const elementRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>(0);
  
  const [visualState, setVisualState] = useState({
    direction: 1,
    isWalking: false,
    isBlinking: false
  });

  // Strict Limits to stay ON the bar (approx width of input area)
  // The input has margin, so we restrict walk area to not fall off the rounded corners
  const MIN_X = 20; 
  const MAX_X = 310; 
  
  // AI Loop
  useEffect(() => {
    const aiLoop = setInterval(() => {
      if (isDragging.current) return;

      const r = Math.random();
      if (r < 0.05 && pos.current.y >= groundLevel - 1) {
        vel.current.y = -5; // Jump
      } else if (r < 0.3) {
        vel.current.x = 0.5; // Right
        setVisualState(prev => ({ ...prev, direction: 1, isWalking: true }));
      } else if (r < 0.55) {
        vel.current.x = -0.5; // Left
        setVisualState(prev => ({ ...prev, direction: -1, isWalking: true }));
      } else if (r < 0.8) {
        vel.current.x = 0; // Stop
        setVisualState(prev => ({ ...prev, isWalking: false }));
      } else {
        setVisualState(prev => ({ ...prev, isBlinking: true }));
        setTimeout(() => setVisualState(prev => ({ ...prev, isBlinking: false })), 200);
      }
    }, 1000);

    return () => clearInterval(aiLoop);
  }, [groundLevel]);

  // Physics Loop
  useLayoutEffect(() => {
    const update = () => {
      const el = elementRef.current;
      if (!el) return;

      if (!isDragging.current) {
        // Gravity
        if (pos.current.y < groundLevel) {
          vel.current.y += 0.3;
        } else if (pos.current.y > groundLevel) {
          pos.current.y = groundLevel;
          vel.current.y = 0;
        }

        pos.current.x += vel.current.x;
        pos.current.y += vel.current.y;

        // Friction
        if (pos.current.y >= groundLevel) {
            vel.current.x *= 0.95;
            if (Math.abs(vel.current.x) < 0.05) vel.current.x = 0;
        }

        // Automatic Boundaries (Walking on the Bar)
        if (pos.current.x < MIN_X) { pos.current.x = MIN_X; vel.current.x *= -1; }
        if (pos.current.x > MAX_X) { 
            pos.current.x = MAX_X; 
            vel.current.x *= -1; 
        }
      }

      el.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) scaleX(${visualState.direction})`;
      animationFrameRef.current = requestAnimationFrame(update);
    };

    animationFrameRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [groundLevel, visualState.direction]);

  // Drag Handlers
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    isDragging.current = true;
    vel.current = { x: 0, y: 0 };
    dragStart.current = {
      x: e.clientX - pos.current.x,
      y: e.clientY - pos.current.y
    };
    lastMouse.current = { x: e.clientX, y: e.clientY };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    if (elementRef.current) elementRef.current.style.cursor = 'grabbing';
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    
    let newX = e.clientX - dragStart.current.x;
    let newY = e.clientY - dragStart.current.y;

    // Strict Clamping for Dragging too
    // They cannot leave the "Bar area" horizontally effectively, or the app window
    const APP_WIDTH_LIMIT = 380 - 48;
    const APP_HEIGHT_LIMIT = 280 - 48;

    newX = Math.max(0, Math.min(newX, APP_WIDTH_LIMIT));
    newY = Math.max(0, Math.min(newY, APP_HEIGHT_LIMIT));
    
    pos.current = { x: newX, y: newY };
    
    vel.current = {
        x: (e.clientX - lastMouse.current.x) * 0.5,
        y: (e.clientY - lastMouse.current.y) * 0.5
    };
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseUp = () => {
    isDragging.current = false;
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
    if (elementRef.current) elementRef.current.style.cursor = 'grab';
  };

  const getHatClass = () => {
      switch(type) {
          case 'BUNNY': return '-top-[28px] left-1/2 -translate-x-1/2'; 
          case 'SLIME': return '-top-3 left-1/2 -translate-x-1/2'; 
          case 'ROBOT': default: return '-top-5 left-1/2 -translate-x-1/2';
      }
  }

  // Changed Z-Index to z-40 to be above the input bar (which is z-20)
  return (
    <div 
      ref={elementRef}
      onMouseDown={onMouseDown}
      className={`absolute cursor-grab select-none z-40 will-change-transform`}
      style={{
        transform: `translate(${startX}px, ${groundLevel}px)`
      }}
    >
      <div className={`relative ${visualState.isWalking ? 'animate-bounce' : ''} transition-all duration-200`}>
        {type === 'SLIME' && <SlimeSvg isBlinking={visualState.isBlinking} />}
        {type === 'BUNNY' && <BunnySvg isBlinking={visualState.isBlinking} />}
        {type === 'ROBOT' && <RobotSvg isBlinking={visualState.isBlinking} />}

        {weather === WeatherType.SNOW && <SantaHat className={getHatClass()} />}

        {isThinking && type === 'ROBOT' && (
           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded-lg border-2 border-black shadow-sm flex items-center space-x-1 animate-pulse z-30"> 
              <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
           </div>
        )}
      </div>
    </div>
  );
};