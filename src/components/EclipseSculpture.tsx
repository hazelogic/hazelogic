"use client";

interface EclipseSculptureProps {
  pointerX: number;
  pointerY: number;
}

const STAR_MOTES = [
  { id: "s1", left: "14%", top: "22%", delay: "0s", size: 1.5 },
  { id: "s2", left: "82%", top: "24%", delay: "1.9s", size: 2 },
  { id: "s3", left: "26%", top: "78%", delay: "3.1s", size: 1.5 },
  { id: "s4", left: "75%", top: "72%", delay: "4.4s", size: 1.5 },
  { id: "s5", left: "48%", top: "10%", delay: "2.3s", size: 1.5 },
  { id: "s6", left: "56%", top: "88%", delay: "5.2s", size: 2 },
] as const;

export function EclipseSculpture({
  pointerX,
  pointerY,
}: EclipseSculptureProps) {
  return (
    <div
      className="pointer-events-none relative flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Diffused solar haze corona */}
      <div
        className="animate-corona-breathe absolute h-65 w-65 rounded-full sm:h-90 sm:w-90 md:h-102.5 md:w-102.5"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.22) 26%, rgba(255,255,255,0.09) 42%, rgba(255,255,255,0.025) 58%, rgba(255,255,255,0) 74%)",
          transform: `translate3d(${pointerX * -10}px, ${pointerY * -10}px, 0)`,
          transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      {/* Outer orbital trajectories */}
      <div
        className="animate-orbit-slow absolute h-60 w-60 rounded-full border border-white/6 sm:h-80 sm:w-80 md:h-90 md:w-90"
        style={{
          transform: `translate3d(${pointerX * -5}px, ${pointerY * -5}px, 0)`,
        }}
      >
        <span className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white/55 shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
      </div>

      <div className="animate-orbit-reverse absolute h-72.5 w-72.5 rounded-full border border-white/3 sm:h-97.5 sm:w-97.5 md:h-110 md:w-110">
        <span className="absolute right-8 bottom-8 h-0.75 w-0.75 rounded-full bg-white/30" />
      </div>

      {/* Subtle drifting starfield dust */}
      <div className="absolute -inset-11.25">
        {STAR_MOTES.map((mote) => (
          <span
            key={mote.id}
            className="animate-particle-drift absolute rounded-full bg-white/55"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
            }}
          />
        ))}
      </div>

      {/* Interactive Solar Eclipse Disk + Corona SVG */}
      <div
        className="relative h-50 w-50 sm:h-66.25 sm:w-66.25 md:h-75 md:w-75"
        style={{
          transform: `perspective(900px) rotateX(${pointerY * -5}deg) rotateY(${pointerX * 6}deg)`,
          transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          <defs>
            {/* Radiant solar rim corona */}
            <radialGradient id="solarCoronaRing" cx="50%" cy="50%" r="50%">
              <stop offset="56%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="68%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="76%" stopColor="#e4e4e7" stopOpacity="0.35" />
              <stop offset="88%" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            {/* Asymmetric diamond-ring flare */}
            <radialGradient id="diamondFlare" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="28%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="62%" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            {/* Diagonal corona ray haze */}
            <linearGradient id="coronaRay" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Occulting dark lunar surface subtle rim */}
            <radialGradient id="moonShadow" cx="62%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#141418" />
              <stop offset="45%" stopColor="#050507" />
              <stop offset="88%" stopColor="#020203" />
              <stop offset="100%" stopColor="#27272c" stopOpacity="0.65" />
            </radialGradient>

            <filter id="coronaBlur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="8" />
            </filter>

            <filter id="flareBlur" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          {/* Diagonal subtle solar light beam */}
          <g className="animate-corona-breathe" opacity="0.7">
            <path
              d="M42 278 L278 42"
              stroke="url(#coronaRay)"
              strokeWidth="1.2"
            />
            <path
              d="M70 55 L250 265"
              stroke="url(#coronaRay)"
              strokeWidth="0.7"
              opacity="0.55"
            />
          </g>

          {/* Back glowing sun corona */}
          <g
            style={{
              transform: `translate3d(${pointerX * -4}px, ${pointerY * -4}px, 0)`,
              transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <circle
              cx="162"
              cy="158"
              r="116"
              fill="url(#solarCoronaRing)"
              filter="url(#coronaBlur)"
              className="animate-corona-breathe"
            />
            <circle
              cx="162"
              cy="158"
              r="85"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="2.2"
            />
            <circle
              cx="162"
              cy="158"
              r="91"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.75"
            />
          </g>

          {/* Diamond ring flare on upper-right eclipse limb */}
          <g className="animate-flare-pulse" style={{ transformOrigin: "223px 97px" }}>
            <circle
              cx="223"
              cy="97"
              r="24"
              fill="url(#diamondFlare)"
              filter="url(#flareBlur)"
            />
            <path
              d="M223 76 L224.2 95.8 L244 97 L224.2 98.2 L223 118 L221.8 98.2 L202 97 L221.8 95.8 Z"
              fill="#ffffff"
              opacity="0.9"
            />
          </g>

          {/* Foreground occulting black moon (glides slightly with cursor & breath) */}
          <g
            style={{
              transform: `translate3d(${pointerX * 7}px, ${pointerY * 7}px, 0)`,
              transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <g className="animate-eclipse-drift">
              <circle
                cx="155"
                cy="163"
                r="82.5"
                fill="url(#moonShadow)"
              />
              {/* Fine silver lunar horizon edge */}
              <path
                d="M198 92 A 82.5 82.5 0 0 1 226 198"
                stroke="rgba(255,255,255,0.38)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
