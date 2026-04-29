// Benito — Exhibit drawer + before/after crisis slider + credits card

const { useState: useStateP, useRef: useRefP, useEffect: useEffectP } = React;

function BeforeAfter({ leftLabel = "BEFORE · 2060", rightLabel = "AFTER · 2065", leftCaption = "Pre-earthquake masonry district", rightCaption = "Base-isolated rebuild, 2065" }) {
  const [sp, setSp] = useStateP(50);
  const ref = useRefP(null);
  const dragging = useRefP(false);

  const move = (clientX) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    setSp(p);
  };
  useEffectP(() => {
    const up = () => (dragging.current = false);
    const mv = (e) => { if (dragging.current) move(e.clientX); };
    const tmv = (e) => { if (dragging.current && e.touches[0]) move(e.touches[0].clientX); };
    window.addEventListener("mouseup", up);
    window.addEventListener("mousemove", mv);
    window.addEventListener("touchmove", tmv);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mouseup", up);
      window.removeEventListener("mousemove", mv);
      window.removeEventListener("touchmove", tmv);
      window.removeEventListener("touchend", up);
    };
  }, []);

  return (
    <div
      className="ba" ref={ref} style={{"--sp": `${sp}%`}}
      onMouseDown={(e) => { dragging.current = true; move(e.clientX); }}
      onTouchStart={(e) => { dragging.current = true; if (e.touches[0]) move(e.touches[0].clientX); }}
    >
      {/* BEFORE — rigid grid, cracked */}
      <div className="layer" style={{
        background: "linear-gradient(oklch(0.22 0.02 40), oklch(0.18 0.015 40))"
      }}>
        <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
          {/* grid of rigid blocks */}
          {Array.from({length:8}).map((_,r)=>Array.from({length:14}).map((_,c)=>(
            <rect key={`${r}-${c}`} x={c*28+8} y={r*26+8} width={24} height={22}
              fill={`oklch(0.32 0.03 ${40 + (r+c)%20})`} stroke="oklch(0.50 0.04 40)" strokeWidth={0.3} />
          )))}
          {/* crack lines */}
          <path d="M 20 10 L 80 100 L 140 60 L 220 180 L 340 120 L 395 210" stroke="oklch(0.75 0.14 45)" strokeWidth={2} fill="none" opacity={0.85}/>
          <path d="M 0 140 L 120 160 L 200 110 L 280 190" stroke="oklch(0.75 0.14 45)" strokeWidth={1.4} fill="none" opacity={0.7}/>
          <text x={200} y={215} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize={8} fill="oklch(0.85 0.01 100)" letterSpacing={2}>{leftCaption.toUpperCase()}</text>
        </svg>
      </div>
      {/* AFTER — organic, rebuilt */}
      <div className="layer after" style={{
        background: "linear-gradient(oklch(0.26 0.04 155), oklch(0.20 0.02 155))"
      }}>
        <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
          {/* organic plots */}
          {Array.from({length:24}).map((_,i)=>{
            const cx = (i*47)%380 + 12;
            const cy = (i*31)%200 + 12;
            const rx = 12 + (i%4)*3;
            const ry = 10 + (i%3)*2;
            return <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={`oklch(0.34 0.055 ${140 + (i%20)})`} stroke="oklch(0.55 0.05 145)" strokeWidth={0.4}/>;
          })}
          {/* memory arcade path */}
          <path d="M 10 100 Q 100 80 180 130 Q 260 160 340 110 Q 380 95 395 110" stroke="oklch(0.75 0.14 45)" strokeWidth={1.4} fill="none" strokeDasharray="3 2"/>
          {/* plaques */}
          {[[60,95],[180,130],[280,140],[355,110]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r={2.4} fill="oklch(0.75 0.14 45)"/>
          ))}
          <text x={200} y={215} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize={8} fill="oklch(0.92 0.01 100)" letterSpacing={2}>{rightCaption.toUpperCase()}</text>
        </svg>
      </div>
      <div className="handle"></div>
      <div className="tag l">{leftLabel}</div>
      <div className="tag r">{rightLabel}</div>
    </div>
  );
}

