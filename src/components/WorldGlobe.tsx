'use client'

export default function WorldGlobe() {
  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96">
      <svg
        viewBox="0 0 400 400"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="orbCore" cx="42%" cy="38%" r="55%">
            <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#22d3ee" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#0891b2" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.05" />
          </radialGradient>

          <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#cffafe" stopOpacity="0.12" />
            <stop offset="60%" stopColor="#06b6d4" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="rimLight" cx="75%" cy="70%" r="40%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          <clipPath id="orbClip">
            <circle cx="200" cy="200" r="155" />
          </clipPath>
        </defs>

        {/* Soft ambient ring */}
        <circle
          cx="200" cy="200" r="170"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="0.4"
          strokeOpacity="0.1"
        />

        {/* Orb core */}
        <circle cx="200" cy="200" r="155" fill="#0f172a" />
        <circle cx="200" cy="200" r="155" fill="url(#orbCore)" />
        <circle cx="200" cy="200" r="155" fill="url(#innerGlow)" />
        <circle cx="200" cy="200" r="155" fill="url(#rimLight)" />

        {/* Meridian lines (longitude) */}
        <g clipPath="url(#orbClip)" opacity="0.25">
          <ellipse cx="200" cy="200" rx="20" ry="155" fill="none" stroke="#67e8f9" strokeWidth="0.6" />
          <ellipse cx="200" cy="200" rx="55" ry="155" fill="none" stroke="#67e8f9" strokeWidth="0.5" />
          <ellipse cx="200" cy="200" rx="100" ry="155" fill="none" stroke="#67e8f9" strokeWidth="0.5" />
          <ellipse cx="200" cy="200" rx="140" ry="155" fill="none" stroke="#67e8f9" strokeWidth="0.4" />

          {/* Latitude rings */}
          <ellipse cx="200" cy="163" rx="155" ry="28" fill="none" stroke="#67e8f9" strokeWidth="0.5" />
          <ellipse cx="200" cy="200" rx="155" ry="17" fill="none" stroke="#a5f3fc" strokeWidth="0.6" />
          <ellipse cx="200" cy="237" rx="155" ry="28" fill="none" stroke="#67e8f9" strokeWidth="0.5" />
          <ellipse cx="200" cy="118" rx="135" ry="17" fill="none" stroke="#67e8f9" strokeWidth="0.4" />
          <ellipse cx="200" cy="282" rx="135" ry="17" fill="none" stroke="#67e8f9" strokeWidth="0.4" />
        </g>

        {/* Orb border */}
        <circle
          cx="200" cy="200" r="155"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="0.6"
          strokeOpacity="0.3"
        />

        {/* Specular highlight */}
        <ellipse
          cx="163" cy="158" rx="45" ry="28"
          fill="white" fillOpacity="0.04"
          transform="rotate(-30 163 158)"
        />
        <ellipse
          cx="155" cy="152" rx="20" ry="11"
          fill="white" fillOpacity="0.07"
          transform="rotate(-30 155 152)"
        />

        {/* Particles */}
        <circle cx="58"  cy="98"  r="1.5" fill="#67e8f9" fillOpacity="0.4" />
        <circle cx="340" cy="112" r="1.2" fill="#a5f3fc" fillOpacity="0.35" />
        <circle cx="42"  cy="222" r="1.2" fill="#22d3ee" fillOpacity="0.3" />
        <circle cx="355" cy="295" r="1.5" fill="#67e8f9" fillOpacity="0.35" />

        {/* Rotating dot 1 */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="10s"
            repeatCount="indefinite"
          />
          <circle cx="355" cy="200" r="2.5" fill="#a5f3fc" fillOpacity="0.7" />
        </g>

        {/* Rotating dot 2 */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="180 200 200"
            to="540 200 200"
            dur="16s"
            repeatCount="indefinite"
          />
          <circle cx="355" cy="200" r="1.8" fill="#67e8f9" fillOpacity="0.5" />
        </g>
      </svg>
    </div>
  );
}