import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <ScrollReveal delay={0}>
            <p className="hero-eyebrow">Single origin · Small batch · Est. 2024</p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1>From <em>origin</em><br />to your cup.</h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="hero-desc">
              We source the world's finest green beans, roast them with
              precision, and deliver peak flavour to your door.
              Every bag tells a story of soil, sun, and craft.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => navigate("/beans")}>Explore our beans</button>
              <button className="btn-ghost" onClick={() => navigate("/story")}>Our story →</button>
            </div>
          </ScrollReveal>
        </div>
        <div className="hero-right">
          <img src="/bijikopiraw.jpg" alt="Raw coffee beans" className="hero-img" />
          <div className="hero-tag">
            <p>New arrival</p>
            <strong>Mattari Natural · Yemen</strong>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><span className="hero-stat-num">12</span><span className="hero-stat-label">Origins</span></div>
            <div className="hero-stat"><span className="hero-stat-num">6</span><span className="hero-stat-label">Countries</span></div>
            <div className="hero-stat"><span className="hero-stat-num">48h</span><span className="hero-stat-label">Post-roast ship</span></div>
          </div>
        </div>
      </section>

      {/* Why Meybean */}
      <section className="section">
        <ScrollReveal>
          <div className="section-header">
            <p className="section-eyebrow">Why Meybean</p>
            <h2 className="section-title">Coffee as it should be.</h2>
            <p className="section-sub">Most coffee loses its story between the farm and your cup. We keep it intact — from the farmer's hands to your morning ritual.</p>
          </div>
        </ScrollReveal>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1px",background:"var(--border)",border:"1px solid var(--border)"}}>
          {[
            { img: "/green beans sebelum roast.jpg", title: "Direct trade", desc: "We work directly with farmers, cutting out middlemen and paying prices that reflect the real value of exceptional coffee.", delay: 0 },
            { img: "/suasanaroasting.jpg", title: "Small batch roasting", desc: "Every origin is roasted individually, in quantities small enough to maintain full control over the result.", delay: 100 },
            { img: "/packaging nitrogen bag.jpg", title: "48-hour dispatch", desc: "Roasted to order and shipped within 48 hours in nitrogen-flushed bags. You taste it at peak, every time.", delay: 200 },
          ].map((item) => (
            <ScrollReveal key={item.title} delay={item.delay} direction="up">
              <div style={{background:"var(--bg)"}}>
                <img src={item.img} alt={item.title} style={{width:"100%",height:"200px",objectFit:"cover",display:"block"}} />
                <div style={{padding:"28px 24px"}}>
                  <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"20px",fontWeight:400,marginBottom:"10px"}}>{item.title}</h3>
                  <p style={{fontSize:"13px",color:"var(--mid)",lineHeight:1.8,fontWeight:300}}>{item.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Featured bean */}
      <section className="section" style={{background:"var(--bg2)"}}>
        <div className="featured-grid">
          <ScrollReveal direction="left">
            <div>
              <p className="section-eyebrow">Featured bean</p>
              <h2 className="section-title">Yirgacheffe<br />Natural</h2>
              <p className="section-sub">Blueberry. Jasmine. Stone fruit. One of the most celebrated coffees in the world — Ethiopia's Yirgacheffe region at its most expressive.</p>
              <div style={{display:"flex",gap:"10px",margin:"24px 0",flexWrap:"wrap"}}>
                {["Light roast","Natural process","Ethiopia"].map(t=>(
                  <span key={t} style={{fontSize:"10px",letterSpacing:"2px",padding:"4px 12px",border:"1px solid var(--border)",color:"var(--mid)",textTransform:"uppercase"}}>{t}</span>
                ))}
              </div>
              <button className="btn-primary" onClick={() => navigate("/beans")}>Shop all beans</button>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div style={{border:"1px solid var(--border)",overflow:"hidden"}}>
              <img src="/YirgacheffeNatural.jpg" alt="Yirgacheffe Natural" style={{width:"100%",height:"360px",objectFit:"cover",display:"block"}} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Farm photos */}
      <section className="section">
        <ScrollReveal>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px",background:"var(--border)",border:"1px solid var(--border)"}}>
            <div style={{overflow:"hidden"}}>
              <img src="/kebun kopi di Ethiopia.jpg" alt="Coffee farm" style={{width:"100%",height:"320px",objectFit:"cover",display:"block"}} />
            </div>
            <div style={{overflow:"hidden"}}>
              <img src="/petani lagi panen.jpg" alt="Farmer harvesting" style={{width:"100%",height:"320px",objectFit:"cover",display:"block"}} />
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div style={{paddingTop:"32px"}}>
            <p className="section-eyebrow">From the source</p>
            <h2 className="section-title">We know our farmers.</h2>
            <p className="section-sub">Every origin in our collection comes from a farm we've visited or a partner we deeply trust. Real relationships, real coffee.</p>
          </div>
        </ScrollReveal>
      </section>

      {/* Testimonials */}
      <section className="section">
        <ScrollReveal>
          <p className="section-eyebrow">What they say</p>
          <h2 className="section-title" style={{marginBottom:"32px"}}>Reviews.</h2>
        </ScrollReveal>
        <div className="testi-grid">
          {[
            { q: "The Yirgacheffe changed how I think about coffee. Blueberry and jasmine — I had to double check I'd brewed it right.", name: "Ariana S., Jakarta" },
            { q: "Finally a roaster that takes dark roast seriously without burning the beans. The Sul de Minas is extraordinary.", name: "Bimo R., Bandung" },
            { q: "I subscribed for the Colombian and ended up trying the whole lineup. Every single one is worth it.", name: "Tanisha M., Surabaya" },
            { q: "The packaging, the aroma, the taste — Meybean is the most thoughtful coffee brand I've encountered.", name: "Kenji A., Singapore" },
          ].map((t, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="testi-card">
                <p className="testi-quote">"{t.q}"</p>
                <p className="testi-name">— {t.name}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <ScrollReveal>
        <section style={{padding:"80px 48px",background:"var(--black)",textAlign:"center"}}>
          <p style={{fontSize:"10px",letterSpacing:"4px",color:"var(--gold-light)",textTransform:"uppercase",marginBottom:"16px"}}>Ready?</p>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"48px",fontWeight:400,color:"var(--bg)",marginBottom:"24px"}}>Find your perfect bean.</h2>
          <div style={{display:"flex",gap:"16px",justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-primary" style={{background:"var(--bg)",color:"var(--black)"}} onClick={() => navigate("/beans")}>Browse collection</button>
            <button className="btn-ghost" style={{color:"var(--mid-light)"}} onClick={() => navigate("/order")}>Place an order →</button>
          </div>
        </section>
      </ScrollReveal>

      {/* Instagram-style feed */}
      <section className="section" style={{paddingBottom:0}}>
        <ScrollReveal>
          <p className="section-eyebrow">From our table</p>
          <h2 className="section-title" style={{marginBottom:"32px"}}>As seen in the cup.</h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="insta-grid">
            {[
              { img: "/roastedcloseup.jpg", label: "Fresh roast" },
              { img: "/YirgacheffeNatural.jpg", label: "Yirgacheffe" },
              { img: "/suasanaroasting.jpg", label: "Roasting day" },
              { img: "/HuilaHoney.webp", label: "Huila Honey" },
              { img: "/kebun kopi di Ethiopia.jpg", label: "Farm visit" },
              { img: "/green beans sebelum roast.jpg", label: "Green beans" },
              { img: "/packaging nitrogen bag.jpg", label: "Packed fresh" },
              { img: "/petani lagi panen.jpg", label: "Harvest" },
            ].map((item, i) => (
              <div key={i} className="insta-cell">
                <img src={item.img} alt={item.label} />
                <div className="insta-cell-overlay"><span>{item.label}</span></div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}
