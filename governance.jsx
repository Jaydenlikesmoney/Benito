// Benito — Governance & Power tab. Extracted from script + source data.

const { useState: useSG, useEffect: useEG } = React;

function GovernancePage() {
  // Animated diffusion: tokens flow outward from a center node to many local nodes
  const [t, setT] = useSG(0);
  useEG(() => {
    let raf,start = performance.now();
    const loop = (now) => {
      setT((now - start) / 6000 % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Diffusion diagram nodes (citizen assemblies in a ring around coordination + advisory)
  const ringNodes = Array.from({ length: 12 }).map((_, i) => {
    const a = i / 12 * Math.PI * 2 - Math.PI / 2;
    return { x: 600 + Math.cos(a) * 230, y: 300 + Math.sin(a) * 180, label: `Asamblea ${String(i + 1).padStart(2, "0")}` };
  });

  return (
    <div className="pd-page">
      {/* Hero */}
      <div className="pd-hero">
        <div className="pd-kicker">EXHIBIT 04 · DEEP DIVE</div>
        <h1 className="pd-title">Power that is <em>diffused on purpose</em></h1>
        <p className="pd-lede">Benito is built on an <em>egalitarian philosophy</em> — all individuals equal in fundamental worth and in the benefits they derive from society. Power is diffused rather than centralized, allowing citizens to participate widely in decision-making. Governance is a coordination problem, not an extraction problem.</p>
      </div>

      {/* Stats */}
      <div className="pd-stats">
        <div className="pd-stat"><div className="n">Sortition</div><div className="l">Selection method</div></div>
        <div className="pd-stat"><div className="n">3 tiers</div><div className="l">Local · Municipal · Advisory</div></div>
        <div className="pd-stat"><div className="n">Quarterly</div><div className="l">Participatory budgeting cycle</div></div>
        <div className="pd-stat"><div className="n">Ayni</div><div className="l">Reciprocity as civic duty</div></div>
      </div>

      {/* The diffusion diagram */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">○</div>
          <div>
            <h2>How power is arranged</h2>
            <p>There is no mayor and no central planner. Decisions begin in <em>local citizen assemblies</em>, are coordinated by municipal bodies, and are informed — not directed — by technical experts. Authority exists to coordinate tasks and provide public benefits, not to extract resources.</p>
          </div>
        </div>

        <div className="pd-diagram" style={{ aspectRatio: "2 / 1" }}>
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet">
            <defs>
              <radialGradient id="govSky" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="oklch(0.24 0.035 155)" />
                <stop offset="100%" stopColor="oklch(0.16 0.012 155)" />
              </radialGradient>
            </defs>
            <rect width="1200" height="600" fill="url(#govSky)" />

            {/* Concentric reference rings */}
            {[80, 160, 240].map((r, i) =>
            <circle key={i} cx={600} cy={300} r={r}
            fill="none" stroke="oklch(0.32 0.02 150)" strokeWidth="0.5"
            strokeDasharray="2 4" opacity={0.55} />
            )}

            {/* Ring nodes (citizen assemblies) */}
            {ringNodes.map((n, i) =>
            <g key={i}>
                <line x1={600} y1={300} x2={n.x} y2={n.y}
              stroke="oklch(0.40 0.03 145)" strokeWidth="0.5" opacity="0.35" />
                <circle cx={n.x} cy={n.y} r={9}
              fill="oklch(0.32 0.06 145)" stroke="oklch(0.55 0.06 145)" strokeWidth="0.8" />
                <text x={n.x} y={n.y + 24} textAnchor="middle"
              className="pd-svg-label" style={{ fill: "var(--ink-dim)" }}>{n.label}</text>
              </g>
            )}

            {/* Animated tokens flowing outward (diffusion) */}
            {ringNodes.map((n, i) => {
              const p = (t + i * 0.083) % 1;
              const x = 600 + (n.x - 600) * p;
              const y = 300 + (n.y - 300) * p;
              return (
                <circle key={`tok-${i}`} cx={x} cy={y} r={2.5}
                fill="var(--ember)" opacity={1 - p} />);

            })}

            {/* Center: municipal coordination ring */}
            <circle cx={600} cy={300} r={50} fill="oklch(0.18 0.02 155)" stroke="var(--ember)" strokeWidth="1.2" />
            <text x={600} y={296} textAnchor="middle" className="pd-svg-label" style={{ fill: "var(--ember-2)", fontSize: "10px" }}>MUNICIPAL</text>
            <text x={600} y={310} textAnchor="middle" className="pd-svg-label" style={{ fill: "var(--ember-2)", fontSize: "10px" }}>COORDINATION</text>

            {/* Advisory satellites (technical experts — not directing) */}
            {[[200, 120], [1000, 130], [200, 480], [1000, 480]].map(([x, y], i) =>
            <g key={`adv-${i}`}>
                <line x1={600} y1={300} x2={x} y2={y}
              stroke="oklch(0.42 0.02 60)" strokeWidth="0.5" opacity="0.4" strokeDasharray="3 4" />
                <rect x={x - 26} y={y - 12} width={52} height={24}
              fill="oklch(0.20 0.018 60)" stroke="oklch(0.55 0.04 60)" strokeWidth="0.6" />
                <text x={x} y={y + 4} textAnchor="middle" className="pd-svg-label" style={{ fill: "oklch(0.78 0.04 60)" }}>ADVISORY</text>
              </g>
            )}

            {/* Caption corner */}
            <text x={60} y={50} className="pd-svg-label" style={{ fill: "var(--ember-2)" }}>POWER FLOWS OUTWARD, NEVER UPWARD</text>
            <text x={60} y={68} className="pd-svg-label">Local assemblies decide · municipality coordinates · experts advise</text>
          </svg>
        </div>

        {/* Three-tier breakdown */}
        <div className="pd-genealogy">
          <div className="pd-gen-card primary">
            <div className="pd-gen-num">01</div>
            <div className="pd-gen-kicker">LOCAL · BARRIO</div>
            <div className="pd-gen-h"><em>Citizen assemblies</em></div>
            <p>Where decisions actually originate. Composition rotates by sortition; participation is open to all residents. Quarterly budget allocations and zoning calls happen here first.</p>
          </div>
          <div className="pd-gen-card">
            <div className="pd-gen-num">02</div>
            <div className="pd-gen-kicker">MUNICIPAL · CITY</div>
            <div className="pd-gen-h"><em>Coordination bodies</em></div>
            <p>Stitch the assemblies together. Cannot override local decisions. Manage cross-barrio infrastructure — cable cars, water, the ecotourism chain — under the assemblies' mandate.</p>
          </div>
          <div className="pd-gen-card">
            <div className="pd-gen-num">03</div>
            <div className="pd-gen-kicker">TECHNICAL</div>
            <div className="pd-gen-h">Experts <em>advise, never direct</em></div>
            <p>Engineers, ecologists, archivists provide analysis on request. They have voice but no vote. The cooperative theory of government insists on this distinction.</p>
          </div>
        </div>
      </section>

      {/* Egalitarian philosophy */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">A</div>
          <div>
            <h2>The egalitarian floor</h2>
            <p>Equal worth, equal share. The political form is a corollary of the moral claim, not a competitor to it.</p>
          </div>
        </div>

        <div className="pd-drivers">
          <div className="pd-driver">
            <div className="pd-driver-mark">EQUAL WORTH</div>
            <div className="pd-driver-h">Foundational claim</div>
            <div className="pd-driver-p">All individuals are equal in fundamental worth. The constitution does not rank citizens by wealth, lineage, profession, or geography.</div>
          </div>
          <div className="pd-driver">
            <div className="pd-driver-mark">EQUAL BENEFIT</div>
            <div className="pd-driver-h">Material corollary</div>
            <div className="pd-driver-p">Equal in the benefits they derive from society. Healthcare, education, transit, and housing assistance are public, not contingent on income.</div>
          </div>
          <div className="pd-driver">
            <div className="pd-driver-mark">PARTICIPATION</div>
            <div className="pd-driver-h">Procedural corollary</div>
            <div className="pd-driver-p">Power is diffused rather than centralized, so that participation in decision-making is broad and ongoing, not periodic.</div>
          </div>
        </div>

        <blockquote className="pd-quote">Authority exists to <em>coordinate tasks</em> and <em>provide public benefits</em>, rather than to extract resources from the governed.</blockquote>
      </section>

      {/* Mechanisms */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">B</div>
          <div>
            <h2>The mechanisms of coordination</h2>
            <p>Three working tools keep the diffused arrangement honest: <em>sortition</em>, <em>participatory budgeting</em>, and the principle of <em>Ayni</em>.</p>
          </div>
        </div>

        <div className="pd-features">
          <div className="pd-feat">
            <div className="pd-feat-mark">01</div>
            <div className="pd-feat-h">Sortition</div>
            <div className="pd-feat-p">Assemblies are filled by lot, not election. This blocks the capture of decision-making by long-serving professionals and keeps the body literate in its own city.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">02</div>
            <div className="pd-feat-h">Participatory budgeting</div>
            <div className="pd-feat-p">Every resident has a civic budget. Allocations are made quarterly through a public ledger. Every line item has a face attached to it.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">03</div>
            <div className="pd-feat-h">Ayni</div>
            <div className="pd-feat-p">The Andean principle of mutual obligation and reciprocity. Civic participation is not a chore — it is debt repaid to the people who governed before you.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">04</div>
            <div className="pd-feat-h">Public ledger</div>
            <div className="pd-feat-p">All revenue and expenditure are visible to any citizen. The city's algorithms are auditable; surveillance is inverted — officials are watched, residents are not.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">05</div>
            <div className="pd-feat-h">Civic auditor</div>
            <div className="pd-feat-p">A permanent role, elected by sortition, with unrestricted access to municipal records. The 2042 Indigenous Unrest produced this position; it has not been quiet since.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">06</div>
            <div className="pd-feat-h">Land trusts</div>
            <div className="pd-feat-p">Resources are stewarded, not owned. Nothing held in a trust may be transferred to a non-resident entity — the Sovereignty Amendment, won at cost.</div>
          </div>
        </div>
      </section>

      {/* Haussmann comparison */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">C</div>
          <div>
            <h2>What Benito is <em>not</em></h2>
            <p>The clearest way to see the political shape of Benito is to set it against Haussmann's Paris — the canonical 19th-century case of legibility imposed in service of central authority.</p>
          </div>
        </div>

        <div className="gov-compare">
          <div className="gov-compare-card rejected">
            <div className="gov-compare-kicker">HAUSSMANN'S PARIS · 1853—1870</div>
            <div className="gov-compare-h">Wide, legible streets</div>
            <ul className="gov-compare-list">
              <li><strong>Purpose</strong>Allow authorities to move quickly and suppress revolts</li>
              <li><strong>Effect</strong>Class segregation; displacement of poorer populations to the periphery</li>
              <li><strong>Logic</strong>The state imposes a single visual order on the city</li>
              <li><strong>Scott's reading</strong>Highly legible cities are easier for centralized power to control</li>
            </ul>
          </div>
          <div className="gov-compare-card primary">
            <div className="gov-compare-kicker">BENITO · 2100</div>
            <div className="gov-compare-h">Irregular, locally legible</div>
            <ul className="gov-compare-list">
              <li><strong>Purpose</strong>Resist external control; diffuse authority for broad participation</li>
              <li><strong>Effect</strong>Equal distribution of resources; conditions for unrest reduced at the source</li>
              <li><strong>Logic</strong>Communities know their own streets; outsiders need a guide</li>
              <li><strong>Scott's reading</strong>Illegibility is political safety — autonomy by design</li>
            </ul>
          </div>
        </div>
      </section>

      {/* The hard part */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">D</div>
          <div>
            <h2>What this form costs</h2>
            <p>Diffused power is slower than centralized power. The founders said this was the point.</p>
          </div>
        </div>
        <p className="gov-prose">Assembly sessions are long. Decisions get re-litigated. Coordination across barrios is harder than a mayor's signature. The compromise — limited structured elements such as plazas, transit corridors, and shared infrastructure — keeps the city <em>functional</em> without making it <em>controllable from above</em>. Coordination, not control. Reciprocity, not extraction. Conflict, in public, instead of harmony in private.</p>
      </section>

      <div className="pd-footer">
        <div className="pd-footer-mark">
</div>
        <div className="pd-footer-sub">
</div>
      </div>
    </div>);}

Object.assign(window, { GovernancePage });