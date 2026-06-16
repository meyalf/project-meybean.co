import Footer from "../components/Footer";

const steps = [
  { num: "01", title: "We source.", desc: "Every bean in our collection comes from a farm we've visited or a partner we trust. We pay above fair-trade rates because great coffee is worth it.", detail: "\"The best lots come from farmers who have the freedom to take risks. We give them that freedom by committing to buy at prices that make it worthwhile.\"", detailLabel: "Our sourcing philosophy", img: "/petani lagi panen.jpg" },
  { num: "02", title: "We profile.", desc: "Before a new origin reaches your cup, we roast it dozens of times. Each bean is different — its density, moisture content, and sugar structure demand a unique approach.", detail: "\"Roasting is listening. A bean tells you when it's ready. You learn to hear it after enough batches.\"", detailLabel: "From our head roaster", img: "/green beans sebelum roast.jpg" },
  { num: "03", title: "We roast.", desc: "Small batches only. We roast to order, meaning your coffee is roasted within 24 hours of your purchase — never sitting in a warehouse for months.", detail: "\"A 5kg batch and a 50kg batch are not the same. The airflow, the drum speed, the heat application — everything changes. We stay small to stay precise.\"", detailLabel: "Why batch size matters", img: "/roasting drum.jpg" },
  { num: "04", title: "We ship.", desc: "Nitrogen-flushed bags, dispatched within 48 hours of roasting. Coffee reaches peak flavour between day 5 and day 21 post-roast — we make sure you're in that window.", detail: "\"We've timed this carefully. You receive your coffee exactly when it's ready to be at its best.\"", detailLabel: "Our shipping promise", img: "/pengiriman.jpg" },
];

export default function Process() {
  return (
    <div className="page-wrapper">
      <div className="process-hero" style={{position:"relative",overflow:"hidden",minHeight:"360px",display:"flex",flexDirection:"column",justifyContent:"flex-end"}}>
        <img src="/suasanaroasting.jpg" alt="Roasting" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:0.3}} />
        <div style={{position:"relative",zIndex:1}}>
          <p className="section-eyebrow">How we work</p>
          <h1 className="section-title" style={{fontSize:"52px"}}>Craft over convenience.</h1>
          <p className="section-sub">We do things the slow way because the fast way produces forgettable coffee. Here is exactly what happens between the farm and your cup.</p>
        </div>
      </div>

      <div className="process-steps">
        {steps.map((step) => (
          <div key={step.num} className="process-step">
            <div className="process-num-col">
              <span className="process-num">{step.num}</span>
            </div>
            <div className="process-content">
              <h2 className="process-step-title">{step.title}</h2>
              <p className="process-step-desc">{step.desc}</p>
            </div>
            <div className="process-detail" style={{padding:0,overflow:"hidden"}}>
              <img src={step.img} alt={step.title} style={{width:"100%",height:"100%",objectFit:"cover",minHeight:"200px"}} />
            </div>
          </div>
        ))}
      </div>

      <section className="section">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px",background:"var(--border)",border:"1px solid var(--border)"}}>
          {[
            { label: "Batches per week", val: "~20", sub: "Never more. Never less." },
            { label: "Hours from roast to ship", val: "< 48", sub: "Our hard limit." },
            { label: "Countries sourced from", val: "6", sub: "Curated, not comprehensive." },
            { label: "Roast profiles maintained", val: "12+", sub: "One per origin." },
          ].map((s) => (
            <div key={s.label} style={{background:"var(--bg)",padding:"40px 36px"}}>
              <p style={{fontSize:"10px",letterSpacing:"3px",color:"var(--gold)",textTransform:"uppercase",marginBottom:"8px"}}>{s.label}</p>
              <p style={{fontFamily:"'Playfair Display',serif",fontSize:"48px",fontWeight:400,color:"var(--black)",lineHeight:1,marginBottom:"8px"}}>{s.val}</p>
              <p style={{fontSize:"12px",color:"var(--mid)"}}>{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
