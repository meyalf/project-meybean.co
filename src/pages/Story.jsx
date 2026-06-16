import Footer from "../components/Footer";

export default function Story() {
  return (
    <div className="page-wrapper">
      <div className="story-hero">
        <div className="story-hero-left">
          <p className="section-eyebrow">Our story</p>
          <h1 className="section-title" style={{fontSize:"52px",marginBottom:"20px"}}>
            Coffee<br />with a name<br />behind it.
          </h1>
          <p className="section-sub">
            Meybean started as a question: why is it so hard to find coffee
            that tells you where it came from, who grew it, and how it was made?
            We built the brand we wished existed.
          </p>
        </div>
        <div className="story-hero-right" style={{padding:0,overflow:"hidden"}}>
          <img src="/suasana brand yang cozy editorial.jpg" alt="Brand story" style={{width:"100%",height:"100%",objectFit:"cover"}} />
        </div>
      </div>

      <div className="story-body">
        <div className="story-col">
          <h3>How it started</h3>
          <p>We started in a small kitchen with a sample roaster, a laptop, and too many spreadsheets tracking farms in Ethiopia and Colombia. The first batches were rough. The learning curve was steep. But the mission was clear from day one: source better, roast truer, and tell the whole story.</p>
          <br />
          <p>What began as weekend experiments became a proper operation in 2024. Meybean.co launched with six origins and a simple promise — every bag you buy comes from a farmer whose name we know.</p>
        </div>
        <div className="story-col">
          <h3>Where we're going</h3>
          <p>We're not trying to be the biggest. We're trying to be the most trustworthy. That means keeping our collection small and our relationships deep — more conversations with farmers, more transparency about what's in the bag, and more ways to help you brew what you love.</p>
          <br />
          <p>Every season we rotate origins as harvests allow. We're always looking for the next extraordinary lot — and we'll never compromise the ones we already have.</p>
        </div>
      </div>

      <div style={{border:"1px solid var(--border)",margin:"0"}}>
        <img src="/kebun kopi di Ethiopia.jpg" alt="Coffee farm Ethiopia" style={{width:"100%",height:"400px",objectFit:"cover",display:"block"}} />
      </div>

      <div className="story-values">
        <p className="section-eyebrow">What we stand for</p>
        <h2 className="section-title">Our values.</h2>
        <div className="values-grid">
          {[
            { num: "01", title: "Radical transparency", desc: "We tell you exactly where your coffee comes from, how it was processed, and how it was roasted. No marketing language. Just facts." },
            { num: "02", title: "Direct relationships", desc: "We visit our source farms or work through trusted importers who do. We know the people growing your coffee." },
            { num: "03", title: "Precision over volume", desc: "We roast small batches with full attention. We'd rather run out than compromise a roast to meet demand." },
          ].map((v) => (
            <div key={v.num} className="value-card">
              <div className="value-num">{v.num}</div>
              <p className="value-title">{v.title}</p>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="section" style={{background:"var(--bg2)"}}>
        <p className="section-eyebrow">What they say</p>
        <h2 className="section-title" style={{marginBottom:"32px"}}>Reviews.</h2>
        <div className="testi-grid">
          {[
            { q: "The Yirgacheffe changed how I think about coffee. Blueberry and jasmine — I had to double check I'd brewed it right.", name: "Ariana S., Jakarta" },
            { q: "Finally a roaster that takes dark roast seriously without burning the beans.", name: "Bimo R., Bandung" },
            { q: "I subscribed for the Colombian and ended up trying the whole lineup. Every single one is worth it.", name: "Tanisha M., Surabaya" },
            { q: "Meybean is the most thoughtful coffee brand I've encountered.", name: "Kenji A., Singapore" },
          ].map((t, i) => (
            <div key={i} className="testi-card">
              <p className="testi-quote">"{t.q}"</p>
              <p className="testi-name">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
