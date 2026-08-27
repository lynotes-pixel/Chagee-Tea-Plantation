import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'gold' | 'navy' | 'white' | 'crimson' | 'red';
  showText?: boolean;
}

export const ChageeLogo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  const sizeMap = {
    sm: { circle: 'w-8 h-8', text: 'text-xs', sub: 'text-[9px]' },
    md: { circle: 'w-10 h-10 sm:w-11 sm:h-11', text: 'text-sm sm:text-base', sub: 'text-[9px] sm:text-[10px]' },
    lg: { circle: 'w-14 h-14', text: 'text-base', sub: 'text-xs' },
    xl: { circle: 'w-20 h-20', text: 'text-xl', sub: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official CHAGEE Opera Icon Seal */}
      <div
        className={`${currentSize.circle} rounded-full overflow-hidden shrink-0 shadow-md transition-transform hover:scale-105 border border-[#C5A059]/40 bg-[#E60012] flex items-center justify-center`}
      >
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Red Circle Base */}
          <circle cx="250" cy="250" r="250" fill="#E60012" />

          {/* Shoulders & White Body Base at bottom */}
          <path
            d="M85 435 C 130 415, 175 418, 215 450 L 215 500 L 85 500 Z"
            fill="white"
          />
          <path
            d="M415 435 C 370 415, 325 418, 285 450 L 285 500 L 415 500 Z"
            fill="white"
          />

          {/* Red collar bars */}
          <rect x="188" y="428" width="42" height="6" rx="3" fill="#E60012" />
          <rect x="270" y="428" width="42" height="6" rx="3" fill="#E60012" />

          {/* Neck and Face silhouette */}
          <path
            d="M 215 450 C 215 375, 182 360, 182 305 L 182 230 C 182 170, 205 160, 250 160 C 295 160, 318 170, 318 230 L 318 305 C 318 360, 285 375, 285 450 Z"
            fill="white"
          />

          {/* Headdress Arc of Cloud Pom-Poms (White background silhouette) */}
          <circle cx="250" cy="95" r="48" fill="white" />
          <circle cx="185" cy="118" r="44" fill="white" />
          <circle cx="315" cy="118" r="44" fill="white" />
          <circle cx="132" cy="162" r="40" fill="white" />
          <circle cx="368" cy="162" r="40" fill="white" />
          <circle cx="100" cy="225" r="34" fill="white" />
          <circle cx="400" cy="225" r="34" fill="white" />

          {/* Side hanging lower baubles */}
          <circle cx="135" cy="265" r="28" fill="white" />
          <circle cx="365" cy="265" r="28" fill="white" />
          <circle cx="140" cy="510" r="28" fill="white" />
          <circle cx="360" cy="510" r="28" fill="white" />

          {/* Red decorative inner beads on the crown */}
          <circle cx="212" cy="115" r="13" fill="#E60012" />
          <circle cx="288" cy="115" r="13" fill="#E60012" />
          <circle cx="152" cy="160" r="11" fill="#E60012" />
          <circle cx="348" cy="160" r="11" fill="#E60012" />
          <circle cx="120" cy="220" r="9" fill="#E60012" />
          <circle cx="380" cy="220" r="9" fill="#E60012" />

          {/* Opera Headdress Arch Hair Frame & Curls (Red negative cutout) */}
          <path
            d="M 172 245 C 172 170, 205 135, 250 135 C 295 135, 328 170, 328 245 C 328 280, 335 305, 360 305 C 385 305, 395 285, 395 265 C 395 240, 380 235, 380 235 C 395 240, 404 255, 404 275 C 404 300, 385 315, 355 315 C 325 315, 318 285, 318 250 C 318 190, 290 152, 250 152 C 210 152, 182 190, 182 250 C 182 285, 175 315, 145 315 C 115 315, 96 300, 96 275 C 96 255, 105 240, 120 235 C 120 235, 105 240, 105 265 C 105 285, 115 305, 140 305 C 165 305, 172 280, 172 245 Z"
            fill="#E60012"
          />

          {/* Forehead pearls / teardrop ornaments */}
          <circle cx="250" cy="190" r="11" fill="#E60012" />
          <path
            d="M 218 212 C 218 205, 228 202, 230 216 C 230 226, 218 226, 218 212 Z"
            fill="#E60012"
          />
          <path
            d="M 282 212 C 282 205, 272 202, 270 216 C 270 226, 282 226, 282 212 Z"
            fill="#E60012"
          />
          <circle cx="202" cy="228" r="6" fill="#E60012" />
          <circle cx="298" cy="228" r="6" fill="#E60012" />

          {/* Left Eyebrow & Serene Curved Eye */}
          <path
            d="M 188 262 Q 212 240, 238 270"
            stroke="#E60012"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 188 274 Q 220 286, 240 262 Q 228 274, 188 274 Z"
            fill="#E60012"
          />

          {/* Right Eyebrow & Serene Curved Eye */}
          <path
            d="M 312 262 Q 288 240, 262 270"
            stroke="#E60012"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 312 274 Q 280 286, 260 262 Q 272 274, 312 274 Z"
            fill="#E60012"
          />

          {/* Nose curve */}
          <path
            d="M 240 318 Q 250 324, 260 318"
            stroke="#E60012"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Elegant Red Lips */}
          <path
            d="M 232 338 Q 242 332, 250 336 Q 258 332, 268 338 Q 250 354, 232 338 Z"
            fill="#E60012"
          />

          {/* Chin contour */}
          <path
            d="M 235 368 Q 250 376, 265 368"
            stroke="#E60012"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Two vertical hair ribbons framing the neck */}
          <line x1="174" y1="305" x2="174" y2="420" stroke="#E60012" strokeWidth="4" strokeLinecap="round" />
          <line x1="326" y1="305" x2="326" y2="420" stroke="#E60012" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col justify-center min-w-0">
          {/* Row 1: Brand name + Chinese stamp */}
          <div className="flex items-center gap-1.5 leading-tight">
            <span className="font-serif tracking-wider font-extrabold text-[#1A2B48] text-sm sm:text-base">
              CHAGEE
            </span>
            <span className="text-[9px] sm:text-[10px] font-serif font-bold text-[#8B1D24] px-1 py-0.5 rounded bg-[#8B1D24]/10 border border-[#8B1D24]/25 whitespace-nowrap">
              霸王茶姬
            </span>
          </div>

          {/* Row 2: Subtitle */}
          <div className="text-[9px] sm:text-[10px] tracking-tight sm:tracking-normal text-[#C5A059] font-medium uppercase font-serif truncate">
            Tea Plantation · 茶山乐园
          </div>
        </div>
      )}
    </div>
  );
};
