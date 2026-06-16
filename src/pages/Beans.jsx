import { useState } from "react";
import { beans, origins, roasts, flavors } from "../data/beans";
import BeanModal from "../components/BeanModal";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

export default function Beans() {
  const [search, setSearch] = useState("");
  const [origin, setOrigin] = useState("All");
  const [roast, setRoast] = useState("All");
  const [flavor, setFlavor] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = beans.filter((b) =>
    (origin === "All" || b.origin === origin) &&
    (roast === "All" || b.roast === roast) &&
    (flavor === "All" || b.flavor === flavor) &&
    (search === "" || b.name.toLowerCase().includes(search.toLowerCase()) || b.origin.toLowerCase().includes(search.toLowerCase()) || b.notes.join(" ").toLowerCase().includes(search.toLowerCase()))
  );

  const clearAll = () => { setSearch(""); setOrigin("All"); setRoast("All"); setFlavor("All"); };

  return (
    <div className="page-wrapper">
      <div className="beans-page">
        <ScrollReveal>
          <div className="beans-toolbar">
            <div className="beans-toolbar-left">
              <h1>Our beans.</h1>
              <p>{filtered.length} of {beans.length} varieties</p>
            </div>
            <div className="filters">
              <div className="filter-row">
                <div className="search-wrap">
                  <span className="search-icon">⌕</span>
                  <input
                    className="search-input"
                    placeholder="Search by name, origin, or flavor..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  {search && <button className="search-clear" onClick={() => setSearch("")}>✕</button>}
                </div>
              </div>
              <div className="filter-row">
                <span className="filter-label">Origin</span>
                <div className="filter-pills">
                  {origins.map((o) => (
                    <button key={o} className={`pill ${origin === o ? "active" : ""}`} onClick={() => setOrigin(o)}>{o}</button>
                  ))}
                </div>
              </div>
              <div className="filter-row">
                <span className="filter-label">Roast</span>
                <div className="filter-pills">
                  {roasts.map((r) => (
                    <button key={r} className={`pill ${roast === r ? "active" : ""}`} onClick={() => setRoast(r)}>{r}</button>
                  ))}
                </div>
              </div>
              <div className="filter-row">
                <span className="filter-label">Flavor</span>
                <div className="filter-pills">
                  {flavors.map((f) => (
                    <button key={f} className={`pill ${flavor === f ? "active" : ""}`} onClick={() => setFlavor(f)}>{f}</button>
                  ))}
                </div>
              </div>
              {(search || origin !== "All" || roast !== "All" || flavor !== "All") && (
                <button className="clear-filters" onClick={clearAll}>Clear all filters ✕</button>
              )}
            </div>
          </div>
        </ScrollReveal>

        <div className="beans-grid">
          {filtered.length > 0 ? filtered.map((bean, i) => (
            <ScrollReveal key={bean.id} delay={i * 40}>
              <div className="bean-card" onClick={() => setSelected(bean)}>
                <span className="bean-card-arrow">↗</span>
                <div className="bean-card-img">
                  <img src={bean.img} alt={bean.name} />
                </div>
                <p className="bean-origin-tag">{bean.origin}</p>
                <h3 className="bean-name">{bean.name}</h3>
                <span className="bean-roast-tag">{bean.roast} roast</span>
                <p className="bean-notes">{bean.notes.join(" · ")}</p>
                <p className="bean-price">{bean.price} <span>/ {bean.weight}</span></p>
              </div>
            </ScrollReveal>
          )) : (
            <div className="no-results">
              <p>No beans match "{search || "your filters"}".</p>
              <button className="btn-primary" style={{marginTop:"16px",fontSize:"11px",letterSpacing:"2px"}} onClick={clearAll}>Clear filters</button>
            </div>
          )}
        </div>
      </div>

      <Footer />
      {selected && <BeanModal bean={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
