import { useEffect, useRef } from 'react';
import { ArrowDownRight, Download, Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SparkMark } from './SparkMark';

/** Backlit head-and-shoulders figure shown until a real portrait is added. */
const FIGURE =
  'M200 62C160 62 134 92 132 132C130 150 133 162 136 172C128 170 124 180 128 192C131 203 138 206 142 204C148 228 160 248 172 258L170 296C150 308 112 318 84 328C46 342 28 372 22 420L12 520H388L378 420C372 372 354 342 316 328C288 318 250 308 230 296L228 258C240 248 252 228 258 204C262 206 269 203 272 192C276 180 272 170 264 172C267 162 270 150 268 132C266 92 240 62 200 62Z';

function PortraitSilhouette() {
  return (
    <svg
      className="hero__silhouette"
      viewBox="0 0 400 520"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sil-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141414" />
          <stop offset="0.6" stopColor="#0a0a0a" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id="sil-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff4040" stopOpacity="0.9" />
          <stop offset="0.3" stopColor="#ff4040" stopOpacity="0" />
          <stop offset="0.75" stopColor="#ff4040" stopOpacity="0" />
          <stop offset="1" stopColor="#ff4040" stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="sil-face" cx="0.38" cy="0.32" r="0.3">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id="sil-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <path d={FIGURE} fill="none" stroke="#e0232a" strokeOpacity="0.35" strokeWidth="10" filter="url(#sil-glow)" />
      <path d={FIGURE} fill="url(#sil-body)" />
      <path d={FIGURE} fill="url(#sil-face)" />
      <path d={FIGURE} fill="none" stroke="url(#sil-rim)" strokeWidth="1.5" />
    </svg>
  );
}

/** Wordmark artwork. viewBox hugs the ink of Six Caps at 1000px, so the word fills the width with its native spacing. */
function Wordmark({ text, id, className, stops }: { text: string; id: string; className: string; stops: [number, string, number][] }) {
  return (
    <svg className={className} viewBox="31 -860 1907 876" preserveAspectRatio="xMidYMin meet">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="-860" x2="0" y2="16">
          {stops.map(([offset, color, opacity]) => (
            <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
          ))}
        </linearGradient>
      </defs>
      <text x="0" y="0" fontSize="1000" fill={`url(#${id})`}>
        {text}
      </text>
    </svg>
  );
}

const BASE_STOPS: [number, string, number][] = [
  [0, '#ea2a30', 1],
  [0.45, '#d01a20', 1],
  [0.72, '#a31117', 0.9],
  [1, '#6e0a0e', 0],
];

const LIGHT_STOPS: [number, string, number][] = [
  [0, '#ff8a80', 1],
  [0.55, '#ff4a4f', 1],
  [1, '#ff3b40', 0.35],
];

/**
 * Cursor-driven depth: smooths the pointer with a lerp and writes CSS variables.
 *  --mx / --my  pointer position, -1..1 from the hero centre (drives parallax)
 *  --sx / --sy  pointer position in px inside the wordmark (drives the spotlight)
 *  --spot       0..1 spotlight strength, eased in on enter and out on leave
 * Off for touch-only devices and reduced-motion users.
 */
function useHeroPointer(heroRef: React.RefObject<HTMLElement>, markRef: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const hero = heroRef.current;
    const mark = markRef.current;
    if (!hero || !mark) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    const target = { mx: 0, my: 0, sx: 0, sy: 0, spot: 0 };
    const cur = { ...target };
    let raf = 0;

    const tick = () => {
      const k = 0.09;
      let moving = false;
      (Object.keys(cur) as (keyof typeof cur)[]).forEach((key) => {
        const d = target[key] - cur[key];
        if (Math.abs(d) > 0.001) moving = true;
        cur[key] += d * (key === 'spot' ? 0.06 : k);
      });
      hero.style.setProperty('--mx', cur.mx.toFixed(4));
      hero.style.setProperty('--my', cur.my.toFixed(4));
      mark.style.setProperty('--sx', `${cur.sx.toFixed(1)}px`);
      mark.style.setProperty('--sy', `${cur.sy.toFixed(1)}px`);
      mark.style.setProperty('--spot', cur.spot.toFixed(3));
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const h = hero.getBoundingClientRect();
      const m = mark.getBoundingClientRect();
      target.mx = ((e.clientX - h.left) / h.width) * 2 - 1;
      target.my = ((e.clientY - h.top) / h.height) * 2 - 1;
      target.sx = e.clientX - m.left;
      target.sy = e.clientY - m.top;
      if (target.spot === 0) {
        // first entry: jump the light to the cursor instead of sliding in from the corner
        cur.sx = target.sx;
        cur.sy = target.sy;
      }
      target.spot = 1;
      kick();
    };
    const onLeave = () => {
      target.mx = 0;
      target.my = 0;
      target.spot = 0;
      kick();
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [heroRef, markRef]);
}

export function Hero() {
  const { meta, stats } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  useHeroPointer(heroRef, markRef);

  return (
    <section className="hero" id="top" aria-label="Introduction" ref={heroRef}>
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__wordmark-wrap" aria-hidden="true">
        <div className="hero__wordmark-layer" ref={markRef}>
          <Wordmark text={meta.heroWordmark} id="wordmark-fill" className="hero__wordmark" stops={BASE_STOPS} />
          <Wordmark
            text={meta.heroWordmark}
            id="wordmark-light"
            className="hero__wordmark hero__wordmark--light"
            stops={LIGHT_STOPS}
          />
        </div>
      </div>

      <div className="hero__portrait">
        {meta.portraitSrc ? (
          <img
            src={meta.portraitSrc}
            alt={`Portrait of ${meta.firstName} ${meta.lastName}`}
            className="hero__portrait-img"
            fetchPriority="high"
          />
        ) : (
          <PortraitSilhouette />
        )}
      </div>

      <div className="hero__stage">
        <div className="hero__identity">
          <p className="hero__greeting">{meta.greeting}</p>
          <h1 className="hero__name">
            {meta.firstName} {meta.lastName}
          </h1>
          <p className="hero__role">{meta.role}</p>
          <p className="hero__bio">{meta.bio}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--solid">
              <span>View Work</span>
              <ArrowDownRight size={15} aria-hidden="true" />
            </a>
            {meta.resumeUrl ? (
              <a href={meta.resumeUrl} className="btn btn--ghost" download>
                <span>Résumé</span>
                <Download size={14} aria-hidden="true" />
              </a>
            ) : (
              <a href="#contact" className="btn btn--ghost">
                <span>Get in Touch</span>
              </a>
            )}
          </div>

          <div className="hero__location">
            <Globe size={14} aria-hidden="true" />
            <span>{meta.locationPill}</span>
          </div>
        </div>

        <div className="hero__aside">
          <div className="hero__note">
            <span className="hero__note-badge" aria-hidden="true">
              <SparkMark size={14} />
            </span>
            <p>{meta.rightNote}</p>
          </div>

          <dl className="hero__stats">
            {stats.map((stat) => (
              <div className="hero__stat" key={stat.labelLine1 + stat.labelLine2}>
                <dt className="hero__stat-label">
                  {stat.labelLine1}
                  <br />
                  {stat.labelLine2}
                </dt>
                <dd className="hero__stat-value">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
