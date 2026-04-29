// Benito — Physical Design tab. Cable cars, urban grain, ecotourism chain.

const { useState: useSP, useEffect: useEP } = React;

function PhysicalDesign() {
  const [t, setT] = useSP(0);
  useEP(() => {
    let raf,start = performance.now();
    const loop = (now) => {
      setT((now - start) / 18000 % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // cable car routes for the section diagram
  const routes = [
  { name: "Línea Cumbre", from: "Centro Histórico", to: "El Panecillo", a: [120, 380], c: [320, 180], b: [560, 220] },
  { name: "Línea Bosque", from: "Centro Histórico", to: "Cloud Forest", a: [120, 380], c: [340, 460], b: [620, 480] },
  { name: "Línea Volcán", from: "El Panecillo", to: "Cotopaxi Mirador", a: [560, 220], c: [780, 180], b: [980, 240] },
  { name: "Línea Lago", from: "Cloud Forest", to: "Lago Quilotoa", a: [620, 480], c: [840, 480], b: [1020, 440] }];

  const bez = (p, a, c, b) => ({
    x: (1 - p) * (1 - p) * a[0] + 2 * (1 - p) * p * c[0] + p * p * b[0],
    y: (1 - p) * (1 - p) * a[1] + 2 * (1 - p) * p * c[1] + p * p * b[1]
  });

  return (
    <div className="pd-page">
      <div className="pd-hero">
        <div className="pd-kicker">EXHIBIT 05 · DEEP DIVE</div>
        <h1 className="pd-title">A city that <em>steps with the mountain</em></h1>
        <p className="pd-lede">The physical design embraces an <em>irregular, layered grid</em> of streets and passages that mimics organic growth, rejecting unified abstract forms. Housing is uniform — older rock-and-brick units. Public spaces and services cluster in the historic centre, while green spaces — volcanoes, lakes, the Andean Cloud Forest — form an ecotourism chain. Cable cars handle the elevation, with minimal ecological disruption.</p>
      </div>

      {/* Master plate: the city as imagined */}
      <figure className="pd-plate">
        <div className="pd-plate-frame">
          <img src="assets/master-plate.jpg" alt="Master rendering of Benito — annotated transit map, plaza, hillside terraces, material palette, and vernacular dwellings" />
        </div>
        <figcaption className="pd-plate-cap">
          <div className="pd-plate-num">PLATE I</div>
          <div className="pd-plate-t">Benito, an Andean valley city</div>
          <div className="pd-plate-d">Cable lines threading the slopes; the plaza, the colonnade, the cobbled lane; the kit of materials — stone, brick, clay-tile, timber — and the vernacular dwelling that recurs at every scale.</div>
        </figcaption>
      </figure>

      {/* Plate II: the kit of materials */}
      <figure className="pd-plate">
        <div className="pd-plate-frame pd-plate-strip">
          <img src="assets/material-palette.jpeg" alt="Material palette: dressed stone, fieldstone, terracotta tile, clay roof tile, plastered wall, painted lattice, and the doorways, balconies and arched colonnades that recur in every barrio." />
        </div>
        <figcaption className="pd-plate-cap">
          <div className="pd-plate-num">PLATE II</div>
          <div className="pd-plate-t">A kit of materials, repeated</div>
          <div className="pd-plate-d">Seven surfaces and seven details — stone, terracotta, clay tile, lime plaster, timber, painted lattice; arch, stair, doorway, balcony, window, courtyard. The city is built from a finite vocabulary that any mason can read and any neighbour can repair.</div>
        </figcaption>
      </figure>

      <div className="pd-stats">
        <div className="pd-stat"><div className="n">2,850 m</div><div className="l">Elevation, valley floor</div></div>
        <div className="pd-stat"><div className="n">4 lines</div><div className="l">Cable-car network</div></div>
        <div className="pd-stat"><div className="n">Rock + brick</div><div className="l">Uniform housing kit</div></div>
        <div className="pd-stat"><div className="n">Centro</div><div className="l">Where services cluster</div></div>
      </div>

      {/* Three-system genealogy: Inca → Colonial → Benito */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">○</div>
          <div>
            <h2>Why the city looks the way it does</h2>
            <p>Two earlier systems left their mark on this valley. Benito's spatial form is a <em>conscious response</em> to both — an Andean inheritance carried forward, and a colonial inheritance refused.</p>
          </div>
        </div>

        <div className="pd-genealogy">
          <div className="pd-gen-card">
            <div className="pd-gen-num">01</div>
            <div className="pd-gen-kicker">INCA · c.1400</div>
            <div className="pd-gen-h">Built <em>with</em> the mountain</div>
            <svg viewBox="0 0 200 100" className="pd-gen-svg">
              <rect width="200" height="100" fill="oklch(0.20 0.025 150)" />
              <path d="M 0 90 L 40 60 L 80 75 L 120 50 L 160 65 L 200 45 L 200 100 L 0 100 Z" fill="oklch(0.28 0.04 150)" />
              {Array.from({ length: 14 }).map((_, i) => {
                const cx = 15 + i * 13 % 180;
                const cy = 78 - i % 3 * 4 - Math.abs(i * 17 % 80 - 40) / 4;
                return <rect key={i} x={cx} y={cy} width={9} height={6} fill="oklch(0.42 0.06 145)" stroke="oklch(0.55 0.05 145)" strokeWidth="0.3" />;
              })}
            </svg>
            <p>The Incas settled the Andes by following its contours — terracing slopes, stepping houses with the gradient. The land set the rules; the city listened.</p>
          </div>

          <div className="pd-gen-card rejected">
            <div className="pd-gen-num">02</div>
            <div className="pd-gen-kicker">COLONIAL · 1534—</div>
            <div className="pd-gen-h">A grid <em>imposed</em> on the land</div>
            <svg viewBox="0 0 200 100" className="pd-gen-svg">
              <rect width="200" height="100" fill="oklch(0.20 0.02 60)" />
              {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 10 }).map((_, c) =>
              <rect key={`${r}-${c}`} x={c * 20 + 2} y={r * 20 + 2} width={16} height={16}
              fill="oklch(0.30 0.03 60)" stroke="oklch(0.55 0.05 60)" strokeWidth="0.4" />
              ))}
            </svg>
            <p>Spanish colonization, as <em>Anthony King</em> explains, was the importation of an entire system of power, culture, values, and social hierarchy — landing here as a grid that was easier to organize and easier to <em>control</em>.</p>
          </div>

          <div className="pd-gen-card primary">
            <div className="pd-gen-num">03</div>
            <div className="pd-gen-kicker">BENITO · 2100</div>
            <div className="pd-gen-h">A <em>conscious response</em> to both</div>
            <svg viewBox="0 0 200 100" className="pd-gen-svg">
              <rect width="200" height="100" fill="oklch(0.22 0.03 150)" />
              {Array.from({ length: 26 }).map((_, i) => {
                const cx = i * 47 % 190 + 5;
                const cy = i * 31 % 90 + 5;
                const w = 9 + i % 3 * 3;
                const h = 7 + i % 2 * 2;
                const rot = i * 23 % 60 - 30;
                return <rect key={i} x={cx} y={cy} width={w} height={h}
                transform={`rotate(${rot} ${cx + w / 2} ${cy + h / 2})`}
                fill={`oklch(0.36 0.05 ${140 + i % 20})`}
                stroke="oklch(0.55 0.05 145)" strokeWidth="0.3" />;
              })}
              <path d="M 5 55 Q 60 45 100 65 Q 140 80 195 60" stroke="var(--ember)" strokeWidth="0.8" fill="none" opacity="0.7" />
            </svg>
            <p>Irregular, organic, topography-driven. The Andean inheritance carried forward; the colonial grid refused — both at once.</p>
          </div>
        </div>

        <div className="pd-drivers">
          <div className="pd-driver">
            <div className="pd-driver-mark">ENV.</div>
            <div className="pd-driver-h">Ecological limits</div>
            <div className="pd-driver-p">Benito is driven by the need to protect biodiversity and adapt to what the valley can carry.</div>
          </div>
          <div className="pd-driver">
            <div className="pd-driver-mark">SOCIAL</div>
            <div className="pd-driver-h">Inequality, refused</div>
            <div className="pd-driver-p">A response to dissatisfaction with class segregation and fragmented communities under earlier systems.</div>
          </div>
          <div className="pd-driver">
            <div className="pd-driver-mark">POLITICAL</div>
            <div className="pd-driver-h">Egalitarian shift</div>
            <div className="pd-driver-p">A turn toward egalitarian, participatory governance — diffused authority over centralized control.</div>
          </div>
        </div>

        <blockquote className="pd-quote">The early spatial pattern is irregular, organic, and topography-driven, rather than based on a rigid grid. This comes partly from the Andean landscape, but also from a <em>conscious rejection of colonial grid planning</em>, which imposed hierarchy and control.</blockquote>
      </section>

      {/* Cable-car system diagram */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">A</div>
          <div>
            <h2>The cable-car network</h2>
            <p>Four lines stitch the city into the landscape, threading downtown, hillside barrios, and mountain lookouts. The footprint on the ground is almost nothing.</p>
          </div>
        </div>

        <div className="pd-diagram">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet">
            <defs>
              <radialGradient id="pdSky" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="oklch(0.30 0.04 155)" />
                <stop offset="100%" stopColor="oklch(0.18 0.015 150)" />
              </radialGradient>
            </defs>
            <rect width="1200" height="600" fill="url(#pdSky)" />

            {/* mountain silhouettes */}
            <path d="M 0 360 L 180 200 L 280 280 L 380 220 L 520 320 L 660 240 L 820 300 L 980 200 L 1120 280 L 1200 320 L 1200 600 L 0 600 Z"
            fill="oklch(0.22 0.03 150)" />
            <path d="M 0 440 L 160 360 L 320 420 L 480 380 L 640 440 L 820 400 L 1000 460 L 1200 420 L 1200 600 L 0 600 Z"
            fill="oklch(0.26 0.04 150)" opacity="0.85" />

            {/* clouds */}
            {[150, 480, 820].map((cx, i) =>
            <ellipse key={i} cx={cx} cy={180 + i % 2 * 30} rx={70} ry={10} fill="oklch(0.90 0.01 100)" opacity="0.08" />
            )}

            {/* historic centre marker */}
            <g>
              <rect x={75} y={350} width={90} height={60} fill="oklch(0.30 0.025 50)" stroke="oklch(0.55 0.04 50)" strokeWidth="0.6" />
              <line x1={75} y1={365} x2={165} y2={365} stroke="oklch(0.55 0.04 50)" strokeWidth="0.4" />
              <line x1={75} y1={380} x2={165} y2={380} stroke="oklch(0.55 0.04 50)" strokeWidth="0.4" />
              <line x1={75} y1={395} x2={165} y2={395} stroke="oklch(0.55 0.04 50)" strokeWidth="0.4" />
              <line x1={105} y1={350} x2={105} y2={410} stroke="oklch(0.55 0.04 50)" strokeWidth="0.4" />
              <line x1={135} y1={350} x2={135} y2={410} stroke="oklch(0.55 0.04 50)" strokeWidth="0.4" />
              <text x={120} y={428} textAnchor="middle" className="pd-svg-label">CENTRO HISTÓRICO</text>
            </g>

            {/* El Panecillo */}
            <polygon points="510,220 560,160 610,220" fill="oklch(0.32 0.04 50)" stroke="oklch(0.60 0.05 50)" strokeWidth="0.6" />
            <circle cx={560} cy={160} r={5} fill="var(--ember)" />
            <text x={560} y={148} textAnchor="middle" className="pd-svg-label">EL PANECILLO</text>

            {/* Cotopaxi */}
            <polygon points="930,240 980,140 1030,240" fill="oklch(0.30 0.03 50)" stroke="oklch(0.55 0.04 50)" strokeWidth="0.6" />
            <polygon points="965,180 980,140 995,180 990,200 970,200" fill="oklch(0.92 0.01 100)" opacity="0.85" />
            <text x={980} y={258} textAnchor="middle" className="pd-svg-label">COTOPAXI MIRADOR</text>

            {/* Cloud forest */}
            <g>
              <ellipse cx={620} cy={490} rx={80} ry={20} fill="oklch(0.34 0.06 155)" opacity="0.7" />
              <ellipse cx={580} cy={470} rx={50} ry={14} fill="oklch(0.40 0.06 150)" opacity="0.5" />
              <text x={620} y={520} textAnchor="middle" className="pd-svg-label">ANDEAN CLOUD FOREST</text>
            </g>

            {/* Lago Quilotoa */}
            <ellipse cx={1020} cy={440} rx={42} ry={14} fill="oklch(0.42 0.06 220)" opacity="0.7" />
            <text x={1020} y={465} textAnchor="middle" className="pd-svg-label">LAGO QUILOTOA</text>

            {/* Cable lines */}
            {routes.map((r, i) =>
            <g key={i}>
                <path d={`M ${r.a[0]} ${r.a[1]} Q ${r.c[0]} ${r.c[1]} ${r.b[0]} ${r.b[1]}`}
              fill="none" stroke="oklch(0.55 0.03 140)" strokeWidth="0.5" strokeDasharray="3 3" />
                {/* support pylons */}
                {[0.33, 0.66].map((p, j) => {
                const { x, y } = bez(p, r.a, r.c, r.b);
                return <line key={j} x1={x} y1={y} x2={x} y2={y + 14} stroke="oklch(0.55 0.03 140)" strokeWidth="0.6" opacity="0.5" />;
              })}
              </g>
            )}

            {/* Stations */}
            {routes.map((r, i) =>
            <React.Fragment key={`st-${i}`}>
                <circle cx={r.a[0]} cy={r.a[1]} r={4} fill="var(--ember)" stroke="var(--bg)" strokeWidth="1" />
                <circle cx={r.b[0]} cy={r.b[1]} r={4} fill="var(--ember)" stroke="var(--bg)" strokeWidth="1" />
              </React.Fragment>
            )}

            {/* Moving cabins */}
            {routes.map((r, i) => {
              const p = (t + i * 0.25) % 1;
              const { x, y } = bez(p, r.a, r.c, r.b);
              return (
                <g key={`car-${i}`} transform={`translate(${x},${y})`}>
                  <line x1={0} y1={-12} x2={0} y2={-2} stroke="oklch(0.55 0.03 140)" strokeWidth="0.6" />
                  <rect x={-9} y={-2} width={18} height={11} rx={2} fill="var(--ember)" stroke="var(--ink)" strokeWidth="0.6" />
                  <rect x={-6} y={1} width={4} height={4} fill="oklch(0.20 0.02 150)" />
                  <rect x={2} y={1} width={4} height={4} fill="oklch(0.20 0.02 150)" />
                </g>);

            })}
          </svg>
        </div>

        <figure className="pd-ref">
          <div className="pd-ref-frame">
            <img src="assets/transit-network.webp" alt="Reference: proposed multi-modal public transport network for Quito, Ecuador — cable cars, metro, RENFE rail, Lisbon-style trams" />
          </div>
          <figcaption className="pd-ref-cap">
            <span className="pd-ref-tag">FIELD REFERENCE</span>
            <span className="pd-ref-t">Proposed transit network, Quito · cable, rail, metro, tram</span>
            <span className="pd-ref-d">Existing precedent for layering aerial and surface modes onto Andean topography. Benito's four lines are a simplified, ecologically lighter cousin.</span>
          </figcaption>
        </figure>

        <div className="pd-routes">
          {routes.map((r, i) =>
          <div className="pd-route" key={i}>
              <div className="pd-route-dot"></div>
              <div className="pd-route-name">{r.name}</div>
              <div className="pd-route-od">{r.from} <span className="arr">→</span> {r.to}</div>
            </div>
          )}
        </div>
      </section>

      {/* Urban grain */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">B</div>
          <div>
            <h2>The urban grain</h2>
            <p>Streets and passages intersect at varying angles. Housing kit-of-parts: rock-and-brick walls, timber floors, clay-tile roofs. Public space pools at the historic centre.</p>
          </div>
        </div>

        <div className="pd-grain">
          <div className="pd-grain-card">
            <div className="pd-grain-label">REJECTED</div>
            <svg viewBox="0 0 200 140">
              <rect width="200" height="140" fill="oklch(0.20 0.015 60)" />
              {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 10 }).map((_, c) =>
              <rect key={`${r}-${c}`} x={c * 20 + 2} y={r * 20 + 2} width={16} height={16}
              fill="oklch(0.30 0.025 60)" stroke="oklch(0.55 0.04 60)" strokeWidth="0.3" />
              ))}
            </svg>
            <div className="pd-grain-cap">Unified abstract grid</div>
          </div>
          <div className="pd-grain-card primary">
            <div className="pd-grain-label">EMBRACED</div>
            <svg viewBox="0 0 200 140" className="pd-grain-svg">
              <rect width="200" height="140" fill="oklch(0.22 0.025 150)" />
              {Array.from({ length: 38 }).map((_, i) => {
                const cx = i * 47 % 190 + 5;
                const cy = i * 31 % 130 + 5;
                const w = 14 + i % 4 * 4;
                const h = 12 + i % 3 * 3;
                const rot = i * 23 % 60 - 30;
                return <rect key={i} x={cx} y={cy} width={w} height={h}
                transform={`rotate(${rot} ${cx + w / 2} ${cy + h / 2})`}
                fill={`oklch(0.32 0.045 ${140 + i % 20})`}
                stroke="oklch(0.55 0.05 145)" strokeWidth="0.4" />;
              })}
              <path d="M 5 70 Q 60 60 100 80 Q 140 100 195 75" stroke="var(--ember)" strokeWidth="0.8" fill="none" opacity="0.7" />
            </svg>
            <div className="pd-grain-cap">Irregular, layered, organic</div>
          </div>
        </div>

        <figure className="pd-ref pd-ref-aerial">
          <div className="pd-ref-frame">
            <img src="assets/aerial-grain-real.jpeg" alt="Aerial photograph of a contour-following Andean barrio — concentric rings around a central oval, branching alleys, no master axis, blocks knit by curving streets rather than survey lines" />
          </div>
          <figcaption className="pd-ref-cap">
            <span className="pd-ref-tag">AERIAL · BARRIO TYPOLOGY</span>
            <span className="pd-ref-t">What "irregular" actually looks like from above</span>
            <span className="pd-ref-d">Streets curve to follow contour, not survey line. Concentric rings centre on a plaza or playing field; alleys branch and re-knit at angles the surveyor would refuse. Each block is locally legible to its residents and globally illegible to the planner — by design.</span>
          </figcaption>
        </figure>

        <div className="pd-features">
          <div className="pd-feat">
            <div className="pd-feat-mark">01</div>
            <div className="pd-feat-h">Rock-and-brick housing</div>
            <div className="pd-feat-p">Uniform in scale, not in detail. Locally fabricated, demountable, repairable.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">02</div>
            <div className="pd-feat-h">Public space at the centre</div>
            <div className="pd-feat-p">Services, plazas, civic buildings cluster in the historic core — walkable from every barrio.</div>
          </div>
          <div className="pd-feat">
            <div className="pd-feat-mark">03</div>
            <div className="pd-feat-h">Streets that follow contours</div>
            <div className="pd-feat-p">No grand axis. No master vantage point. The form is locally legible, globally illegible.</div>
          </div>
        </div>

        <figure className="pd-plate pd-plate-tight">
          <div className="pd-plate-frame pd-plate-strip">
            <img src="assets/dwellings-iso.jpeg" alt="Three isometric studies of the Benito vernacular dwelling — stone-and-plaster walls, clay-tile roofs, deep eaves, balconies and stair-courtyards stepping with the gradient." />
          </div>
          <figcaption className="pd-plate-cap">
            <div className="pd-plate-num">PLATE III</div>
            <div className="pd-plate-t">The dwelling, three studies</div>
            <div className="pd-plate-d">A single house-type rotated and re-fitted to its lot. Stone and plaster on the lower courses; clay tile above; a stair to a roof terrace; a courtyard at the centre. Uniform in scale, never identical in detail.</div>
          </figcaption>
        </figure>
      </section>

      {/* Ecotourism chain */}
      <section className="pd-section">
        <div className="pd-sec-head">
          <div className="pd-sec-num">C</div>
          <div>
            <h2>The ecotourism chain</h2>
            <p>Volcanoes, lakes, and the Andean Cloud Forest form a continuous green spine — protected, walkable, productive without extraction.</p>
          </div>
        </div>

        <div className="pd-chain">
          {[
          { n: "VOLCANOES", t: "Cotopaxi · Pichincha", d: "Mountain lookouts reached by Línea Volcán; protected by perimeter regulation." },
          { n: "CLOUD FOREST", t: "Andean Cloud Forest", d: "Pollinator and pharmacology corridor. Stewardship contracts replace ownership." },
          { n: "LAKES", t: "Lago Quilotoa", d: "Crater lake terminus; ferry replaced by zero-emission shuttle." },
          { n: "BEACHES", t: "Pacific corridor", d: "Connected by electric rail; visitor caps in sensitive seasons." },
          { n: "GALÁPAGOS", t: "Research station", d: "Resident scientists, rotating residencies, permits issued by sortition." }].
          map((node, i) =>
          <div className="pd-node" key={i}>
              <div className="pd-node-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="pd-node-kicker">{node.n}</div>
              <div className="pd-node-t">{node.t}</div>
              <div className="pd-node-d">{node.d}</div>
            </div>
          )}
        </div>
      </section>

      <div className="pd-footer">
        <div className="pd-footer-mark">
</div>
        <div className="pd-footer-sub">{"\n"}</div>
      </div>
    </div>);
}

Object.assign(window, { PhysicalDesign });