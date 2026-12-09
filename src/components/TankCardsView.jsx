import { TANKS_DATA } from '../scadaMapData';
import './TankCardsView.css';

export default function TankCardsView({ onSelectTank }) {
  return (
    <div className="aqua-cards-page">
      <div className="aqua-cards-grid">
        {TANKS_DATA.map((tank) => {
          const pct = Math.min(100, Math.round((tank.level / tank.height) * 100));
          const isLow = Boolean(tank.activeAlarm);
          const headerClass =
            tank.id === 'hill'
              ? 'aqua-card-head green'
              : tank.id === 'boneyard'
              ? 'aqua-card-head blue'
              : 'aqua-card-head navy';

          return (
            <button
              key={tank.id}
              type="button"
              className="aqua-tank-card"
              onClick={() => onSelectTank(tank)}
            >
              <div className={headerClass}>
                <div className="aqua-card-title">
                  <span className="aqua-tank-glyph" aria-hidden="true">🛢️</span>
                  <span>{tank.name}</span>
                </div>
                <span className={`aqua-status-pill ${isLow ? 'low' : 'normal'}`}>
                  {isLow ? '▲ Low Level' : '✓ Normal'}
                </span>
              </div>

              <div className="aqua-card-body">
                {/* Cylindrical tank SVG matching Image 3 */}
                <div className="aqua-cyl-wrap">
                  <svg viewBox="0 0 130 190" className="aqua-cyl-svg" aria-hidden="true">
                    <defs>
                      <linearGradient id={`cylBody-${tank.id}`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#cbd5e1" />
                        <stop offset="28%" stopColor="#f8fafc" />
                        <stop offset="70%" stopColor="#e2e8f0" />
                        <stop offset="100%" stopColor="#94a3b8" />
                      </linearGradient>
                      <linearGradient id={`waterFill-${tank.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#0284c7" />
                      </linearGradient>
                      <clipPath id={`tankClip-${tank.id}`}>
                        <rect x="18" y="34" width="94" height="138" rx="4" />
                      </clipPath>
                    </defs>

                    {/* Top railing */}
                    <path
                      d="M26 24 L26 14 L104 14 L104 24 M45 14 L45 24 M65 14 L65 24 M85 14 L85 24"
                      stroke="#64748b"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <rect x="52" y="10" width="26" height="8" rx="2" fill="#94a3b8" stroke="#475569" strokeWidth="1" />

                    {/* Cylinder body */}
                    <rect
                      x="18"
                      y="30"
                      width="94"
                      height="144"
                      rx="6"
                      fill={`url(#cylBody-${tank.id})`}
                      stroke="#64748b"
                      strokeWidth="1.4"
                    />
                    <ellipse cx="65" cy="30" rx="47" ry="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.3" />

                    {/* Water fill */}
                    <g clipPath={`url(#tankClip-${tank.id})`}>
                      <rect
                        x="18"
                        y={34 + 138 * (1 - pct / 100)}
                        width="94"
                        height={138 * (pct / 100)}
                        fill={`url(#waterFill-${tank.id})`}
                      />
                      <ellipse
                        cx="65"
                        cy={34 + 138 * (1 - pct / 100)}
                        rx="47"
                        ry="5"
                        fill="#7dd3fc"
                        opacity="0.85"
                      />
                    </g>

                    {/* Yellow & Red Setpoint Rings matching Image 3 */}
                    <line x1="18" y1="54" x2="112" y2="54" stroke="#facc15" strokeWidth="2.4" />
                    <line x1="18" y1="74" x2="112" y2="74" stroke="#facc15" strokeWidth="2.4" />
                    {isLow && (
                      <line x1="18" y1="126" x2="112" y2="126" stroke="#ef4444" strokeWidth="2.4" />
                    )}

                    {/* Base */}
                    <ellipse cx="65" cy="175" rx="52" ry="8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.3" />
                  </svg>
                </div>

                {/* Right metric box matching Image 3 */}
                <div className="aqua-metric-box">
                  <div className="aqua-metric-top">
                    <span className="aqua-drop-icon" aria-hidden="true">💧</span>
                    <div className="aqua-metric-big">{tank.level.toFixed(1)} <span>ft</span></div>
                  </div>
                  <div className="aqua-metric-divider" />
                  <div className="aqua-metric-height">
                    <span>↕</span> {tank.height} ft
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="aqua-wave-footer" aria-hidden="true" />
    </div>
  );
}
