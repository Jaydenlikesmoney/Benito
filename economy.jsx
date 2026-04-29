// Benito — Economy tab. Flow diagram: from assets → revenue → redistribution.

const { useState: useSE, useEffect: useEE } = React;

function EconomyPage() {
  // animate revenue tokens flowing along the redistribution paths
  const [t, setT] = useSE(0);
  useEE(() => {
    let raf,start = performance.now();
    const loop = (now) => {
      setT((now - start) / 5000 % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // citizen vote allocations (a mock distribution to make participatory budgeting tangible)
  const allocations = [
  { label: "Public Education", pct: 26, color: "oklch(0.62 0.10 145)" },
  { label: "Healthcare", pct: 22, color: "oklch(0.65 0.12 165)" },
  { label: "Env. Conservation", pct: 20, color: "oklch(0.55 0.10 200)" },
  { label: "Housing & Transit", pct: 14, color: "oklch(0.62 0.12 90)" },
  { label: "Cultural Heritage", pct: 10, color: "oklch(0.68 0.14 45)" },
  { label: "Community Reserve", pct: 8, color: "oklch(0.55 0.06 145)" }];


  // mock cumulative bar
  let acc = 0;

  return (
    <div className="ec-page">
      <div className="ec-hero">
        <div className="ec-kicker">EXHIBIT 06 · DEEP DIVE</div>
        <h1 className="ec-title">An economy of <em>ecotourism</em>, not extraction</h1>
        <p className="ec-lede">Benito is driven by ecotourism. It relies on natural and cultural assets — landscapes, biodiversity, and historical architecture — rather than extractive industries like oil. Wealth is generated for the <em>collective</em>, not a narrow elite. Tourism revenue is redistributed through public services. Citizens decide where it goes.</p>
      </div>

      {/* Banner: from / to */}
      <div className="ec-shift">
        <div className="ec-shift-side from">
          <div className="ec-shift-tag">FROM</div>
          <div className="ec-shift-h">Extraction</div>
          <ul className="ec-shift-list">
            <li>Oil, mining, raw materials</li>
            <li>Profits to absent investors</li>
            <li>Pollution borne locally</li>
            <li>Boom-and-bust volatility</li>
          </ul>
        </div>
        <div className="ec-shift-arrow">
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r="36" fill="none" stroke="var(--ember)" strokeWidth="1" opacity="0.5" />
            <path d="M 18 40 L 62 40 M 50 28 L 62 40 L 50 52" stroke="var(--ember)" strokeWidth="1.6" fill="none" />
          </svg>
          <div className="ec-shift-arrow-lbl">A SHIFT</div>
        </div>
        <div className="ec-shift-side to">
          <div className="ec-shift-tag">TO</div>
          <div className="ec-shift-h">Sustainability</div>
          <ul className="ec-shift-list">
            <li>Ecotourism, cultural heritage</li>
            <li>Profits stay local & collective</li>
            <li>Conservation as infrastructure</li>
            <li>Diversified, resilient income</li>
          </ul>
        </div>
      </div>

      {/* The flow diagram */}
      <section className="ec-section">
        <div className="ec-sec-head">
          <div className="ec-sec-num">A</div>
          <div>
            <h2>The economic flow</h2>
            <p>Assets generate revenue. Revenue is taxed and pooled. Citizens allocate the pool through participatory budgeting. Services return to every barrio.</p>
          </div>
        </div>

        <div className="ec-flow">
          <svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="ecBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.20 0.02 155)" />
                <stop offset="100%" stopColor="oklch(0.16 0.015 155)" />
              </linearGradient>
            </defs>
            <rect width="1200" height="460" fill="url(#ecBg)" />

            {/* COLUMN 1 — ASSETS */}
            <text x="120" y="40" textAnchor="middle" className="ec-svg-col">ASSETS</text>
            {[
            { y: 90, t: "Andean landscapes" },
            { y: 150, t: "Biodiversity" },
            { y: 210, t: "Galápagos corridor" },
            { y: 270, t: "Colonial architecture" },
            { y: 330, t: "Indigenous heritage" },
            { y: 390, t: "Cloud forest & lakes" }].
            map((a, i) =>
            <g key={i}>
                <rect x="30" y={a.y - 18} width="180" height="34" rx="2"
              fill="oklch(0.22 0.03 155)" stroke="oklch(0.50 0.05 145)" strokeWidth="0.6" />
                <circle cx="50" cy={a.y - 1} r="4" fill="oklch(0.55 0.10 145)" />
                <text x="64" y={a.y + 4} className="ec-svg-node">{a.t}</text>
              </g>
            )}

            {/* COLUMN 2 — REVENUE POOL */}
            <text x="500" y="40" textAnchor="middle" className="ec-svg-col">REVENUE POOL</text>
            <g>
              <rect x="380" y="160" width="240" height="160" rx="2"
              fill="oklch(0.24 0.05 145)" stroke="var(--ember)" strokeWidth="1.2" />
              <text x="500" y="200" textAnchor="middle" className="ec-svg-pool">Tourism</text>
              <text x="500" y="232" textAnchor="middle" className="ec-svg-pool">Tax</text>
              <text x="500" y="264" textAnchor="middle" className="ec-svg-pool ember">Pooled</text>
              <text x="500" y="294" textAnchor="middle" className="ec-svg-pool-sub">collective fund</text>
            </g>
            {/* paths from assets to pool */}
            {[90, 150, 210, 270, 330, 390].map((y, i) =>
            <path key={i} d={`M 210 ${y} Q 300 ${y} 300 240 Q 300 240 380 240`}
            stroke="oklch(0.50 0.05 145)" strokeWidth="0.6" fill="none" opacity="0.6" />
            )}

            {/* COLUMN 3 — CITIZEN ASSEMBLY (participatory budgeting) */}
            <text x="800" y="40" textAnchor="middle" className="ec-svg-col">CITIZEN ASSEMBLY</text>
            <g>
              <rect x="720" y="160" width="160" height="160" rx="2"
              fill="oklch(0.22 0.04 145)" stroke="var(--ember)" strokeWidth="0.8" strokeDasharray="3 3" />
              {/* dots = voters */}
              {Array.from({ length: 64 }).map((_, i) => {
                const cx = 730 + i % 8 * 18;
                const cy = 178 + Math.floor(i / 8) * 18;
                return <circle key={i} cx={cx} cy={cy} r="3" fill="oklch(0.65 0.10 145)" opacity={0.5 + i * 7 % 10 / 15} />;
              })}
              <text x="800" y="345" textAnchor="middle" className="ec-svg-pool-sub">participatory budgeting</text>
            </g>
            <path d="M 620 240 L 720 240" stroke="var(--ember)" strokeWidth="1.4" fill="none" />

            {/* moving tokens (revenue → assembly) */}
            {[0, 0.33, 0.66].map((off, i) => {
              const p = (t + off) % 1;
              const x = 620 + (720 - 620) * p;
              return <circle key={i} cx={x} cy="240" r="4" fill="var(--ember)" />;
            })}

            {/* COLUMN 4 — SERVICES */}
            <text x="1080" y="40" textAnchor="middle" className="ec-svg-col">SERVICES</text>
            {[
            { y: 110, t: "Education" },
            { y: 170, t: "Healthcare" },
            { y: 230, t: "Conservation" },
            { y: 290, t: "Housing & Transit" },
            { y: 350, t: "Cultural Heritage" }].
            map((s, i) =>
            <g key={i}>
                <rect x="980" y={s.y - 16} width="200" height="30" rx="2"
              fill="oklch(0.22 0.03 50)" stroke="oklch(0.55 0.07 50)" strokeWidth="0.6" />
                <circle cx="998" cy={s.y - 1} r="3.5" fill="var(--ember)" />
                <text x="1010" y={s.y + 4} className="ec-svg-node">{s.t}</text>
              </g>
            )}
            {/* assembly → services */}
            {[110, 170, 230, 290, 350].map((y, i) =>
            <path key={i} d={`M 880 240 Q 940 240 940 ${y} Q 940 ${y} 980 ${y}`}
            stroke="oklch(0.55 0.07 50)" strokeWidth="0.6" fill="none" opacity="0.65" />
            )}

            {/* moving tokens (assembly → services), one per service line */}
            {[110, 170, 230, 290, 350].map((y, i) => {
              const p = (t + i * 0.18) % 1;
              const x = 880 + (980 - 880) * p;
              const cy = 240 + (y - 240) * Math.min(1, Math.max(0, (p - 0.4) / 0.6));
              return <circle key={`s${i}`} cx={x} cy={cy} r="3" fill="var(--ember-2)" opacity={p < 0.1 ? 0 : 0.9} />;
            })}

            {/* labels */}
            <text x="600" y="445" textAnchor="middle" className="ec-svg-flow-lbl">Tourism revenue → Tax → Citizen vote → Public services</text>
          </svg>
        </div>
      </section>

      {/* Participatory budgeting */}
      <section className="ec-section">
        <div className="ec-sec-head">
          <div className="ec-sec-num">B</div>
          <div>
            <h2>The citizen ledger</h2>
            <p>Every quarter, residents vote on how the pool is allocated across services. The ledger is public; every line item has a face attached. Below: a representative quarter.</p>
          </div>
        </div>

        <div className="ec-budget">
          <div className="ec-budget-bar">
            {allocations.map((a, i) => {
              const left = acc;
              acc += a.pct;
              return (
                <div key={i} className="ec-budget-seg" style={{ width: `${a.pct}%`, background: a.color }}>
                  <span className="ec-budget-pct">{a.pct}%</span>
                </div>);

            })}
          </div>
          <div className="ec-budget-legend">
            {allocations.map((a, i) =>
            <div key={i} className="ec-budget-row">
                <span className="ec-budget-chip" style={{ background: a.color }}></span>
                <span className="ec-budget-label">{a.label}</span>
                <span className="ec-budget-num">{a.pct}%</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="ec-section">
        <div className="ec-sec-head">
          <div className="ec-sec-num">C</div>
          <div>
            <h2>Why this works, philosophically</h2>
            <p>Two lineages converge: the egalitarian principle (equal worth, equal benefit) and the Andean principle of <em>Ayni</em> (reciprocity, mutual obligation). Together they produce a policy floor that capitalism alone cannot supply.</p>
          </div>
        </div>

        <div className="ec-pillars">
          <div className="ec-pillar">
            <div className="ec-pillar-mark">EGALITARIAN</div>
            <div className="ec-pillar-h">Equal access, by design</div>
            <p>Public services are free at point of use. Cooperative ownership is the default for businesses above a threshold. Wealth concentration is treated as a leak in the system, not a sign of merit.</p>
          </div>
          <div className="ec-pillar primary">
            <div className="ec-pillar-mark">AYNI</div>
            <div className="ec-pillar-h">Reciprocity as economy</div>
            <p>The Andean principle of mutual obligation means wealth that flows <em>through</em> a community continues to exist; wealth extracted <em>from</em> a community disappears. The accounting follows the ethic.</p>
          </div>
          <div className="ec-pillar">
            <div className="ec-pillar-mark">PARTICIPATION</div>
            <div className="ec-pillar-h">Voted, every quarter</div>
            <p>Allocation is not delegated to professionals or technocrats. The budget is a civic ritual, not a spreadsheet — borrowed from Curitiba, adapted to the ayllu.</p>
          </div>
        </div>
      </section>

      {/* Stat row */}
      <div className="ec-finale">
        <div className="ec-finale-line"></div>
        <div className="ec-finale-row">
          <div className="ec-finale-stat"><div className="n">0</div><div className="l">Barrels of oil extracted</div></div>
          <div className="ec-finale-stat"><div className="n">100%</div><div className="l">Local-stakeholder ownership above threshold</div></div>
          <div className="ec-finale-stat"><div className="n">Ayni</div><div className="l">The principle, in one word</div></div>
          <div className="ec-finale-stat"><div className="n">Quarterly</div><div className="l">Citizen vote on revenue</div></div>
        </div>
      </div>

      <div className="ec-footer">
        <div className="ec-footer-mark">
</div>
        <div className="ec-footer-sub">
</div>
      </div>
    </div>);}

Object.assign(window, { EconomyPage });