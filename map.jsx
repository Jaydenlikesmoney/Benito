// Benito — SVG map. Organic, mountain-contour-following city.
// Districts are hoverable / clickable polygons.
// Cable cars animate along paths. Mode swaps view state.

const { useState, useEffect, useRef, useMemo } = React;

function BenitoMap({ activeId, onPick, mode, era, setHover }) {
  // cable car animation
  const [t, setT] = useState(0);
  useEffect(() => {
    let raf, start = performance.now();
    const loop = (now) => {
      setT(((now - start) / 22000) % 1); // 22s loop
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // cable car paths (quadratic bezier approximations for position)
  const cablePaths = [
    { a: [180, 560], c: [440, 300], b: [640, 420] },
    { a: [640, 420], c: [820, 360], b: [980, 300] },
    { a: [520, 560], c: [700, 500], b: [880, 560] },
  ];
  const bez = (p, a, c, b) => ({
    x: (1 - p) * (1 - p) * a[0] + 2 * (1 - p) * p * c[0] + p * p * b[0],
    y: (1 - p) * (1 - p) * a[1] + 2 * (1 - p) * p * c[1] + p * p * b[1],
  });

  // districts polygons (hand-placed organic blobs)
  const DBLOBS = {
    origins:    "M 380 330 Q 420 310 460 330 Q 480 360 460 395 Q 420 410 380 395 Q 360 365 380 330 Z",
    form:       "M 500 410 Q 550 395 595 415 Q 615 450 590 480 Q 540 495 495 475 Q 480 440 500 410 Z",
    resources:  "M 650 350 Q 720 335 770 365 Q 785 400 755 425 Q 700 440 650 415 Q 635 380 650 350 Z",
    power:      "M 470 245 Q 520 225 570 245 Q 590 275 565 305 Q 510 320 470 300 Q 450 270 470 245 Z",
    design:     "M 590 490 Q 650 475 705 500 Q 720 535 690 560 Q 630 575 580 555 Q 570 520 590 490 Z",
    economy:    "M 735 470 Q 790 455 830 480 Q 845 510 820 535 Q 770 548 730 525 Q 720 495 735 470 Z",
    crisis:     "M 340 490 Q 400 475 445 495 Q 460 525 435 550 Q 380 565 335 545 Q 320 515 340 490 Z",
    resilience: "M 820 330 Q 880 315 920 340 Q 935 370 910 395 Q 855 410 815 385 Q 800 355 820 330 Z",
    memory:     "M 260 410 Q 310 395 350 420 Q 365 450 340 475 Q 285 485 250 460 Q 240 430 260 410 Z",
  };

  const LABELS = {
    origins:    { x: 420, y: 365, t: "Plaza del Origen" },
    form:       { x: 548, y: 450, t: "El Dédalo" },
    resources:  { x: 712, y: 390, t: "Trust de la Tierra" },
    power:      { x: 520, y: 275, t: "Asamblea" },
    design:     { x: 645, y: 528, t: "Kit-de-Partes" },
    economy:    { x: 782, y: 505, t: "Corredor Galápagos" },
    crisis:     { x: 392, y: 522, t: "Memoria del Temblor" },
    resilience: { x: 867, y: 362, t: "Jardín Semillero" },
    memory:     { x: 302, y: 438, t: "Arcada de la Memoria" },
  };

  // mode-based opacity for the "colonial overlay" (rigid grid) vs utopian (organic)
  const colonialGridOpacity = mode === "colonial" ? 0.7 : (mode === "present" ? 0.25 : 0.05);
  const organicOpacity       = mode === "utopian" ? 1 : (mode === "present" ? 0.9 : 0.4);
  const rainforestOpacity    = mode === "utopian" ? 1 : 0.55;

  // era tint (past → future). just a hue shift on the sky wash.
  const eraIndex = ERAS.findIndex(e => e.id === era);
  const skyAlpha = 0.0 + (eraIndex / (ERAS.length - 1)) * 0.06;

  return (
    <svg viewBox="0 0 1200 720" className="map-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="sky" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="oklch(0.28 0.04 155)" stopOpacity={1} />
          <stop offset="100%" stopColor="oklch(0.18 0.015 150)" stopOpacity={1} />
        </radialGradient>
        <radialGradient id="mist" cx="50%" cy="80%" r="60%">
          <stop offset="0%" stopColor="oklch(0.90 0.01 100)" stopOpacity={0.08} />
          <stop offset="100%" stopColor="oklch(0.90 0.01 100)" stopOpacity={0} />
        </radialGradient>
        <pattern id="coloGrid" width="40" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 0 L 40 0 M 0 0 L 0 28" stroke="oklch(0.55 0.03 50)" strokeWidth="0.5" opacity="0.7" />
        </pattern>
        <filter id="soft"><feGaussianBlur stdDeviation="0.4" /></filter>
      </defs>

      <rect width="1200" height="720" fill="url(#sky)" />
      <rect width="1200" height="720" fill="oklch(0.58 0.09 40)" opacity={skyAlpha} />

      {/* Terrain contour lines */}
      <g className="terrain" opacity={organicOpacity}>
        {Array.from({ length: 16 }).map((_, i) => {
          const y = 120 + i * 30;
          const amp = 18 + (i % 4) * 6;
          const d = `M -20 ${y} Q 200 ${y - amp} 400 ${y} T 800 ${y + (i % 3) * 4} T 1220 ${y - amp/2}`;
          return <path key={i} d={d} className="terrain-contour" />;
        })}
      </g>

      {/* Rainforest splotches (south-east) */}
      <g opacity={rainforestOpacity}>
        <path d="M 900 560 Q 1000 540 1080 580 Q 1140 640 1060 680 Q 960 700 890 670 Q 860 610 900 560 Z" className="rainforest" />
        <path d="M 940 580 Q 1010 570 1060 600 Q 1090 640 1030 660 Q 970 670 930 640 Q 920 610 940 580 Z" className="rainforest-2" />
        <text x="1000" y="630" className="district-label" textAnchor="middle">RAINFOREST EDGE</text>
      </g>

      {/* Lake (west) */}
      <g opacity={organicOpacity}>
        <path d="M 120 360 Q 180 345 220 365 Q 235 395 210 415 Q 155 425 125 405 Q 105 385 120 360 Z" className="lake" />
        <text x="170" y="390" className="district-label" textAnchor="middle">LAGO</text>
      </g>

      {/* River (snakes through) */}
      <path d="M 60 180 Q 180 200 260 240 Q 340 275 380 320 Q 430 370 500 400 Q 580 430 640 470 Q 720 500 820 520 Q 920 540 1140 560" className="river" opacity={organicOpacity} />

      {/* Volcano (northwest) */}
      <g className="volcano-group">
        <polygon points="150,180 220,60 290,180" className="volcano" />
        <polygon points="200,100 220,60 240,100 232,120 208,120" className="volcano-cap" />
        <text x="220" y="200" className="district-label" textAnchor="middle">VOLCÁN</text>
      </g>
      <g className="volcano-group">
        <polygon points="980,170 1040,80 1100,170" className="volcano" />
        <polygon points="1020,120 1040,80 1060,120 1053,135 1027,135" className="volcano-cap" />
        <text x="1040" y="190" className="district-label" textAnchor="middle">EL PANECILLO</text>
      </g>

      {/* Colonial rigid grid overlay (fades with mode) */}
      <g opacity={colonialGridOpacity}>
        <rect x="420" y="240" width="280" height="220" fill="url(#coloGrid)" />
        <rect x="420" y="240" width="280" height="220" fill="none" stroke="oklch(0.55 0.03 50)" strokeWidth="0.8" opacity="0.6" />
        {mode === "colonial" && (
          <text x="560" y="232" className="district-label" textAnchor="middle" style={{fill: "oklch(0.70 0.06 50)"}}>COLONIAL TRAZA</text>
        )}
      </g>

      {/* Organic street network */}
      <g opacity={organicOpacity}>
        {/* major winding streets */}
        <path d="M 100 520 Q 260 480 380 500 Q 500 530 620 520 Q 760 500 900 530 Q 1020 560 1140 530" className="street-major" />
        <path d="M 120 380 Q 280 340 440 360 Q 580 380 720 370 Q 860 350 1020 380" className="street-major" />
        <path d="M 140 260 Q 300 220 480 250 Q 640 280 800 260 Q 940 240 1080 270" className="street-major" />
        {/* minor streets - pseudo-random organic */}
        {Array.from({ length: 28 }).map((_, i) => {
          const y1 = 200 + (i * 19) % 400;
          const y2 = y1 + 30 + (i * 13) % 40;
          const x1 = 100 + (i * 47) % 1000;
          const x2 = x1 + 40 + (i * 11) % 120;
          const cy = (y1 + y2) / 2 + ((i % 3) - 1) * 25;
          const cx = (x1 + x2) / 2 + ((i % 4) - 2) * 30;
          return <path key={i} d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} className="street" />;
        })}
        {/* connecting diagonals */}
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 150 + i * 70;
          const d = `M ${x} 240 Q ${x + (i % 2 === 0 ? 20 : -20)} 380 ${x + (i % 3) * 15} 530`;
          return <path key={`v${i}`} d={d} className="street" />;
        })}
      </g>

      {/* District blobs */}
      <g className="districts">
        {DISTRICTS.map(d => (
          <g key={d.id}>
            <path
              d={DBLOBS[d.id]}
              className={`district-blob ${activeId === d.id ? "active" : ""}`}
              onClick={() => onPick(d.id)}
              onMouseMove={e => setHover({ id: d.id, x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setHover(null)}
            />
            <text
              x={LABELS[d.id].x}
              y={LABELS[d.id].y}
              className={`district-label ${activeId === d.id ? "pin" : ""}`}
              textAnchor="middle"
            >
              {d.n} · {LABELS[d.id].t}
            </text>
          </g>
        ))}
      </g>

      {/* Cable car lines */}
      <g className="cable-lines">
        {cablePaths.map((cp, i) => (
          <path key={i} d={`M ${cp.a[0]} ${cp.a[1]} Q ${cp.c[0]} ${cp.c[1]} ${cp.b[0]} ${cp.b[1]}`} className="cable-line" />
        ))}
      </g>

      {/* Cable car cars */}
      {cablePaths.map((cp, i) => {
        const p = (t + i * 0.3) % 1;
        const { x, y } = bez(p, cp.a, cp.c, cp.b);
        return (
          <g key={`car-${i}`} transform={`translate(${x},${y})`}>
            <rect x={-6} y={-4} width={12} height={8} className="cable-car" rx={1} />
            <line x1={0} y1={-4} x2={0} y2={-10} stroke="oklch(0.55 0.03 140)" strokeWidth={0.6} />
          </g>
        );
      })}

      {/* Points of interest */}
      <g>
        <circle cx={220} cy={150} r={3} className="poi" />
        <text x={235} y={154} className="poi-label">Cotopaxi</text>
        <circle cx={1040} cy={140} r={3} className="poi" />
        <text x={1055} y={144} className="poi-label">El Panecillo</text>
        <circle cx={1100} cy={600} r={3} className="poi" />
        <text x={1088} y={620} className="poi-label" textAnchor="end">Galápagos corridor →</text>
        <circle cx={170} cy={380} r={3} className="poi" />
        <text x={185} y={384} className="poi-label">Quilotoa</text>
      </g>

      {/* Mist overlay */}
      <rect width="1200" height="720" fill="url(#mist)" />

      {/* Compass */}
      <g transform="translate(1140, 100)">
        <circle r={22} fill="none" stroke="oklch(0.55 0.03 140)" strokeWidth={0.5} opacity={0.5}/>
        <line x1={0} y1={-18} x2={0} y2={18} stroke="var(--ember)" strokeWidth={0.8}/>
        <polygon points="0,-22 -4,-12 4,-12" fill="var(--ember)" />
        <text y={-28} textAnchor="middle" className="compass">N</text>
      </g>

      {/* scale bar */}
      <g transform="translate(60, 680)">
        <line x1={0} y1={0} x2={100} y2={0} stroke="oklch(0.55 0.03 140)" strokeWidth={1}/>
        <line x1={0} y1={-3} x2={0} y2={3} stroke="oklch(0.55 0.03 140)" strokeWidth={1}/>
        <line x1={100} y1={-3} x2={100} y2={3} stroke="oklch(0.55 0.03 140)" strokeWidth={1}/>
        <text x={50} y={14} textAnchor="middle" className="compass">2 KM</text>
      </g>
    </svg>
  );
}

Object.assign(window, { BenitoMap });
