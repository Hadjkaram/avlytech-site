'use client'

import { useId } from 'react'

interface AvlytechLogo3DProps {
  variant?: 'light' | 'dark'
  className?: string
}

export default function AvlytechLogo3D({
  variant = 'light',
  className = 'w-20 h-20',
}: AvlytechLogo3DProps) {
  const uid = useId().replace(/:/g, '')
  const textColor = variant === 'dark' ? '#ffffff' : '#141726'
  const textShadowColor = variant === 'dark' ? 'rgba(0,0,0,0.65)' : 'rgba(20,23,38,0.22)'

  return (
    <div
      className={`inline-flex items-center justify-center select-none transition-transform duration-300 hover:scale-105 ${className}`}
      style={{
        filter:
          variant === 'dark'
            ? 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.55))'
            : 'drop-shadow(0 8px 14px rgba(26, 40, 75, 0.22))',
      }}
    >
      <svg
        viewBox="0 0 180 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="AVLYTECH"
      >
        <defs>
          {/* 3D Extruded Back Rim */}
          <linearGradient id={`${uid}-rim`} x1="25" y1="15" x2="155" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f3442" />
            <stop offset="50%" stopColor="#140d26" />
            <stop offset="100%" stopColor="#9c480c" />
          </linearGradient>

          {/* Main Sphere Color Field matching AVLYTECH brand gradient */}
          <radialGradient id={`${uid}-base`} cx="35%" cy="28%" r="78%">
            <stop offset="0%" stopColor="#262040" />
            <stop offset="48%" stopColor="#1a5b6e" />
            <stop offset="78%" stopColor="#22716a" />
            <stop offset="100%" stopColor="#e67e22" />
          </radialGradient>

          {/* Warm Orange Right Glow */}
          <radialGradient id={`${uid}-orange`} cx="84%" cy="58%" r="55%">
            <stop offset="0%" stopColor="#f38b2a" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#d96523" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d96523" stopOpacity="0" />
          </radialGradient>

          {/* Deep Dark Violet Top Dome */}
          <radialGradient id={`${uid}-violet`} cx="45%" cy="18%" r="55%">
            <stop offset="0%" stopColor="#120c22" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#271445" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#271445" stopOpacity="0" />
          </radialGradient>

          {/* 3D Glassy Top Specular Reflection */}
          <linearGradient id={`${uid}-gloss`} x1="90" y1="8" x2="90" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* 3D White Letter A Metallic Gradient */}
          <linearGradient id={`${uid}-letter`} x1="65" y1="28" x2="120" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#f1f5ff" />
            <stop offset="100%" stopColor="#d4ddf2" />
          </linearGradient>

          <filter id={`${uid}-letter-shadow`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="4" stdDeviation="2.5" floodColor="#090714" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* 3D Extruded Depth Layer */}
        <circle cx="92" cy="76" r="62" fill={`url(#${uid}-rim)`} />

        {/* Main 3D Glossy Emblem Disc */}
        <g>
          <circle cx="89" cy="70" r="62" fill={`url(#${uid}-base)`} />
          <circle cx="89" cy="70" r="62" fill={`url(#${uid}-orange)`} />
          <circle cx="89" cy="70" r="62" fill={`url(#${uid}-violet)`} />

          {/* Specular Glass Highlight */}
          <ellipse cx="89" cy="34" rx="44" ry="20" fill={`url(#${uid}-gloss)`} />

          {/* Subtle Bevel Ring */}
          <circle
            cx="89"
            cy="70"
            r="61"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
          />

          {/* Stylized 3D AVLYTECH "A" */}
          <g filter={`url(#${uid}-letter-shadow)`}>
            {/* Right Arch + Apex */}
            <path
              d="M78.5 64.5C74.5 64.5 72 60.5 73.6 56.8L83.2 34.4C85.5 29.1 93.1 29.1 95.4 34.4L121.8 95.8C123.8 100.5 120.4 105.8 115.2 105.8H106.4C102.8 105.8 99.6 103.6 98.2 100.3L89.2 78.6L87.1 73.2C85.7 69.8 82.2 64.5 78.5 64.5Z"
              fill={`url(#${uid}-letter)`}
            />
            {/* Detached Rounded Left Leg */}
            <path
              d="M66.2 75.5C68.6 70.2 75.2 69.8 78.2 73.4C80.3 75.9 80.5 79.4 79.1 82.4L71.2 100.5C69.7 103.8 66.5 105.9 62.9 105.9H57.6C52.6 105.9 49.2 100.7 51.2 96.1L60.2 75.5H66.2Z"
              fill={`url(#${uid}-letter)`}
            />
          </g>
        </g>

        {/* 3D Extruded Wordmark "AVLY TECH" */}
        <text
          x="90"
          y="168"
          textAnchor="middle"
          fill={textShadowColor}
          fontFamily="var(--font-outfit), sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="2.4"
        >
          AVLY TECH
        </text>
        <text
          x="89"
          y="166"
          textAnchor="middle"
          fill={textColor}
          fontFamily="var(--font-outfit), sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="2.4"
        >
          AVLY TECH
        </text>
      </svg>
    </div>
  )
}
