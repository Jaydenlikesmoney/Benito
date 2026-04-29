// Benito — top-level app: shell, header, map, timeline, drawers

const { useState: useS, useEffect: useE, useRef: useR } = React;

function App() {
  const [activeId, setActive] = useS(null);
  const [creditsOpen, setCreditsOpen] = useS(false);
  const [eraId, setEraId] = useS("present");
  const [mode, setMode] = useS("utopian");
  const [hover, setHover] = useS(null);
  const [introGone, setIntroGone] = useS(false);
  const [tab, setTab] = useS("atlas"); // atlas | physical | economy

  const district = activeId ? DISTRICTS.find(d => d.id === activeId) : null;
  const eraObj = ERAS.find(e => e.id === eraId) || ERAS[ERAS.length - 1];

  useE(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { setActive(null); setCreditsOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <React.Fragment>
      {/* Intro splash */}
      <div className={`intro ${introGone ? "gone" : ""}`}>
        <div className="inner">
          <div className="mark-sm">Future Urban History · Class of 2026</div>
          <h1><em>Benito</em></h1>
          <div className="sub">A speculative atlas, 2100</div>
          <p>An imagined Andean city, re-founded in 2042 after the collapse of the petrostate. Illegible on purpose. Prosperous by design. Governed by neighbors.</p>
          <button className="enter" onClick={() => setIntroGone(true)}>Enter the atlas &nbsp;→</button>
        </div>
      </div>

      <div className="shell">
        {/* Header */}
        <header className="masthead">
          <div className="brand">
            <div className="mark"><em>Benito</em></div>
            <div className="tag">A Speculative Atlas · 2100</div>
          </div>
          <div className="meta">
            <div className="tabs">
              <button className={`tab-btn ${tab==="atlas"?"active":""}`} onClick={()=>setTab("atlas")}>Atlas</button>
              <button className={`tab-btn ${tab==="physical"?"active":""}`} onClick={()=>setTab("physical")}>Physical Design</button>
              <button className={`tab-btn ${tab==="governance"?"active":""}`} onClick={()=>setTab("governance")}>Governance</button>
              <button className={`tab-btn ${tab==="crisis"?"active":""}`} onClick={()=>setTab("crisis")}>Crisis</button>
              <button className={`tab-btn ${tab==="economy"?"active":""}`} onClick={()=>setTab("economy")}>Economy</button>
              <button className={`tab-btn ${tab==="resilience"?"active":""}`} onClick={()=>setTab("resilience")}>Resilience</button>
            </div>
            <span><span className="dot"></span>{eraObj.era.toUpperCase()} · {eraObj.year}</span>
            <CreditsButton onOpen={() => setCreditsOpen(true)} />
          </div>
        </header>

        {/* Canvas */}
        <main className="canvas" style={{display: tab==="atlas" ? "block" : "none"}}>
          <div className="map-wrap">
            <BenitoMap
              activeId={activeId}
              onPick={(id) => setActive(id)}
              mode={mode}
              era={eraId}
              setHover={setHover}
            />
          </div>

          {/* Legend */}
          <div className="legend">
            <h3>Legend</h3>
            <div className="swatches">
              <div className="sw"><span className="chip" style={{background:"oklch(0.36 0.06 145)"}}></span>District (clickable)</div>
              <div className="sw"><span className="chip" style={{background:"oklch(0.32 0.055 155)"}}></span>Rainforest edge</div>
              <div className="sw"><span className="chip" style={{background:"oklch(0.42 0.06 220)"}}></span>Lake · River</div>
              <div className="sw"><span className="chip" style={{background:"oklch(0.26 0.025 40)"}}></span>Volcano</div>
              <div className="sw"><span className="chip" style={{background:"var(--ember)",width:"14px",height:"2px"}}></span>Cable car line</div>
              <div className="sw"><span className="chip" style={{background:"repeating-linear-gradient(90deg, oklch(0.55 0.03 50) 0 3px, transparent 3px 6px)"}}></span>Colonial traza</div>
            </div>
          </div>

          {/* Hint */}
          {!activeId && introGone && (
            <div className="hint">
              <span>Click any district</span>
              <span className="arrow"></span>
            </div>
          )}

          {/* Tooltip */}
          {hover && (() => {
            const d = DISTRICTS.find(x => x.id === hover.id);
            if (!d) return null;
            return (
              <div className="hover-card" style={{ left: hover.x, top: hover.y }}>
                {d.kicker}
                <span className="sub">Exhibit {d.n}</span>
              </div>
            );
          })()}
        </main>

        {/* Physical Design tab */}
        {tab === "physical" && (
          <main className="canvas" style={{position:"relative"}}>
            <PhysicalDesign />
          </main>
        )}

        {/* Governance tab */}
        {tab === "governance" && (
          <main className="canvas" style={{position:"relative"}}>
            <GovernancePage />
          </main>
        )}

        {/* Crisis tab */}
        {tab === "crisis" && (
          <main className="canvas" style={{position:"relative"}}>
            <CrisisPage />
          </main>
        )}

        {/* Economy tab */}
        {tab === "economy" && (
          <main className="canvas" style={{position:"relative"}}>
            <EconomyPage />
          </main>
        )}

        {/* Resilience tab */}
        {tab === "resilience" && (
          <main className="canvas" style={{position:"relative"}}>
            <SustainabilityPage />
          </main>
        )}

        {/* Timeline + view toggle */}
        <footer className="timeline" style={{display: tab==="atlas" ? "grid" : "none"}}>
          <div className="era">
            {eraObj.label}
            <span className="year">{eraObj.year}</span>
          </div>
          <div className="track">
            <div className="rail"></div>
            <div className="fill" style={{
              width: `${(ERAS.findIndex(e=>e.id===eraId)/(ERAS.length-1))*100}%`
            }}></div>
            <div className="ticks">
              {ERAS.map((e, i) => {
                const left = (i / (ERAS.length - 1)) * 100;
                return (
                  <div
                    key={e.id}
                    className={`tick ${eraId === e.id ? "active" : ""}`}
                    style={{ left: `${left}%` }}
                    onClick={() => setEraId(e.id)}
                    title={e.note}
                  >
                    <div className="node"></div>
                    <div className="lbl">{e.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="view-toggle">
            {VIEWS.map(v => (
              <button
                key={v.id}
                className={mode === v.id ? "active" : ""}
                onClick={() => setMode(v.id)}
              >{v.label}</button>
            ))}
          </div>
        </footer>
      </div>

      {/* Drawers */}
      <ExhibitDrawer district={district} onClose={() => setActive(null)} />
      <CreditsDrawer open={creditsOpen} onClose={() => setCreditsOpen(false)} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
