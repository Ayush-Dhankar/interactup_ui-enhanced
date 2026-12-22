export function HeroGlobeFallback({ theme = 'light' }) {
  const isDark = theme === 'dark'
  const cBlue = '#91ccff'
  const cCyan = '#64efff'
  const cViolet = '#ffe8a6'

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 480 420"
        className="w-full max-w-[440px] h-auto select-none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="earth-disc"><circle cx="240" cy="210" r="183" /></clipPath>
          <radialGradient id="mobileHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isDark ? '#38BDF8' : '#2563EB'} stopOpacity={isDark ? 0.36 : 0.24} />
            <stop offset="55%" stopColor={isDark ? '#8B5CF6' : '#6D28D9'} stopOpacity={isDark ? 0.2 : 0.12} />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="240" cy="210" r="198" fill="url(#mobileHalo)" />

        {/* Speech-wave equatorial ribbons */}
        <ellipse cx="240" cy="210" rx="184" ry="52" transform="rotate(-10 240 210)" fill="none" stroke={cCyan} strokeWidth="1.8" opacity="0.55" />
        <ellipse cx="240" cy="210" rx="205" ry="62" transform="rotate(8 240 210)" fill="none" stroke={cViolet} strokeWidth="1.3" opacity="0.4" />

        <image href="/earth/disc.webp" x="57" y="27" width="366" height="366" clipPath="url(#earth-disc)" />
        {/* Curved luminous arcs */}
        <path d="M 248 188 Q 182 110 142 204" fill="none" stroke={cCyan} strokeWidth="2.2" />
        <path d="M 248 188 Q 182 110 142 204" fill="none" stroke="#FFFFFF" strokeWidth="2" className="globe-arc-flow" />

        <path d="M 248 188 Q 312 104 342 216" fill="none" stroke={cBlue} strokeWidth="2.2" />
        <path d="M 248 188 Q 312 104 342 216" fill="none" stroke="#FFFFFF" strokeWidth="2" className="globe-arc-flow" />

        <path d="M 248 188 Q 276 248 216 286" fill="none" stroke={cViolet} strokeWidth="2" />

        {/* Glowing hub nodes with hotspot-ping ripples */}
        <g>
          <circle cx="248" cy="188" r="12" fill={cCyan} className="hotspot-ring" />
          <circle cx="248" cy="188" r="5.5" fill={cBlue} />
          <circle cx="248" cy="188" r="2.2" fill="#FFFFFF" />

          <circle cx="142" cy="204" r="8" fill={cCyan} className="hotspot-ring" style={{ animationDelay: '0.8s' }} />
          <circle cx="142" cy="204" r="3.8" fill={cCyan} />

          <circle cx="342" cy="216" r="8" fill={cViolet} className="hotspot-ring" style={{ animationDelay: '1.5s' }} />
          <circle cx="342" cy="216" r="3.8" fill={cViolet} />

          <circle cx="216" cy="286" r="7" fill={cBlue} className="hotspot-ring" style={{ animationDelay: '2.1s' }} />
          <circle cx="216" cy="286" r="3.4" fill={cBlue} />
        </g>
      </svg>
    </div>
  )
}

export default HeroGlobeFallback
