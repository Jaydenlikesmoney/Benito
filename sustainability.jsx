// Benito — Sustainability & Resilience tab.

function SustainabilityPage() {
  // animated water/circulation flow on the green-infrastructure diagram
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    let raf,start = performance.now();
    const loop = (now) => {
      setT((now - start) / 8000 % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="pd-page">
      {/* Hero */}
      <div className="pd-hero">
        <div className="pd-kicker">EXHIBIT 08 · DEEP DIVE</div>
        <h1 className="pd-title">Staying alive is a <em>practice</em></h1>
        <p className="pd-lede">Sustainability is not a target year — it is a daily, civic discipline. Resilience is not the absence of shock, but the city's ability to <em>absorb, adapt,</em> and emerge differently. Benito defines both across four registers: environmental, social, economic, and political.</p>
      </div>

      {/* Stats */}
      <div className="pd-stats">
        <div className="pd-stat"><div className="n">4</div><div className="l">Registers of resilience</div></div>
        <div className="pd-stat"><div className="n">Adaptive</div><div className="l">Growth, not master-planned</div></div>
        <div className="pd-stat"><div className="n">Councils</div><div className="l">Disaster response, neighbourhood-led</div></div>
        <div className="pd-stat"><div className="n">Caps</div><div className="l">Seasonal tourism quotas in force</div></div>
      </div>

      {/* Definitions in four registers */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">○</div>
          <div>
            <h2>What the words mean here</h2>
            <p>Each register has a working definition specific to Benito's geography and history — a glacier, a colonial inheritance, an oil shock, a council seat.</p>
          </div>
        </div>

        <div className="su-defs">
          <div className="su-def">
            <div className="su-def-tag">ENVIRONMENTAL</div>
            <div className="su-def-h">Sustainability</div>
            <p>Protecting fragile ecosystems — Andean glaciers, the cloud forest, the Galápagos. Development works <em>with</em> nature: terraced farming on steep slopes, inspired by Incan agricultural systems, preserves biodiversity while supporting food security.</p>
          </div>
          <div className="su-def">
            <div className="su-def-tag">SOCIAL</div>
            <div className="su-def-h">Resilience</div>
            <p>A cohesive city resists external pressures — economic shocks, unrest, the seductions of imposed order (Haussmann's Paris, the lesson learned). Benito fosters cooperative neighbourhood governance to strengthen local solidarity, opposing hierarchical colonial legacies.</p>
          </div>
          <div className="su-def">
            <div className="su-def-tag">ECONOMIC</div>
            <div className="su-def-h">Viability</div>
            <p>Reducing dependence on volatile industries — oil, in particular — and tying the economy to natural and cultural assets. The result: resilience against global market shocks the petrostate could never absorb.</p>
          </div>
          <div className="su-def">
            <div className="su-def-tag">POLITICAL</div>
            <div className="su-def-h">Durability</div>
            <p>Decentralized neighbourhood councils prevent elite capture and keep authority diffused enough to survive the loss of any single body. The form of governance is itself a resilience strategy.</p>
          </div>
        </div>
      </section>

      {/* Green infrastructure diagram */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">A</div>
          <div>
            <h2>Design choices that <em>support</em> sustainability</h2>
            <p>Natural features — volcanic slopes, rivers — shape the city's structure rather than being force-fitted into a grid. The diagram traces a single drop of rainwater from glacier to terraced field to rooftop garden to street.</p>
          </div>
        </div>

        <div className="pd-diagram" style={{ aspectRatio: "2.4 / 1" }}>
          <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="suSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.30 0.04 200)" />
                <stop offset="100%" stopColor="oklch(0.18 0.02 155)" />
              </linearGradient>
              <linearGradient id="suSlope" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.32 0.04 145)" />
                <stop offset="100%" stopColor="oklch(0.22 0.03 150)" />
              </linearGradient>
            </defs>
            <rect width="1200" height="500" fill="url(#suSky)" />

            {/* glacier peak */}
            <polygon points="60,260 180,80 300,260" fill="oklch(0.30 0.03 200)" stroke="oklch(0.55 0.03 200)" strokeWidth="0.5" />
            <polygon points="140,200 180,80 220,200 210,220 150,220" fill="oklch(0.92 0.01 200)" opacity="0.92" />
            <text x={180} y={70} textAnchor="middle" className="pd-svg-label" style={{ fill: "oklch(0.85 0.02 200)" }}>GLACIER · ANDES</text>

            {/* terraced slope */}
            <g>
              {[0, 1, 2, 3, 4].map((i) =>
              <path key={i}
              d={`M ${280 + i * 40} ${260 + i * 20} L ${500 - i * 15} ${260 + i * 20} L ${500 - i * 15} ${280 + i * 20} L ${280 + i * 40} ${280 + i * 20} Z`}
              fill={`oklch(${0.30 + i * 0.025} 0.05 ${145 - i * 4})`}
              stroke="oklch(0.55 0.05 145)" strokeWidth="0.4" />
              )}
              <text x={420} y={260} textAnchor="middle" className="pd-svg-label" style={{ fill: "oklch(0.78 0.06 145)" }}>TERRACED FARMS · INCA-INSPIRED</text>
            </g>

            {/* river meandering down */}
            <path d="M 180 240 Q 220 280 260 290 Q 300 300 280 340 Q 260 380 320 400 Q 380 420 420 440"
            stroke="oklch(0.55 0.06 220)" strokeWidth="3" fill="none" opacity="0.85" />
            <path d="M 180 240 Q 220 280 260 290 Q 300 300 280 340 Q 260 380 320 400 Q 380 420 420 440"
            stroke="oklch(0.78 0.10 220)" strokeWidth="1" fill="none" opacity="0.7" strokeDasharray="4 6" strokeDashoffset={-t * 80} />

            {/* city — rooftop gardens */}
            <g>
              {[600, 670, 740, 810, 880, 950, 1020, 1090, 1160].map((x, i) => {
                const h = 60 + i % 4 * 30;
                return (
                  <g key={i}>
                    {/* building */}
                    <rect x={x} y={420 - h} width={50} height={h}
                    fill="oklch(0.28 0.02 50)" stroke="oklch(0.55 0.04 50)" strokeWidth="0.4" />
                    {/* windows */}
                    {Array.from({ length: Math.floor(h / 14) }).map((_, j) =>
                    <rect key={j} x={x + 8} y={420 - h + 8 + j * 14} width={6} height={6} fill="oklch(0.50 0.06 60)" opacity="0.6" />
                    )}
                    {Array.from({ length: Math.floor(h / 14) }).map((_, j) =>
                    <rect key={`w2-${j}`} x={x + 30} y={420 - h + 8 + j * 14} width={6} height={6} fill="oklch(0.50 0.06 60)" opacity="0.6" />
                    )}
                    {/* rooftop garden */}
                    <rect x={x - 2} y={420 - h - 4} width={54} height={6}
                    fill="oklch(0.45 0.10 145)" stroke="oklch(0.55 0.08 145)" strokeWidth="0.3" />
                    {/* tiny plants */}
                    {Array.from({ length: 5 }).map((_, j) =>
                    <circle key={j} cx={x + 5 + j * 11} cy={420 - h - 6} r={2} fill="oklch(0.55 0.12 145)" />
                    )}
                  </g>);

              })}
              <text x={870} y={460} textAnchor="middle" className="pd-svg-label" style={{ fill: "oklch(0.72 0.08 145)" }}>ROOFTOP GARDENS · HEAT-ISLAND BUFFER (cf. SINGAPORE, LIVING SEAWALLS)</text>
            </g>

            {/* horizontal city base */}
            <rect x={580} y={420} width={620} height={80} fill="oklch(0.18 0.012 50)" />
            {/* street with cisterns / water flow */}
            <line x1={580} y1={460} x2={1200} y2={460} stroke="oklch(0.55 0.06 220)" strokeWidth="0.6" opacity="0.6" />
            {[600, 750, 900, 1050, 1180].map((cx, i) =>
            <circle key={i} cx={cx} cy={460} r={4} fill="oklch(0.55 0.06 220)" opacity="0.6" />
            )}

            {/* water-droplet animation along path */}
            {[0, 0.25, 0.5, 0.75].map((off, i) => {
              const p = (t + off) % 1;
              if (p < 0.55) {
                // along the river
                const segs = [
                [180, 240], [220, 280], [260, 290], [300, 300],
                [280, 340], [260, 380], [320, 400], [380, 420], [420, 440]];

                const idx = Math.min(segs.length - 2, Math.floor(p / 0.55 * (segs.length - 1)));
                const local = p / 0.55 * (segs.length - 1) - idx;
                const [ax, ay] = segs[idx];
                const [bx, by] = segs[idx + 1];
                const x = ax + (bx - ax) * local;
                const y = ay + (by - ay) * local;
                return <circle key={i} cx={x} cy={y} r={3} fill="oklch(0.85 0.12 220)" opacity={0.95} />;
              } else {
                // along the city base water line
                const local = (p - 0.55) / 0.45;
                const x = 420 + (1180 - 420) * local;
                return <circle key={i} cx={x} cy={460} r={3} fill="oklch(0.85 0.12 220)" opacity={0.85} />;
              }
            })}

            {/* corner caption */}
            <text x={30} y={28} className="pd-svg-label" style={{ fill: "var(--ember-2)" }}>WATER · ECOSYSTEM · CITY</text>
            <text x={30} y={44} className="pd-svg-label">FROM GLACIER TO TERRACE TO ROOFTOP TO STREET — ONE CONTINUOUS LOOP</text>
          </svg>
        </div>

        <div className="pd-features">
          <div className="pd-feat">
            <div className="pd-feat-mark">i</div>
            <div className="pd-feat-h">Adaptive growth</div>
            <div className="pd-feat-p">Benito avoids Haussmann-style destruction. Streets follow contours, hill seams, and seismic logic — gradual, reversible, repairable.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">ii</div>
            <div className="pd-feat-h">Green infrastructure</div>
            <div className="pd-feat-p">Rooftop gardens reduce heat-island effects in dense neighbourhoods (Singapore; Living Seawalls, Australia). Surface ecology, not just decoration.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">iii</div>
            <div className="pd-feat-h">Inca-inspired terracing</div>
            <div className="pd-feat-p">Steep terrain is farmed in steps, holding soil and biodiversity in place. The agricultural inheritance is also the resilience strategy.</div>
          </div>
        </div>
      </section>

      {/* Decentralized governance as resilience */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">B</div>
          <div>
            <h2>Governance choices that <em>support</em> resilience</h2>
            <p>Decentralization is not only a moral preference — it is an engineering one. A city with no single nervous system has no single point of failure.</p>
          </div>
        </div>

        <div className="pd-drivers">
          <div className="pd-driver">
            <div className="pd-driver-mark">LOCAL</div>
            <div className="pd-driver-h">Autonomous councils</div>
            <div className="pd-driver-p">Each barrio runs its own council. Local voices drive solutions. Elite capture is structurally harder when there is no elite seat to capture.</div>
          </div>
          <div className="pd-driver">
            <div className="pd-driver-mark">TRUST</div>
            <div className="pd-driver-h">Built through participation</div>
            <div className="pd-driver-p">Participatory budgeting and standing assemblies build the social trust that disaster responses depend on. The 1868 lesson, institutionalised.</div>
          </div>
          <div className="pd-driver">
            <div className="pd-driver-mark">RESPONSE</div>
            <div className="pd-driver-h">Distributed first-responders</div>
            <div className="pd-driver-p">When earthquakes strike, neighbourhood councils mobilise in hours — without waiting for a centralized bureau to convene.</div>
          </div>
        </div>
      </section>

      {/* Economic protections */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">C</div>
          <div>
            <h2>An economy that <em>buys</em> conservation</h2>
            <p>Ecotourism revenue is tied to keeping the very things tourism comes to see — landscape and cultural vibrancy. The incentive points the right way for once.</p>
          </div>
        </div>

        <div className="su-econ">
          <div className="su-econ-flow">
            <div className="su-econ-step">
              <div className="su-econ-step-num">01</div>
              <div className="su-econ-step-h">Tourism tax</div>
              <div className="su-econ-step-p">Transparently managed, set by participatory budget.</div>
            </div>
            <div className="su-econ-arrow">→</div>
            <div className="su-econ-step">
              <div className="su-econ-step-num">02</div>
              <div className="su-econ-step-h">Restoration fund</div>
              <div className="su-econ-step-p">Funds ecological restoration and public amenities — parks, plazas, transit.</div>
            </div>
            <div className="su-econ-arrow">→</div>
            <div className="su-econ-step">
              <div className="su-econ-step-num">03</div>
              <div className="su-econ-step-h">Curitiba pattern</div>
              <div className="su-econ-step-p">Innovative urban systems mirrored in the model. Public good is the organizing logic.</div>
            </div>
            <div className="su-econ-arrow">→</div>
            <div className="su-econ-step">
              <div className="su-econ-step-num">04</div>
              <div className="su-econ-step-h">Reinforcement loop</div>
              <div className="su-econ-step-p">Better landscape and culture → more visitors → more restoration. The loop tightens, year over year.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Risks and mitigation */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">D</div>
          <div>
            <h2>What could <em>undermine</em> it — and what holds it</h2>
            <p>Sustainability is not self-stable. The city names its failure modes openly. Each comes paired with a working mitigation.</p>
          </div>
        </div>

        <div className="su-risks">
          <div className="su-risk">
            <div className="su-risk-side risk">
              <div className="su-risk-tag">RISK · 01</div>
              <div className="su-risk-h">Tourist overload</div>
              <p>Without strict caps, ecotourism could over-develop the very landscapes it depends on. The petrostate's mistake repeated in a softer key.</p>
            </div>
            <div className="su-risk-side mit">
              <div className="su-risk-tag">MITIGATION</div>
              <div className="su-risk-h">Seasonal quotas</div>
              <p>Visitor caps, staggered by season; restrictions in environmentally sensitive zones (Galápagos, glacier corridor, cloud-forest core). Permits issued by sortition.</p>
            </div>
          </div>
          <div className="su-risk">
            <div className="su-risk-side risk">
              <div className="su-risk-tag">RISK · 02</div>
              <div className="su-risk-h">Climate pressure</div>
              <p>Rising temperatures and glacial melt threaten the water cycle — the diagram above stops working if the glacier disappears.</p>
            </div>
            <div className="su-risk-side mit">
              <div className="su-risk-tag">MITIGATION</div>
              <div className="su-risk-h">Water-conservation systems</div>
              <p>Cisterns and greywater loops integrated into urban design. Models drawn from Copenhagen and Curitiba. Glacier monitoring is a public dashboard, updated daily.</p>
            </div>
          </div>
          <div className="su-risk">
            <div className="su-risk-side risk">
              <div className="su-risk-tag">RISK · 03</div>
              <div className="su-risk-h">Capture by capital</div>
              <p>External investors could acquire cooperatives or trusts and dilute the local-stakeholder rule, eroding decades of redistribution.</p>
            </div>
            <div className="su-risk-side mit">
              <div className="su-risk-tag">MITIGATION</div>
              <div className="su-risk-h">Sovereignty Amendment</div>
              <p>Land trusts cannot be transferred to non-resident entities. The 2078 amendment makes this a constitutional, not a market, question.</p>
            </div>
          </div>
        </div>

        <blockquote className="pd-quote">Sustainability and resilience in Benito are not promises about the future. They are <em>practices</em> visible in the present — in a tax line, in a council seat, in a quota, in a glacier dashboard updated this morning.</blockquote>
      </section>

      <div className="pd-footer">
        <div className="pd-footer-mark">
</div>
        <div className="pd-footer-sub">
</div>
      </div>
    </div>);}

Object.assign(window, { SustainabilityPage });