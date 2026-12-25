import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';

const MASCOT_QUOTES = [
  'Hey, I’m Pratiush! 👋',
  'C · C++ · Python · AI/ML ⚡',
  'Quantum + Quant Finance ⚛️',
  'Team Edhitha ICS 🚁',
];

function RainbowCanvas({ theme, burstTick }) {
  const canvasRef = useRef(null);
  const hoverBoostRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 960;
    const height = 490;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Signature Josh Comeau segmented dashed radial rainbow beams
    const lightPalette = [
      '#1e22aa',
      '#3922b8',
      '#5d26c1',
      '#7b2cbf',
      '#a8229d',
      '#e23370',
      '#ff4d79',
    ];
    const darkPalette = [
      '#5c6cff',
      '#7c5cff',
      '#a259ff',
      '#c752e8',
      '#f04c9c',
      '#ff6188',
      '#ff8da1',
    ];
    const palette = theme === 'dark' ? darkPalette : lightPalette;

    let animId = 0;
    let phase = 0;

    // Seeded deterministic dashes radiating in concentric arcs behind the mascot
    const rings = 9;
    const centerX = width * 0.62;
    const centerY = height * 0.96;

    const segments = [];
    for (let rIdx = 0; rIdx < rings; rIdx++) {
      const radius = 148 + rIdx * 24;
      const color = palette[Math.min(palette.length - 1, Math.floor((rIdx / rings) * palette.length))];
      const startAngle = Math.PI * 1.08;
      const endAngle = Math.PI * 1.92;
      let a = startAngle + ((rIdx * 0.037) % 0.09);
      let idx = 0;
      while (a < endAngle) {
        const span = 0.038 + ((rIdx * 7 + idx * 13) % 5) * 0.012;
        const gap = 0.018 + ((rIdx * 3 + idx * 5) % 3) * 0.008;
        segments.push({
          radius,
          start: a,
          end: Math.min(endAngle, a + span),
          color,
          speedOffset: (rIdx % 2 === 0 ? 1 : -1) * (0.0005 + (idx % 3) * 0.0002),
          width: 11 - (rIdx % 3) * 1.2,
        });
        a += span + gap;
        idx++;
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      hoverBoostRef.current *= 0.94;
      phase += 0.008 + hoverBoostRef.current * 0.04;

      ctx.lineCap = 'round';
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        const pulse = Math.sin(phase * 2.2 + i * 0.35) * (0.006 + hoverBoostRef.current * 0.025);
        ctx.beginPath();
        ctx.arc(centerX, centerY, seg.radius, seg.start + pulse, seg.end + pulse);
        ctx.strokeStyle = seg.color;
        ctx.lineWidth = seg.width;
        ctx.globalAlpha = theme === 'dark' ? 0.85 : 0.92;
        ctx.stroke();
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [theme]);

  useEffect(() => {
    if (burstTick > 0) {
      hoverBoostRef.current = 1;
    }
  }, [burstTick]);

  return (
    <div
      className="hero-rainbow-canvas-wrap"
      onMouseEnter={() => {
        hoverBoostRef.current = 0.9;
      }}
      onClick={() => {
        hoverBoostRef.current = 1.2;
        soundEngine.playNoteSweep(500, 820, 0.14, 0.04);
      }}
      title="Interactive rainbow waves"
    >
      <canvas
        ref={canvasRef}
        data-enable-interactive-features="true"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

export default function Hero({ theme, onOpenAbout }) {
  const [quoteIdx, setQuoteIdx] = useState(-1);
  const [burstTick, setBurstTick] = useState(0);

  const handleMascotClick = () => {
    soundEngine.playPop(640, 0.08, 0.06);
    setBurstTick((t) => t + 1);
    setQuoteIdx((prev) => (prev + 1) % MASCOT_QUOTES.length);
  };

  return (
    <section className="hero-wrapper" aria-label="Hero illustration">
      <div className="hero-sky-bg" />

      {/* Back Cloud Silhouette Waves */}
      <svg
        className="hero-back-clouds"
        viewBox="0 0 1440 456"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="cloud-fill-500"
          d="M0,192 C140,120 260,210 410,178 C540,150 660,90 810,145 C950,196 1090,110 1250,130 C1340,141 1400,115 1440,95 L1440,456 L0,456 Z"
        />
        <path
          className="cloud-fill-400"
          d="M0,255 C115,210 215,275 350,245 C490,214 600,155 755,210 C895,260 1020,180 1190,205 C1310,222 1385,180 1440,165 L1440,456 L0,456 Z"
        />
      </svg>

      {/* Interactive Rainbow Arc */}
      <div className="hero-rainbow-layer">
        <RainbowCanvas theme={theme} burstTick={burstTick} />
      </div>

      {/* Foreground Asymmetric Swooping Clouds */}
      <svg
        className="hero-foreground-clouds"
        viewBox="0 0 1440 295"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="cloud-fill-300"
          d="M0,128 C160,65 360,72 520,132 C680,192 840,165 985,118 C1130,72 1295,95 1440,145 L1440,295 L0,295 Z"
        />
        <path
          className="cloud-fill-100"
          d="M0,188 C170,132 390,138 565,198 C725,254 885,220 1045,175 C1205,130 1335,152 1440,196 L1440,295 L0,295 Z"
        />
        {/* Main white/dark foreground swoop dipping into a valley under the mascot */}
        <path
          className="cloud-fill-bg"
          d="M0,104 C210,48 490,74 685,204 C755,250 795,274 845,256 C915,232 955,195 1030,220 C1120,250 1245,268 1315,224 C1375,186 1412,150 1440,135 L1440,295 L0,295 Z"
        />
      </svg>

      {/* 3D Mascot Sitting in the Cloud Valley */}
      <div className="hero-mascot-stage">
        <button
          type="button"
          className="mascot-figure-btn"
          onClick={handleMascotClick}
          onDoubleClick={onOpenAbout}
          aria-label="Pratiush Kumar 3D mascot — click for a greeting"
        >
          {quoteIdx >= 0 && (
            <span className="hero-speech-bubble" key={quoteIdx}>
              {MASCOT_QUOTES[quoteIdx]}
            </span>
          )}
          <img
            src="/images/mascot-light.webp"
            alt="Pratiush Kumar sitting cross-legged in a yellow hoodie"
            className="mascot-img mascot-img-light"
            draggable="false"
          />
          <img
            src="/images/mascot-dark.webp"
            alt="Pratiush Kumar sitting cross-legged in a yellow hoodie"
            className="mascot-img mascot-img-dark"
            draggable="false"
          />
        </button>
      </div>
    </section>
  );
}
