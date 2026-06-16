import { useState } from "react";
import Footer from "../components/Footer";
import { beans } from "../data/beans";
import ScrollReveal from "../components/ScrollReveal";

const faqs = [
  { q: "How fresh is the coffee when it arrives?", a: "We roast to order and ship within 48 hours. Your coffee will arrive between days 3–7 post-roast — right in the ideal flavour window of day 5–21." },
  { q: "What grind options are available?", a: "We ship whole bean by default. If you'd like us to grind it, mention your brew method in the notes (e.g. pour-over, espresso, French press) and we'll grind fresh before shipping." },
  { q: "Do you offer free shipping?", a: "Yes — free shipping on all orders above Rp 300.000. Jabodetabek arrives in 1–2 days; outside Java takes 3–5 days." },
  { q: "Can I order multiple beans in one order?", a: "Absolutely. Just add multiple beans to your cart or mention them in the order form notes. We'll pack them together." },
  { q: "Do you offer subscriptions?", a: "We're working on it! For now, reach out via WhatsApp and we can arrange a recurring order manually." },
  { q: "What payment methods do you accept?", a: "We accept bank transfer (BCA, Mandiri, BRI), GoPay, OVO, and DANA. Payment details will be confirmed via WhatsApp after you order." },
];

export default function Order() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", bean: "", qty: "1", notes: "" });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const waNumber = "6288905787882";

  const handleWA = () => {
    const msg = `Halo Meybean! Saya ingin memesan kopi.\n\nNama: ${form.name || "(belum diisi)"}\nProduk: ${form.bean || "(belum dipilih)"}\nJumlah: ${form.qty} pcs\nCatatan: ${form.notes || "-"}\n\nMohon info lebih lanjut. Terima kasih!`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleDirectWA = () => {
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Meybean! Saya ingin memesan kopi. Bisa bantu saya?")}`, "_blank");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleWA();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="page-wrapper">
      <div className="order-page">
        <div className="order-left">
          <ScrollReveal>
            <p className="section-eyebrow">Get in touch</p>
            <h1 className="section-title">Order<br />your beans.</h1>
            <p className="order-left-desc">Fill in the form and we'll redirect you to WhatsApp to confirm your order. Or reach us directly — we respond fast.</p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <button className="order-wa-btn" onClick={handleDirectWA}>
              <span style={{fontSize:"18px"}}></span>
              Chat on WhatsApp
            </button>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="order-info">
              <p><strong style={{color:"var(--gold-light)",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",display:"block",marginBottom:"8px"}}>Delivery info</strong>
              We ship within 48 hours of roasting. Delivery to Jabodetabek 1–2 days, outside Java 3–5 days. Free shipping on orders above Rp 300.000.</p>
            </div>
          </ScrollReveal>
        </div>

        <div className="order-right">
          <ScrollReveal>
            <h2>Order form</h2>
            <p>Fill in below and we'll open WhatsApp for you to confirm.</p>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Your name</label>
                  <input className="form-input" placeholder="Budi Santoso" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">WhatsApp number</label>
                  <input className="form-input" placeholder="08xx xxxx xxxx" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email (optional)</label>
                <input className="form-input" type="email" placeholder="kamu@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Bean selection</label>
                  <select className="form-select" value={form.bean} onChange={e => setForm({...form, bean: e.target.value})}>
                    <option value="">Choose a bean...</option>
                    {beans.map(b => <option key={b.id} value={b.name}>{b.name} — {b.price}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Quantity (pcs)</label>
                  <select className="form-select" value={form.qty} onChange={e => setForm({...form, qty: e.target.value})}>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Notes (optional)</label>
                <textarea className="form-textarea" placeholder="Grind preference, gift wrapping, delivery notes..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
              </div>
              <button type="submit" className="form-submit">Continue to WhatsApp →</button>
            </form>
          </ScrollReveal>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="section faq-section">
        <ScrollReveal>
          <p className="section-eyebrow">Got questions?</p>
          <h2 className="section-title" style={{marginBottom:"40px"}}>FAQ.</h2>
        </ScrollReveal>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 60}>
              <div className={`faq-item ${openFaq === i ? "faq-open" : ""}`}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <span className="faq-icon">{openFaq === i ? "−" : "+"}</span>
                </button>
                <div className="faq-a">
                  <p>{faq.a}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {sent && <div className="toast">Opening WhatsApp... ✓</div>}
      <Footer />
    </div>
  );
}
