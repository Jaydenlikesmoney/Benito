// Benito — Crisis & Transformation tab.

const { useState: useSC, useEffect: useEC } = React;

function CrisisPage() {
  const [active, setActive] = useSC("eq"); // "eq" | "unrest"
  const [shake, setShake] = useSC(0);

  // gentle scrub for the timeline cursor
  const [t, setT] = useSC(0);
  useEC(() => {
    let raf,start = performance.now();
    const loop = (now) => {
      setT((now - start) / 14000 % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // earthquake shake animation hook (toggle on click)
  useEC(() => {
    if (shake === 0) return;
    let raf,start = performance.now();
    const loop = (now) => {
      const d = (now - start) / 1000;
      if (d > 1.4) {setShake(0);return;}
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [shake]);

  // Domains reshaped — used by both crises
  const domains = ["FORM", "DESIGN", "GOVERNANCE", "ECONOMY", "SOCIAL"];

  const eqAfter = {
    FORM: "Rigid Spanish grid abandoned. Streets and lanes follow contours, hill seams, and seismic faults.",
    DESIGN: "Low-rise rock-and-brick replaces stone-and-mortar. Monumental colonial structures preserved selectively, not rebuilt to dominate.",
    GOVERNANCE: "Centralized colonial authority weakened. Barrio councils, born to coordinate rebuilding, become the seed of decentralized neighborhood governance.",
    ECONOMY: "Dependence on extractive colonial industries declines. Communities reinvest in local craftsmanship and Andean agricultural traditions.",
    SOCIAL: "Reconstruction is communal. Mutual aid across barrios is normalized — the early ground of what later becomes Ayni in policy."
  };

  const unrestAfter = {
    FORM: "Hillside communities stitched into the cable-car network as full nodes — no longer scenic backdrops to a tourist circuit.",
    DESIGN: "Civic plazas redesigned with Andean cosmological elements; signage trilingual (Kichwa · Spanish · English).",
    GOVERNANCE: "Indigenous representation guaranteed on every barrio council. Participatory budgeting required for any tourism-related development.",
    ECONOMY: "Shift from elite-controlled tourism to community-owned cooperatives. Profits are legally bound to circulate locally — Ayni codified.",
    SOCIAL: "Identity reframes from \"post-colonial\" to decolonized and plural. Indigenous sovereignty is no longer a heritage performance — it is an active governing force."
  };

  const data = active === "eq" ? {
    label: "Distant past",
    year: "1868",
    name: "The Great Andean Earthquake",
    abstract: "The earthquake devastated colonial Benito, collapsing the rigid Spanish grid, churches, and stone-and-mortar housing built atop unstable volcanic terrain. The disaster exposed the fragility of imposed European urban forms in an Andean landscape.",
    after: eqAfter
  } : {
    label: "Recent past",
    year: "2042",
    name: "The Indigenous Unrest",
    abstract: "As global ecotourism revenues surged, tensions emerged between municipal elites who sought to commodify Indigenous heritage and Andean communities who felt their culture was being staged for outsiders rather than lived. Sustained protests, blockades of cable-car lines, and the symbolic reclamation of Mitad del Mundo forced a structural reckoning.",
    after: unrestAfter
  };

  return (
    <div className="pd-page">
      {/* Hero */}
      <div className="pd-hero">
        <div className="pd-kicker">EXHIBIT 07 · DEEP DIVE</div>
        <h1 className="pd-title">Two wounds that <em>reshaped</em> the city</h1>
        <p className="pd-lede">Benito's history holds two crises — one in the distant past, one in the recent past. In each case, response did not restore the prior order; it <em>refounded</em> it. Crisis here functions not as rupture but as a <em>corrective force</em> returning the city to its Andean, communal foundations.</p>
      </div>

      {/* Stats */}
      <div className="pd-stats">
        <div className="pd-stat"><div className="n">1868</div><div className="l">The Great Andean Earthquake</div></div>
        <div className="pd-stat"><div className="n">2042</div><div className="l">The Indigenous Unrest</div></div>
        <div className="pd-stat"><div className="n">174 yr</div><div className="l">Span between the two</div></div>
        <div className="pd-stat"><div className="n">Both</div><div className="l">Reshaped form, governance, economy, social</div></div>
      </div>

      {/* Crisis selector */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">○</div>
          <div>
            <h2>Two crises, side by side</h2>
            <p>Switch between the two to see what each crisis was, and what the city became <em>because</em> of it. The chart below tracks the same five domains — form, design, governance, economy, social — across both wounds.</p>
          </div>
        </div>

        <div className="cr-tabs">
          <button className={`cr-tab ${active === "eq" ? "on" : ""}`} onClick={() => setActive("eq")}>
            <div className="cr-tab-y">1868</div>
            <div className="cr-tab-n">The Great Andean Earthquake</div>
            <div className="cr-tab-l">Distant past</div>
          </button>
          <button className={`cr-tab ${active === "unrest" ? "on" : ""}`} onClick={() => setActive("unrest")}>
            <div className="cr-tab-y">2042</div>
            <div className="cr-tab-n">The Indigenous Unrest</div>
            <div className="cr-tab-l">Recent past</div>
          </button>
        </div>

        {/* Crisis card */}
        <div className="cr-card">
          <div className="cr-card-head">
            <div>
              <div className="cr-card-kicker">{data.label.toUpperCase()} · {data.year}</div>
              <div className="cr-card-name">{data.name}</div>
            </div>
            {active === "eq" &&
            <button className="cr-shake-btn" onClick={() => setShake((s) => s + 1)}>SIMULATE TREMOR</button>
            }
          </div>

          <div className={`cr-illu ${shake ? "cr-shake" : ""} ${active === "unrest" ? "unrest" : ""}`}>
            <svg viewBox="0 0 1200 320" preserveAspectRatio="xMidYMid meet">
              {active === "eq" ?
              <g>
                  <defs>
                    <linearGradient id="crSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.20 0.025 50)" />
                      <stop offset="100%" stopColor="oklch(0.16 0.015 50)" />
                    </linearGradient>
                  </defs>
                  <rect width="1200" height="320" fill="url(#crSky)" />

                  {/* mountain silhouette */}
                  <path d="M 0 230 L 200 130 L 380 200 L 580 110 L 760 180 L 940 130 L 1100 200 L 1200 160 L 1200 320 L 0 320 Z"
                fill="oklch(0.22 0.02 50)" />

                  {/* fault line cracks */}
                  <path d="M 60 290 L 180 240 L 280 280 L 420 230 L 560 270 L 700 220 L 840 260 L 980 230 L 1140 280"
                stroke="oklch(0.78 0.10 45)" strokeWidth="1.6" fill="none" opacity="0.85" />
                  <path d="M 320 320 L 360 270 L 340 250 L 380 220" stroke="oklch(0.78 0.10 45)" strokeWidth="1" fill="none" />
                  <path d="M 720 320 L 760 270 L 740 240 L 780 200" stroke="oklch(0.78 0.10 45)" strokeWidth="1" fill="none" />

                  {/* collapsed grid (broken Spanish blocks) */}
                  {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => {
                  const x = c * 92 + 14;
                  const y = 80 + r * 40;
                  const tilt = c * r * 7 % 18 - 9;
                  const broken = c * r % 5 === 0;
                  return (
                    <g key={`${r}-${c}`} transform={`rotate(${tilt} ${x + 34} ${y + 14})`} opacity={broken ? 0.45 : 0.85}>
                        <rect x={x} y={y} width={70} height={26}
                      fill={broken ? "oklch(0.26 0.02 50)" : "oklch(0.32 0.025 50)"}
                      stroke="oklch(0.55 0.04 50)" strokeWidth="0.4" />
                        {broken && <line x1={x + 10} y1={y + 6} x2={x + 60} y2={y + 22} stroke="oklch(0.78 0.10 45)" strokeWidth="0.6" />}
                      </g>);

                }))}

                  <text x={30} y={32} className="pd-svg-label" style={{ fill: "oklch(0.82 0.10 45)" }}>FAULT LINE EXPOSED</text>
                  <text x={30} y={48} className="pd-svg-label">COLONIAL GRID COLLAPSES UNDER ANDEAN GROUND</text>
                </g> :

              <g>
                  <defs>
                    <linearGradient id="crSkyU" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.22 0.04 145)" />
                      <stop offset="100%" stopColor="oklch(0.16 0.015 150)" />
                    </linearGradient>
                  </defs>
                  <rect width="1200" height="320" fill="url(#crSkyU)" />

                  {/* mountain */}
                  <path d="M 0 240 L 220 150 L 420 210 L 620 130 L 820 200 L 1020 150 L 1200 220 L 1200 320 L 0 320 Z"
                fill="oklch(0.22 0.03 150)" />

                  {/* a horizontal cable line, blocked */}
                  <line x1={0} y1={170} x2={1200} y2={170}
                stroke="oklch(0.55 0.03 140)" strokeWidth="0.6" strokeDasharray="3 3" />
                  {[200, 460, 740, 1000].map((cx, i) =>
                <g key={i}>
                      <line x1={cx} y1={158} x2={cx} y2={170} stroke="oklch(0.55 0.03 140)" strokeWidth="0.5" />
                      <rect x={cx - 9} y={158} width={18} height={11} rx={2} fill="oklch(0.32 0.04 145)" stroke="var(--ember)" strokeWidth="0.6" />
                    </g>
                )}
                  <line x1={420} y1={130} x2={500} y2={210} stroke="var(--ember)" strokeWidth="2" />
                  <text x={460} y={120} textAnchor="middle" className="pd-svg-label" style={{ fill: "var(--ember-2)" }}>BLOCKADE</text>

                  {/* crowd of figures */}
                  {Array.from({ length: 64 }).map((_, i) => {
                  const cx = 60 + i * 17 % 1100;
                  const cy = 230 + i % 4 * 12;
                  return (
                    <g key={i} opacity={0.85 - i % 5 * 0.1}>
                        <circle cx={cx} cy={cy} r={3} fill="oklch(0.55 0.06 145)" />
                        <line x1={cx} y1={cy + 3} x2={cx} y2={cy + 12} stroke="oklch(0.55 0.06 145)" strokeWidth="1" />
                      </g>);

                })}

                  {/* banner */}
                  <g transform="translate(560, 250)">
                    <rect x={-90} y={-20} width={180} height={26} fill="oklch(0.20 0.02 145)" stroke="var(--ember)" strokeWidth="0.6" />
                    <text x={0} y={-3} textAnchor="middle" className="pd-svg-label" style={{ fill: "var(--ember-2)" }}>MITAD DEL MUNDO RECLAIMED</text>
                  </g>

                  <text x={30} y={32} className="pd-svg-label" style={{ fill: "var(--ember-2)" }}>STRUCTURAL RECKONING</text>
                  <text x={30} y={48} className="pd-svg-label">A COMMODIFIED HERITAGE REFUSED BY THOSE WHO LIVE IT</text>
                </g>
              }
            </svg>
          </div>

          <p className="cr-abstract">{data.abstract}</p>
        </div>

        {/* Reshaping matrix */}
        <div className="cr-after-head">
          <div className="cr-after-tag">WHAT CHANGED, IN FIVE DOMAINS</div>
          <div className="cr-after-arrow">↓</div>
        </div>
        <div className="cr-after">
          {domains.map((dom) =>
          <div className="cr-after-row" key={dom}>
              <div className="cr-after-dom">{dom}</div>
              <div className="cr-after-text">{data.after[dom]}</div>
            </div>
          )}
        </div>
      </section>

      {/* Crossing — both crises on one timeline */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">A</div>
          <div>
            <h2>Both wounds, on one line</h2>
            <p>Time is shown as the city tells it — anchored at refoundings, not at calendar centuries.</p>
          </div>
        </div>

        <div className="cr-line">
          <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMid meet">
            <line x1={60} y1={140} x2={1140} y2={140} stroke="oklch(0.40 0.03 145)" strokeWidth="0.8" />
            {[
            { x: 80, y: "1534", l: "Spanish founding" },
            { x: 280, y: "1868", l: "Earthquake", crisis: true },
            { x: 540, y: "1995", l: "Petrostate apex" },
            { x: 760, y: "2042", l: "Indigenous Unrest", crisis: true },
            { x: 980, y: "2078", l: "Sovereignty Amendment" },
            { x: 1120, y: "2100", l: "Today" }].
            map((p, i) =>
            <g key={i}>
                <line x1={p.x} y1={140} x2={p.x} y2={p.crisis ? 100 : 120} stroke={p.crisis ? "var(--ember)" : "oklch(0.55 0.05 145)"} strokeWidth={p.crisis ? 1.4 : 0.8} />
                <circle cx={p.x} cy={p.crisis ? 96 : 118} r={p.crisis ? 6 : 3} fill={p.crisis ? "var(--ember)" : "oklch(0.55 0.05 145)"} />
                <text x={p.x} y={p.crisis ? 86 : 108} textAnchor="middle" className="pd-svg-label" style={{ fill: p.crisis ? "var(--ember-2)" : "var(--ink)" }}>{p.y}</text>
                <text x={p.x} y={170} textAnchor="middle" className="pd-svg-label" style={{ fill: "var(--ink-dim)" }}>{p.l}</text>
              </g>
            )}

            {/* moving cursor */}
            <g transform={`translate(${60 + (1140 - 60) * t}, 140)`}>
              <line x1={0} y1={-44} x2={0} y2={44} stroke="var(--ember)" strokeWidth="0.8" opacity="0.5" />
              <circle cx={0} cy={0} r={3} fill="var(--ember)" />
            </g>
          </svg>
        </div>

        <blockquote className="pd-quote">Both crises pushed Benito away from imposed, hierarchical, externally driven models — colonial geometry in 1868, extractive globalized tourism in 2042 — and toward <em>organic form, decentralized governance, cooperative economy, and pluralist identity</em>.</blockquote>
      </section>

      {/* The doctrine */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">B</div>
          <div>
            <h2>Crisis, here, has a doctrine</h2>
            <p>The city does not pretend its wounds did not happen. It studies them, names them, and routes around the conditions that produced them.</p>
          </div>
        </div>

        <div className="pd-features">
          <div className="pd-feat">
            <div className="pd-feat-mark">i</div>
            <div className="pd-feat-h">Do not restore</div>
            <div className="pd-feat-p">Reconstruction never reproduces the prior order. The grid does not return; the elite tour operator does not return. Each refounding is a step, not a loop.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">ii</div>
            <div className="pd-feat-h">Decentralize the response</div>
            <div className="pd-feat-p">Both 1868 and 2042 produced governance that pushed authority outward — from colonial state to barrio council, from municipal elite to indigenous co-governance.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">iii</div>
            <div className="pd-feat-h">Tie wealth to what was nearly lost</div>
            <div className="pd-feat-p">After 1868, craft and Andean agriculture; after 2042, community cooperatives. The economy is rebuilt around what the crisis revealed as precious.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">iv</div>
            <div className="pd-feat-h">Mark, do not bury</div>
            <div className="pd-feat-p">Both wounds are commemorated yearly — the 1868 vigil at the old cathedral steps, the 2042 walk along the reclaimed cable line. The city remembers selectively, but it remembers.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">v</div>
            <div className="pd-feat-h">Read the wound as a teacher</div>
            <div className="pd-feat-p">Each crisis is studied in the city's archive and taught in the schools — not as tragedy, but as the moment Benito learned what it could no longer afford to be.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">vi</div>
            <div className="pd-feat-h">Refound, do not repair</div>
            <div className="pd-feat-p">The civic vocabulary distinguishes <em>repair</em> (return to a prior state) from <em>refounding</em> (begin from a new premise). Benito has refounded twice. It will refound again.</div>
          </div>
        </div>
      </section>

      <div className="pd-footer">
        <div className="pd-footer-mark">⌂</div>
        <div className="pd-footer-sub">
</div>
      </div>
    </div>);
}

Object.assign(window, { CrisisPage });