import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./Cart";

export default function BeanModal({ bean, onClose }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    return () => {};
  }, []);

  if (!bean) return null;

  const waNumber = "6288905787882";
  const waMsg = `Halo Meybean! Saya tertarik dengan ${bean.name} (${bean.origin}). Bisa info lebih lanjut?`;
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMsg)}`;

  const handleAdd = () => {
    addItem(bean, qty);
    setAdded(true);
    setTimeout(() => { setAdded(false); onClose(); }, 900);
  };

  return (
    <div onClick={onClose} style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(26,22,18,0.65)",
      zIndex: 9999,
      overflowY: "auto",
      overflowX: "hidden",
      display: "block",
      WebkitOverflowScrolling: "touch",
    }}>
      <div style={{ padding: "40px 16px" }}>
        <div
          onClick={e => e.stopPropagation()}
          style={{
            background: "#fdfcfa",
            maxWidth: "660px",
            width: "100%",
            margin: "0 auto",
            border: "1px solid #d4cbc0",
            position: "relative",
          }}
        >
          {/* Close */}
          <button onClick={onClose} style={{
            position: "absolute", top: "12px", right: "12px",
            background: "#fdfcfa", border: "1px solid #d4cbc0",
            width: "32px", height: "32px", cursor: "pointer",
            fontSize: "14px", color: "#8a7d70", zIndex: 2,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>✕</button>

          {/* Image + Info */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <div style={{ borderRight: "1px solid #d4cbc0", minHeight: "220px", overflow: "hidden" }}>
              <img src={bean.img} alt={bean.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", minHeight: "220px" }} />
            </div>
            <div style={{ padding: "28px 20px", borderBottom: "1px solid #d4cbc0" }}>
              <p style={{ fontSize: "9px", letterSpacing: "3px", color: "#9b7f4e", textTransform: "uppercase", marginBottom: "6px" }}>{bean.origin} · {bean.region}</p>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "20px", fontWeight: 400, color: "#1a1612", marginBottom: "10px", lineHeight: 1.3 }}>{bean.name}</h2>
              <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "10px" }}>
                {[bean.roast + " roast", bean.process, bean.flavor].map(t => (
                  <span key={t} style={{ fontSize: "9px", letterSpacing: "1px", padding: "3px 7px", border: "1px solid #d4cbc0", color: "#8a7d70", textTransform: "uppercase" }}>{t}</span>
                ))}
              </div>
              <p style={{ fontSize: "17px", color: "#1a1612", fontWeight: 500, marginBottom: "14px" }}>
                {bean.price} <span style={{ fontSize: "12px", color: "#8a7d70", fontWeight: 400 }}>/ {bean.weight}</span>
              </p>
              {/* Qty + Add */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", border: "1px solid #d4cbc0" }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: "30px", height: "34px", background: "none", border: "none", fontSize: "16px", cursor: "pointer", color: "#1a1612" }}>−</button>
                  <span style={{ padding: "0 8px", fontSize: "13px", color: "#1a1612", minWidth: "24px", textAlign: "center" }}>{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} style={{ width: "30px", height: "34px", background: "none", border: "none", fontSize: "16px", cursor: "pointer", color: "#1a1612" }}>+</button>
                </div>
                <button onClick={handleAdd} style={{
                  flex: 1, minWidth: "100px", padding: "10px 12px",
                  background: added ? "#9b7f4e" : "#1a1612",
                  color: "#f7f4ef", border: "none",
                  fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase",
                  cursor: "pointer", fontFamily: "'Inter',sans-serif", transition: "background 0.2s"
                }}>{added ? "Added ✓" : "Add to cart"}</button>
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: "24px" }}>
            <p style={{ fontSize: "13px", color: "#3d3530", lineHeight: 1.85, marginBottom: "20px", fontWeight: 300 }}>{bean.desc}</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "#d4cbc0", border: "1px solid #d4cbc0", marginBottom: "20px" }}>
              {[["Origin", bean.origin], ["Region", bean.region], ["Altitude", bean.altitude], ["Process", bean.process]].map(([label, val]) => (
                <div key={label} style={{ background: "#f7f4ef", padding: "12px 14px" }}>
                  <p style={{ fontSize: "9px", letterSpacing: "2px", color: "#b5a99d", textTransform: "uppercase", marginBottom: "3px" }}>{label}</p>
                  <p style={{ fontSize: "13px", color: "#1a1612", fontWeight: 500 }}>{val}</p>
                </div>
              ))}
            </div>

            <p style={{ fontSize: "9px", letterSpacing: "3px", color: "#9b7f4e", textTransform: "uppercase", marginBottom: "10px" }}>Flavor notes</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "18px" }}>
              {bean.notes.map(n => <span key={n} style={{ padding: "5px 12px", background: "#efe9e0", border: "1px solid #d4cbc0", fontSize: "12px", color: "#3d3530" }}>{n}</span>)}
            </div>

            <p style={{ fontSize: "9px", letterSpacing: "3px", color: "#9b7f4e", textTransform: "uppercase", marginBottom: "10px" }}>Best brewed as</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "22px" }}>
              {bean.bestFor.map(b => <span key={b} style={{ padding: "5px 12px", background: "#efe9e0", border: "1px solid #d4cbc0", fontSize: "12px", color: "#3d3530" }}>{b}</span>)}
            </div>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={waUrl} target="_blank" rel="noreferrer" style={{
                padding: "11px 24px", background: "#1a1612", color: "#f7f4ef",
                fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase",
                fontFamily: "'Inter',sans-serif", textDecoration: "none", display: "inline-block"
              }}>Order via WhatsApp</a>
              <button onClick={() => { onClose(); navigate("/order"); }} style={{
                background: "none", border: "none", fontSize: "11px",
                letterSpacing: "1px", color: "#8a7d70", cursor: "pointer",
                fontFamily: "'Inter',sans-serif"
              }}>Fill order form →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
