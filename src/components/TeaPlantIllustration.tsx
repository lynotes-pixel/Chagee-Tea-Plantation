import React from 'react';
import { Cultivar } from '../types';

interface TeaPlantIllustrationProps {
  stage: number; // 0 (empty), 1-3 (seedling), 4-7 (sprout), 8-11 (bush), 12-14 (mature), 15 (harvest ready)
  cultivar?: Cultivar;
  isWateredToday: boolean;
  isReadyForHarvest: boolean;
}

export const TeaPlantIllustration: React.FC<TeaPlantIllustrationProps> = ({
  stage,
  cultivar,
  isWateredToday,
  isReadyForHarvest,
}) => {
  const accentColor = cultivar?.color || '#2E6F40';

  // Empty soil mound
  if (stage === 0) {
    return (
      <div className="relative w-20 h-14 sm:w-28 sm:h-20 flex items-center justify-center">
        {/* Soil Mound */}
        <svg viewBox="0 0 100 60" className="w-full h-full filter drop-shadow-md">
          {/* Loam base */}
          <ellipse cx="50" cy="42" rx="42" ry="14" fill="#3D2614" />
          <ellipse cx="50" cy="40" rx="38" ry="12" fill={isWateredToday ? "#2A180B" : "#4A2E19"} />
          <ellipse cx="50" cy="38" rx="30" ry="8" fill={isWateredToday ? "#3B2211" : "#5C3A21"} />
          {/* Furrow lines */}
          <path d="M25 38 Q 50 44 75 38" stroke="#251408" strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M32 34 Q 50 38 68 34" stroke="#251408" strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Small soil pebbles */}
          <circle cx="36" cy="42" r="1.5" fill="#1C0D05" />
          <circle cx="64" cy="40" r="1.2" fill="#1C0D05" />
          <circle cx="48" cy="44" r="1" fill="#1C0D05" />
        </svg>
      </div>
    );
  }

  // Stage 1: Seedling (Days 1-3)
  if (stage < 4) {
    return (
      <div className="relative w-20 h-16 sm:w-28 sm:h-24 flex items-center justify-center">
        <svg viewBox="0 0 100 80" className="w-full h-full filter drop-shadow-md">
          {/* Soil Base */}
          <ellipse cx="50" cy="62" rx="38" ry="12" fill="#3D2614" />
          <ellipse cx="50" cy="60" rx="32" ry="9" fill={isWateredToday ? "#2A180B" : "#4A2E19"} />
          {/* Tender Sprout Stem */}
          <path d="M 50 60 Q 49 48 48 38" stroke="#4F7942" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Left Leaf */}
          <path
            d="M 48 44 C 38 40, 32 30, 36 24 C 44 26, 48 36, 48 44 Z"
            fill={accentColor}
            stroke="#204E27"
            strokeWidth="0.8"
          />
          {/* Right Leaf */}
          <path
            d="M 48 40 C 58 36, 66 28, 62 22 C 54 24, 49 32, 48 40 Z"
            fill="#68B36B"
            stroke="#204E27"
            strokeWidth="0.8"
          />
          {/* Dewdrop on leaf */}
          {isWateredToday && (
            <circle cx="38" cy="28" r="2" fill="#8BE9FD" opacity="0.9" className="animate-pulse" />
          )}
        </svg>
      </div>
    );
  }

  // Stage 2: Sprout Shoot (Days 4-7)
  if (stage < 8) {
    return (
      <div className="relative w-22 h-18 sm:w-32 sm:h-28 flex items-center justify-center">
        <svg viewBox="0 0 120 100" className="w-full h-full filter drop-shadow-md">
          {/* Soil Base */}
          <ellipse cx="60" cy="80" rx="42" ry="12" fill="#3D2614" />
          <ellipse cx="60" cy="78" rx="36" ry="9" fill={isWateredToday ? "#2A180B" : "#4A2E19"} />
          {/* Main Stem */}
          <path d="M 60 78 Q 58 55 60 35" stroke="#3F6335" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 59 58 Q 44 50 38 40" stroke="#3F6335" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M 60 50 Q 75 44 82 36" stroke="#3F6335" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Lower Leaves */}
          <path d="M 38 40 C 26 38, 22 26, 30 20 C 38 22, 42 32, 38 40 Z" fill={accentColor} />
          <path d="M 82 36 C 94 34, 98 22, 90 16 C 82 18, 78 28, 82 36 Z" fill="#58A35B" />
          {/* Top Leaf Pair */}
          <path d="M 60 35 C 50 25, 48 12, 58 8 C 64 14, 63 26, 60 35 Z" fill="#7ACF7E" />
          <path d="M 60 35 C 70 25, 74 14, 66 8 C 60 12, 59 24, 60 35 Z" fill="#5DAF61" />
          {/* Morning Dew */}
          {isWateredToday && (
            <>
              <circle cx="32" cy="24" r="2.2" fill="#8BE9FD" opacity="0.9" />
              <circle cx="62" cy="14" r="2" fill="#8BE9FD" opacity="0.9" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // Stage 3: Budding Bush (Days 8-11)
  if (stage < 12) {
    return (
      <div className="relative w-24 h-20 sm:w-36 sm:h-32 flex items-center justify-center">
        <svg viewBox="0 0 140 120" className="w-full h-full filter drop-shadow-lg">
          {/* Soil Base */}
          <ellipse cx="70" cy="98" rx="48" ry="14" fill="#3D2614" />
          <ellipse cx="70" cy="95" rx="42" ry="11" fill={isWateredToday ? "#2A180B" : "#4A2E19"} />
          {/* Woody Branch Base */}
          <path d="M 70 95 Q 68 70 65 50" stroke="#4A331E" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 69 75 Q 48 65 38 52" stroke="#4A331E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M 70 70 Q 92 60 102 48" stroke="#4A331E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Dense Tea Bush Foliage Layers */}
          <ellipse cx="44" cy="50" rx="20" ry="14" fill="#205027" />
          <ellipse cx="96" cy="46" rx="20" ry="14" fill="#205027" />
          <ellipse cx="70" cy="40" rx="28" ry="20" fill={accentColor} />
          <ellipse cx="68" cy="34" rx="22" ry="16" fill="#4B9A50" />
          <ellipse cx="70" cy="26" rx="16" ry="12" fill="#72C876" />
          {/* Leaf Highlights */}
          <path d="M 68 22 Q 62 10 56 12 Q 62 20 68 22 Z" fill="#8CE090" />
          <path d="M 72 22 Q 78 10 84 12 Q 78 20 72 22 Z" fill="#A2EDA5" />
          {/* Dewdrops */}
          {isWateredToday && (
            <circle cx="68" cy="20" r="2.5" fill="#8BE9FD" opacity="0.9" className="animate-ping" />
          )}
        </svg>
      </div>
    );
  }

  // Stage 4: Mature Bush (Days 12-14)
  if (!isReadyForHarvest && stage < 15) {
    return (
      <div className="relative w-26 h-22 sm:w-40 sm:h-36 flex items-center justify-center">
        <svg viewBox="0 0 160 140" className="w-full h-full filter drop-shadow-xl">
          {/* Soil Base */}
          <ellipse cx="80" cy="115" rx="54" ry="16" fill="#3D2614" />
          <ellipse cx="80" cy="112" rx="46" ry="12" fill={isWateredToday ? "#2A180B" : "#4A2E19"} />
          {/* Trunks */}
          <path d="M 80 112 Q 76 80 72 55" stroke="#4A331E" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M 78 88 Q 50 78 35 60" stroke="#4A331E" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 80 82 Q 110 72 125 56" stroke="#4A331E" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Lush Bush Contour */}
          <ellipse cx="45" cy="58" rx="26" ry="20" fill="#1B4220" />
          <ellipse cx="115" cy="54" rx="26" ry="20" fill="#1B4220" />
          <ellipse cx="80" cy="46" rx="38" ry="28" fill={accentColor} />
          <ellipse cx="78" cy="38" rx="30" ry="22" fill="#3D8A42" />
          <ellipse cx="80" cy="28" rx="22" ry="16" fill="#5FB864" />
          {/* Premium "One Bud Two Leaves" (一芽二叶) Tips */}
          <g transform="translate(80, 16)">
            <path d="M 0 10 Q -8 0 -10 2 Q -4 8 0 10 Z" fill="#A7F3AA" />
            <path d="M 0 10 Q 8 0 10 2 Q 4 8 0 10 Z" fill="#A7F3AA" />
            <path d="M 0 10 Q 0 -4 0 -6 Q 2 2 0 10 Z" fill="#D1FAD3" />
          </g>
          <g transform="translate(58, 28)">
            <path d="M 0 8 Q -6 0 -8 2 Q -3 6 0 8 Z" fill="#A7F3AA" />
            <path d="M 0 8 Q 6 0 8 2 Q 3 6 0 8 Z" fill="#A7F3AA" />
          </g>
          <g transform="translate(102, 26)">
            <path d="M 0 8 Q -6 0 -8 2 Q -3 6 0 8 Z" fill="#A7F3AA" />
            <path d="M 0 8 Q 6 0 8 2 Q 3 6 0 8 Z" fill="#A7F3AA" />
          </g>
        </svg>
      </div>
    );
  }

  // Stage 5: Golden Harvest Ready Bush (Day 15!)
  return (
    <div className="relative w-28 h-24 sm:w-44 sm:h-40 flex items-center justify-center group cursor-pointer">
      {/* Radiant Glowing aura */}
      <div className="absolute inset-0 bg-radial from-[#C5A059]/40 via-[#C5A059]/10 to-transparent rounded-full animate-pulse filter blur-xs" />
      
      <svg viewBox="0 0 180 150" className="w-full h-full filter drop-shadow-2xl z-10">
        {/* Golden halo rings */}
        <circle cx="90" cy="65" r="55" fill="none" stroke="#C5A059" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" className="animate-spin" style={{ transformOrigin: '90px 65px' }} />
        
        {/* Soil Base */}
        <ellipse cx="90" cy="125" rx="60" ry="16" fill="#3D2614" />
        <ellipse cx="90" cy="122" rx="52" ry="12" fill="#2A180B" />
        
        {/* Trunks */}
        <path d="M 90 122 Q 86 88 82 60" stroke="#4A331E" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 88 95 Q 55 84 38 65" stroke="#4A331E" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M 90 90 Q 125 78 142 62" stroke="#4A331E" strokeWidth="4.5" strokeLinecap="round" fill="none" />

        {/* Imperial Gold & Emerald Canopy */}
        <ellipse cx="50" cy="64" rx="30" ry="22" fill="#1F4824" />
        <ellipse cx="130" cy="60" rx="30" ry="22" fill="#1F4824" />
        <ellipse cx="90" cy="52" rx="44" ry="32" fill="#2E6F40" />
        <ellipse cx="88" cy="42" rx="35" ry="25" fill="#4B9A50" />
        <ellipse cx="90" cy="30" rx="26" ry="18" fill="#C5A059" opacity="0.9" />

        {/* Golden Tender Bud Clusters */}
        <g transform="translate(90, 18)">
          <path d="M 0 12 Q -10 0 -12 2 Q -4 10 0 12 Z" fill="#FFE082" stroke="#B38F46" strokeWidth="0.5" />
          <path d="M 0 12 Q 10 0 12 2 Q 4 10 0 12 Z" fill="#FFE082" stroke="#B38F46" strokeWidth="0.5" />
          <path d="M 0 12 Q 0 -6 0 -8 Q 3 2 0 12 Z" fill="#FFF9C4" stroke="#B38F46" strokeWidth="0.5" />
        </g>
        <g transform="translate(64, 32)">
          <path d="M 0 10 Q -8 0 -10 2 Q -3 8 0 10 Z" fill="#FFE082" />
          <path d="M 0 10 Q 8 0 10 2 Q 3 8 0 10 Z" fill="#FFE082" />
        </g>
        <g transform="translate(116, 30)">
          <path d="M 0 10 Q -8 0 -10 2 Q -3 8 0 10 Z" fill="#FFE082" />
          <path d="M 0 10 Q 8 0 10 2 Q 3 8 0 10 Z" fill="#FFE082" />
        </g>

        {/* Royal Red CHAGEE ribbon badge */}
        <g transform="translate(90, 78)">
          <rect x="-16" y="-6" width="32" height="12" rx="3" fill="#8B1D24" stroke="#C5A059" strokeWidth="1" />
          <text x="0" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold" fontFamily="serif">CHAGEE</text>
        </g>
      </svg>
    </div>
  );
};
