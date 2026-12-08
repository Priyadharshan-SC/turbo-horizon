import React from 'react';

interface TrackVisualProps {
  trackId: string;
  imageSrc: string;
  imageAlt: string;
}

export const TrackVisual: React.FC<TrackVisualProps> = ({
  trackId,
  imageSrc,
  imageAlt,
}) => {
  if (trackId === 'internet-of-things') {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#080A0D]">
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          className="w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.55] transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141A22] via-[#080A0D]/35 to-[#080A0D]/75"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(245,197,24,0.16),transparent_60%)] opacity-75 group-hover:opacity-100 transition-opacity duration-500"
          aria-hidden="true"
        />
        {/* Connected IoT SVG Circuit Telemetry Overlay */}
        <svg
          viewBox="0 0 400 240"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <g stroke="rgba(245,197,24,0.45)" strokeWidth="1.2" fill="none">
            <path d="M55 150 H135 L165 118 H235 L268 85 H345" />
            <path d="M85 65 H150 L185 100 H255 L290 135 H350" stroke="rgba(52,120,168,0.55)" />
            <path d="M165 118 V182 H285" />
          </g>
          {/* Active Nodes */}
          {[
            { cx: 55, cy: 150, r: 4 },
            { cx: 165, cy: 118, r: 5 },
            { cx: 235, cy: 118, r: 4 },
            { cx: 345, cy: 85, r: 4 },
            { cx: 285, cy: 182, r: 4 },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.cx} cy={node.cy} r={node.r + 5} stroke="rgba(245,197,24,0.35)" fill="none" />
              <circle cx={node.cx} cy={node.cy} r={node.r} fill="#F5C518" />
            </g>
          ))}
          <rect
            x="178"
            y="84"
            width="44"
            height="44"
            fill="rgba(16,21,27,0.85)"
            stroke="#F5C518"
            strokeWidth="1.3"
          />
          <text
            x="200"
            y="110"
            textAnchor="middle"
            fill="#F5C518"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1.5"
          >
            MCU
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0A0D12]">
      {/* Base Atmospheric Grid & Radial Glow */}
      <div className="absolute inset-0 bg-micro-grid opacity-55" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(245,197,24,0.14),transparent_68%)] group-hover:opacity-100 opacity-75 transition-opacity duration-500"
        aria-hidden="true"
      />

      {trackId === 'generative-ai' && (
        <svg
          viewBox="0 0 400 240"
          role="img"
          aria-label={imageAlt}
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        >
          <defs>
            <radialGradient id="genaiCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5C518" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#D8A900" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#080A0D" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Ambient Core Halo */}
          <circle cx="200" cy="120" r="88" fill="url(#genaiCore)" />
          {/* Precision Gyro Rings */}
          <circle cx="200" cy="120" r="76" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="6 6" fill="none" />
          <circle cx="200" cy="120" r="56" stroke="rgba(245,197,24,0.55)" strokeWidth="1.4" strokeDasharray="24 8 6 8" fill="none" />
          <circle cx="200" cy="120" r="36" stroke="#F5C518" strokeWidth="1.5" fill="rgba(16,21,27,0.75)" />
          {/* Synaptic Vectors */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 200 + Math.cos(rad) * 38;
            const y1 = 120 + Math.sin(rad) * 38;
            const x2 = 200 + Math.cos(rad) * 86;
            const y2 = 120 + Math.sin(rad) * 86;
            return (
              <g key={deg}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(245,197,24,0.45)" strokeWidth="1" />
                <circle cx={x2} cy={y2} r="3" fill={deg % 90 === 0 ? '#F5C518' : '#3478A8'} />
              </g>
            );
          })}
          {/* Inner Faceted Core */}
          <polygon
            points="200,96 221,108 221,132 200,144 179,132 179,108"
            fill="rgba(245,197,24,0.18)"
            stroke="#F5C518"
            strokeWidth="1.6"
          />
          <circle cx="200" cy="120" r="7" fill="#F5C518" />
          <text x="24" y="218" fill="#68727E" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
            GEN-CORE // REASONING ENGINE
          </text>
        </svg>
      )}

      {trackId === 'machine-deep-learning' && (
        <svg
          viewBox="0 0 400 240"
          role="img"
          aria-label={imageAlt}
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        >
          {/* Multi-layer Neural Network Strata */}
          {[
            { x: 75, ys: [65, 105, 145, 185] },
            { x: 158, ys: [50, 88, 126, 164, 198] },
            { x: 242, ys: [62, 102, 142, 182] },
            { x: 325, ys: [90, 125, 160] },
          ].map((layer, lIdx, arr) => (
            <g key={lIdx}>
              {lIdx < arr.length - 1 &&
                layer.ys.map((y1, i) =>
                  arr[lIdx + 1].ys.map((y2, j) => {
                    const isPrimary = (i + j + lIdx) % 3 === 0;
                    return (
                      <line
                        key={`${i}-${j}`}
                        x1={layer.x}
                        y1={y1}
                        x2={arr[lIdx + 1].x}
                        y2={y2}
                        stroke={
                          isPrimary
                            ? 'rgba(245, 197, 24, 0.55)'
                            : 'rgba(52, 120, 168, 0.25)'
                        }
                        strokeWidth={isPrimary ? '1.3' : '0.8'}
                      />
                    );
                  })
                )}
            </g>
          ))}
          {[
            { x: 75, ys: [65, 105, 145, 185], color: '#A5ADB8' },
            { x: 158, ys: [50, 88, 126, 164, 198], color: '#F5C518' },
            { x: 242, ys: [62, 102, 142, 182], color: '#3478A8' },
            { x: 325, ys: [90, 125, 160], color: '#F5C518' },
          ].map((layer, lIdx) => (
            <g key={lIdx}>
              {layer.ys.map((y, idx) => (
                <g key={idx}>
                  <circle cx={layer.x} cy={y} r="7.5" fill="#10151B" stroke={layer.color} strokeWidth="1.4" />
                  <circle cx={layer.x} cy={y} r="2.6" fill={layer.color} />
                </g>
              ))}
            </g>
          ))}
          <text x="24" y="222" fill="#68727E" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
            TOPOLOGY // 4-LAYER TENSOR GRAPH
          </text>
        </svg>
      )}

      {trackId === 'computer-vision' && (
        <svg
          viewBox="0 0 400 240"
          role="img"
          aria-label={imageAlt}
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        >
          {/* Dark City Structural Wireframe */}
          <g fill="rgba(26,34,44,0.75)" stroke="rgba(255,255,255,0.14)" strokeWidth="1">
            <rect x="65" y="95" width="52" height="105" />
            <rect x="140" y="55" width="70" height="145" />
            <rect x="235" y="82" width="58" height="118" />
            <rect x="308" y="115" width="38" height="85" />
          </g>
          {/* Bounding Box 01 */}
          <g stroke="#F5C518" strokeWidth="1.5" fill="rgba(245,197,24,0.06)">
            <rect x="132" y="48" width="86" height="156" strokeDasharray="16 6" />
            <path d="M132 62 V48 H146 M204 48 H218 V62 M132 190 V204 H146 M204 204 H218 V190" strokeWidth="2.2" />
          </g>
          <rect x="132" y="31" width="98" height="16" fill="#F5C518" />
          <text x="137" y="42" fill="#080A0D" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            TARGET_01 // 99.4%
          </text>
          {/* Bounding Box 02 */}
          <g stroke="#3478A8" strokeWidth="1.4" fill="rgba(52,120,168,0.08)">
            <rect x="230" y="76" width="68" height="126" />
          </g>
          <text x="233" y="71" fill="#3478A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            OBJ_02 [LIDAR]
          </text>
          {/* Optical Scan Crosshair */}
          <circle cx="175" cy="125" r="24" stroke="rgba(245,197,24,0.7)" strokeWidth="1" fill="none" />
          <line x1="140" y1="125" x2="210" y2="125" stroke="rgba(245,197,24,0.45)" strokeWidth="0.9" />
          <line x1="175" y1="90" x2="175" y2="160" stroke="rgba(245,197,24,0.45)" strokeWidth="0.9" />
        </svg>
      )}

      {trackId === 'smart-automation' && (
        <svg
          viewBox="0 0 400 240"
          role="img"
          aria-label={imageAlt}
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        >
          {/* Drafting Trajectory Arcs */}
          <circle cx="145" cy="165" r="95" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" fill="none" />
          <path d="M90 195 H330" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          {/* Base Pedestal */}
          <path d="M115 195 L127 165 H163 L175 195 Z" fill="#1A222C" stroke="#F5C518" strokeWidth="1.4" />
          {/* Articulated Robotic Arm Segments */}
          <line x1="145" y1="165" x2="195" y2="95" stroke="#A5ADB8" strokeWidth="10" strokeLinecap="round" />
          <line x1="145" y1="165" x2="195" y2="95" stroke="#10151B" strokeWidth="4" strokeLinecap="round" />
          <line x1="195" y1="95" x2="282" y2="112" stroke="#F5F5F5" strokeWidth="8" strokeLinecap="round" />
          <line x1="195" y1="95" x2="282" y2="112" stroke="#141A22" strokeWidth="3" strokeLinecap="round" />
          {/* Gripper Assembly */}
          <path d="M282 112 L305 100 L315 107 M282 112 L305 125 L315 118" stroke="#F5C518" strokeWidth="2.2" fill="none" />
          {/* Laser Alignment Vector */}
          <line x1="312" y1="112" x2="312" y2="178" stroke="#F5C518" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="294" y="176" width="36" height="18" fill="rgba(245,197,24,0.18)" stroke="#F5C518" strokeWidth="1.2" />
          {/* Pivot Joints */}
          {[
            { cx: 145, cy: 165, r: 9 },
            { cx: 195, cy: 95, r: 8 },
            { cx: 282, cy: 112, r: 6 },
          ].map((j, idx) => (
            <g key={idx}>
              <circle cx={j.cx} cy={j.cy} r={j.r} fill="#080A0D" stroke="#F5C518" strokeWidth="1.8" />
              <circle cx={j.cx} cy={j.cy} r="2.8" fill="#F5C518" />
            </g>
          ))}
          <text x="24" y="222" fill="#68727E" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
            KINEMATICS // 6-AXIS ACTUATION
          </text>
        </svg>
      )}

      {trackId === 'cyber-security' && (
        <svg
          viewBox="0 0 400 240"
          role="img"
          aria-label={imageAlt}
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        >
          {/* Threat Radar Perimeter */}
          <circle cx="200" cy="116" r="88" stroke="rgba(52,120,168,0.35)" strokeWidth="1" fill="none" />
          <circle cx="200" cy="116" r="68" stroke="rgba(245,197,24,0.28)" strokeDasharray="8 6" strokeWidth="1" fill="none" />
          <line x1="90" y1="116" x2="310" y2="116" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="200" y1="22" x2="200" y2="210" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          {/* Cryptographic Shield Vault */}
          <path
            d="M200 48 L254 70 V118 C254 152 229 178 200 190 C171 178 146 152 146 118 V70 L200 48 Z"
            fill="rgba(16,21,27,0.9)"
            stroke="#F5C518"
            strokeWidth="1.8"
          />
          <path
            d="M200 62 L240 78 V116 C240 142 221 162 200 172 C179 162 160 142 160 116 V78 L200 62 Z"
            fill="rgba(245,197,24,0.06)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
          {/* Core Lock Geometry */}
          <rect x="187" y="108" width="26" height="22" fill="#080A0D" stroke="#F5C518" strokeWidth="1.5" />
          <path d="M192 108 V99 C192 94 208 94 208 99 V108" stroke="#F5C518" strokeWidth="1.5" fill="none" />
          <circle cx="200" cy="119" r="2.5" fill="#F5C518" />
          {/* Encrypted Telemetry Bars */}
          <g fill="rgba(245,197,24,0.35)">
            <rect x="44" y="88" width="40" height="3" />
            <rect x="54" y="96" width="30" height="3" fill="#3478A8" />
            <rect x="38" y="104" width="46" height="3" />
            <rect x="316" y="114" width="44" height="3" />
            <rect x="316" y="122" width="28" height="3" fill="#3478A8" />
            <rect x="316" y="130" width="38" height="3" />
          </g>
          <text x="24" y="222" fill="#68727E" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
            DEFENSE // ZERO-TRUST PERIMETER
          </text>
        </svg>
      )}

      {/* Subtle Bottom Fade into Card Content */}
      <div
        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141A22] to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
};
