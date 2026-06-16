import { useState } from "react";
import { beans, origins, roasts, flavors } from "../data/beans";
import BeanCard from "./BeanCard";

function FilterGroup({ label, options, active, onChange }) {
  return (
    <div className="filter-group">
      <span className="filter-label">{label}</span>
      <div className="filter-pills">
        {options.map((opt) => (
          <button
            key={opt}
            className={`pill ${active === opt ? "pill-active" : ""}`}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function BeansSection() {
  const [origin, setOrigin] = useState("All");
  const [roast, setRoast] = useState("All");
  const [flavor, setFlavor] = useState("All");

  const filtered = beans.filter((b) => {
    return (
      (origin === "All" || b.origin === origin) &&
      (roast === "All" || b.roast === roast) &&
      (flavor === "All" || b.flavor === flavor)
    );
  });

  return (
    <section className="section" id="beans">
      <p className="section-eyebrow">Our collection</p>
      <h2 className="section-title">The beans</h2>

      <div className="filters">
        <FilterGroup label="Origin" options={origins} active={origin} onChange={setOrigin} />
        <FilterGroup label="Roast" options={roasts} active={roast} onChange={setRoast} />
        <FilterGroup label="Flavor" options={flavors} active={flavor} onChange={setFlavor} />
      </div>

      <p className="bean-count">
        Showing {filtered.length} of {beans.length} beans
      </p>

      <div className="beans-grid">
        {filtered.length > 0 ? (
          filtered.map((bean) => <BeanCard key={bean.id} bean={bean} />)
        ) : (
          <p className="no-results">No beans match your filters. Try a different combination.</p>
        )}
      </div>
    </section>
  );
}
