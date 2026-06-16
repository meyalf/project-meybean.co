const steps = [
  {
    num: "01",
    title: "Source",
    desc: "We partner directly with farmers at altitude, paying above fair-trade rates for exceptional green beans.",
  },
  {
    num: "02",
    title: "Roast",
    desc: "Each origin is profiled individually. We roast in small batches to preserve the terroir of each bean.",
  },
  {
    num: "03",
    title: "Deliver",
    desc: "Shipped within 48 hours of roasting in nitrogen-flushed bags. Peak flavour, guaranteed.",
  },
];

export default function Process() {
  return (
    <section className="section" id="process">
      <p className="section-eyebrow">How we work</p>
      <h2 className="section-title">The process</h2>
      <div className="process-grid">
        {steps.map((step) => (
          <div key={step.num} className="process-step">
            <div className="process-num">{step.num}</div>
            <h3 className="process-step-title">{step.title}</h3>
            <p className="process-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
