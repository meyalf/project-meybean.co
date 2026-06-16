const testimonials = [
  { quote: "The Yirgacheffe changed how I think about coffee. Blueberry and jasmine — I had to double check I'd brewed it right.", name: "Ariana S.", city: "Jakarta" },
  { quote: "Finally a roaster that takes dark roast seriously without burning the beans. The Sumatra is extraordinary.", name: "Bimo R.", city: "Bandung" },
  { quote: "I subscribed for the Colombian and ended up trying the whole lineup. Every single one is worth it.", name: "Tanisha M.", city: "Surabaya" },
  { quote: "The packaging, the aroma, the taste — Meybean is the most thoughtful coffee brand I've encountered.", name: "Kenji A.", city: "Singapore" },
];

export default function Testimonials() {
  return (
    <section className="section" id="story">
      <p className="section-eyebrow">What they say</p>
      <h2 className="section-title">Reviews</h2>
      <div className="testi-grid">
        {testimonials.map((t, i) => (
          <div key={i} className="testi-card">
            <p className="testi-quote">"{t.quote}"</p>
            <p className="testi-name">— {t.name}, {t.city}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