function ExhibitDrawer({ district, onClose }) {
  const open = !!district;
  const scrollRef = useRefP(null);
  useEffectP(() => { if (open && scrollRef.current) scrollRef.current.scrollTop = 0; }, [district && district.id]);

  return (
    <React.Fragment>
      <div className={`drawer-bg ${open ? "open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`} role="dialog" aria-hidden={!open}>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <div className="scroll" ref={scrollRef}>
          {district && (
            <React.Fragment>
              <div className="kicker"><span>EXHIBIT {district.n}</span><span className="line"></span><span>{district.kicker}</span></div>
              <h1 dangerouslySetInnerHTML={{__html: district.title}} />
              <div className="byline">{district.byline}</div>

              {district.sections.map((s, i) => (
                <React.Fragment key={i}>
                  <h2>{s.h}</h2>
                  <p dangerouslySetInnerHTML={{__html: s.p}} />
                </React.Fragment>
              ))}

              {district.stats && (
                <div className="statrow">
                  {district.stats.map((s, i) => (
                    <div className="s" key={i}><div className="n">{s.n}</div><div className="l">{s.l}</div></div>
                  ))}
                </div>
              )}

              {district.isCrisis && (
                <React.Fragment>
                  <h2>1868 — Reconstruction, visualized</h2>
                  <p>Drag the handle to see what the 1868 earthquake rebuild changed — from the rigid colonial Spanish grid (which collapsed in the shake) to the layered, contour-following barrio pattern that replaced it.</p>
                  <BeforeAfter
                    leftLabel="BEFORE · 1867"
                    rightLabel="AFTER · 1875"
                    leftCaption="Colonial Spanish grid"
                    rightCaption="Barrio-led organic rebuild"
                  />
                </React.Fragment>
              )}

              {district.id === "memory" && (
                <React.Fragment>
                  <blockquote>The irregular street is not a failure of planning. It is the plan.</blockquote>
                </React.Fragment>
              )}
            </React.Fragment>
          )}
        </div>
      </aside>
    </React.Fragment>
  );
}

function CreditsButton({ onOpen }) {
  return (
    <button className="meta-btn" onClick={onOpen} aria-label="Credits">CREDITS</button>
  );
}

function CreditsDrawer({ open, onClose }) {
  return (
    <React.Fragment>
      <div className={`drawer-bg ${open ? "open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`} role="dialog" aria-hidden={!open}>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <div className="scroll">
          <div className="kicker"><span>COLOPHON</span><span className="line"></span><span>Team</span></div>
          <h1>A city, <em>in five hands</em></h1>
          <div className="byline">Future Urban History Project · 2026</div>
          <p>Benito is a speculative atlas of a utopian Quito in the year 2100. It was imagined, researched, and written by a team of five students for the Future Urban History Project. Each section of the atlas credits the curator responsible for its material.</p>

          <div className="credits-card">
            <h2>CURATORS</h2>
            <div className="grid">
              <div className="p"><strong>Anita</strong>Origins · Urban Form · Governance</div>
              <div className="p"><strong>Jack</strong>Resources & Development</div>
              <div className="p"><strong>Jason</strong>Design & Built Environment · Memory & Identity</div>
              <div className="p"><strong>Rita</strong>Economic Engine · Sustainability & Resilience</div>
              <div className="p"><strong>Jayden</strong>Crisis & Transformation</div>
            </div>
          </div>

          <h2>THEORY & SOURCES</h2>
          <ul>
            <li><strong>Ganjavie · Sardar</strong>Critical utopia — not a perfect place, but a corrective</li>
            <li><strong>Jill Grant</strong>Globalizing authority vs. diffusing authority</li>
            <li><strong>James Scott</strong>Legibility and the resistance of the irregular city</li>
            <li><strong>Anthony King</strong>Colonial planning as a system of power and hierarchy</li>
            <li><strong>Lecture 8</strong>Reconciling natural heritage with prosperity · Owen's New Lanark</li>
            <li><strong>Lecture 9</strong>Participatory governance · Curitiba · Living Seawalls</li>
            <li><strong>Lecture 11</strong>Hudson Yards · critique of privatized urbanism · Haussmann's Paris</li>
            <li><strong>Ayni</strong>Andean principle of mutual obligation and reciprocity</li>
            <li><strong>Battle of Chincha, 2022</strong>Central memorialized event in the city's identity</li>
          </ul>

          <h2>HOW TO READ THIS ATLAS</h2>
          <p>Click any district on the map to open its exhibit. Use the timeline at the bottom to scrub through the city's history — from the Inca settlement around 1400 to the present of 2100. The view toggle at lower-right lets you compare the colonial grid, the present city, and the fully utopian projection. Watch the cable cars move; they connect downtown, the hillside barrios, and the scenic lookouts.</p>
        </div>
      </aside>
    </React.Fragment>
  );
}

Object.assign(window, { ExhibitDrawer, CreditsButton, CreditsDrawer, BeforeAfter });
