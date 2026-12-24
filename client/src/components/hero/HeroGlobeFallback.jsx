export function HeroGlobeFallback({ theme = 'light' }) {
  const isDark = theme === 'dark'
  const cPrimary = isDark ? '#F4F4F5' : '#91ccff'
  const cSecondary = isDark ? '#D4D4D8' : '#64efff'
  const cAccent = isDark ? '#A1A1AA' : '#8B5CF6'

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 420 420"
        className="w-full max-w-[410px] h-auto select-none drop-shadow-2xl"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="earth-disc"><circle cx="210" cy="210" r="180" /></clipPath>
        </defs>

        <image href="/earth/disc.webp" x="30" y="30" width="360" height="360" clipPath="url(#earth-disc)" />

        {/* Clean curved connection arcs (zero outer halo ring) */}
        <path d="M 218 188 Q 152 110 112 204" fill="none" stroke={cSecondary} strokeWidth="2" />
        <path d="M 218 188 Q 152 110 112 204" fill="none" stroke="#FFFFFF" strokeWidth="1.8" className="globe-arc-flow" />

        <path d="M 218 188 Q 282 104 312 216" fill="none" stroke={cPrimary} strokeWidth="2" />
        <path d="M 218 188 Q 282 104 312 216" fill="none" stroke="#FFFFFF" strokeWidth="1.8" className="globe-arc-flow" />

        <path d="M 218 188 Q 246 248 186 286" fill="none" stroke={cAccent} strokeWidth="1.8" />

        <g>
          <circle cx="218" cy="188" r="11" fill={cSecondary} className="hotspot-ring" />
          <circle cx="218" cy="188" r="5" fill={cPrimary} />
          <circle cx="218" cy="188" r="2" fill="#FFFFFF" />

          <circle cx="112" cy="204" r="7" fill={cSecondary} className="hotspot-ring" style={{ animationDelay: '0.8s' }} />
          <circle cx="112" cy="204" r="3.5" fill={cSecondary} />

          <circle cx="312" cy="216" r="7" fill={cAccent} className="hotspot-ring" style={{ animationDelay: '1.5s' }} />
          <circle cx="312" cy="216" r="3.5" fill={cAccent} />

          <circle cx="186" cy="286" r="6" fill={cPrimary} className="hotspot-ring" style={{ animationDelay: '2.1s' }} />
          <circle cx="186" cy="286" r="3" fill={cPrimary} />
        </g>
      </svg>
    </div>
  )
}

export default HeroGlobeFallback
