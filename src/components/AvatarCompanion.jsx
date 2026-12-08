import { useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { AVATAR_STATES } from '../data/universeData';

export default function AvatarCompanion({ mode = 'entrance' }) {
  const cardRef = useRef(null);
  const activeState = AVATAR_STATES[mode] || AVATAR_STATES.entrance;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const rect = el.getBoundingClientRect();
    const rx = (((e.clientY - rect.top) / rect.height) - 0.5) * -6;
    const ry = (((e.clientX - rect.left) / rect.width) - 0.5) * 6;
    el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <div className="portal-stage">
      <div className="portal-ring-outer" aria-hidden="true" />
      <div className="portal-ring-inner" aria-hidden="true" />

      <div
        ref={cardRef}
        className="avatar-portal-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={activeState.image}
          alt={`Thanya S Digital Twin — ${activeState.label}`}
          className="avatar-portal-img"
        />

        <div className="avatar-companion-pill">
          <div style={{ minWidth: 0 }}>
            <div
              className="font-mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.68rem',
                color: '#38BDF8',
                fontWeight: 600,
              }}
            >
              <Sparkles size={11} />
              <span>{activeState.label}</span>
            </div>
            <div
              style={{
                fontSize: '0.75rem',
                color: '#F8FAFC',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {activeState.caption}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
