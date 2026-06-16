import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  const addItem = (bean, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === bean.id);
      if (existing) return prev.map(i => i.id === bean.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...bean, qty }];
    });
    setOpen(true);
  };

  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeItem(id);
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const total = items.reduce((sum, i) => {
    const price = parseInt(i.price.replace(/[^0-9]/g, ""));
    return sum + price * i.qty;
  }, 0);

  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, total, count, open, setOpen }}>
      {children}
      {open && <CartDrawer />}
    </CartContext.Provider>
  );
}

function CartDrawer() {
  const { items, removeItem, updateQty, total, count, setOpen } = useCart();
  const navigate = useNavigate();
  const waNumber = "6288905787882";

  const handleCheckout = () => {
    const lines = items.map(i => `- ${i.name} x${i.qty} (${i.price})`).join("\n");
    const msg = `Halo Meybean! Saya ingin memesan:\n\n${lines}\n\nTotal: Rp ${total.toLocaleString("id-ID")}\n\nMohon konfirmasi. Terima kasih!`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => setOpen(false)} />
      <div className="cart-drawer">
        <div className="cart-header">
          <h3 className="cart-title">Your cart <span>({count})</span></h3>
          <button className="cart-close" onClick={() => setOpen(false)}>✕</button>
        </div>
        <div className="cart-body">
          {items.length === 0 ? (
            <p className="cart-empty">Your cart is empty.</p>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="cart-item-info">
                  <p className="cart-item-origin">{item.origin}</p>
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">{item.price}</p>
                </div>
                <div className="cart-item-controls">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <button className="cart-item-remove" onClick={() => removeItem(item.id)}>✕</button>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>Rp {total.toLocaleString("id-ID")}</span>
            </div>
            <button className="cart-checkout" onClick={handleCheckout}>
              Order via WhatsApp →
            </button>
            <button className="btn-ghost" style={{width:"100%",justifyContent:"center",marginTop:"10px"}} onClick={() => { setOpen(false); navigate("/order"); }}>
              Fill order form instead
            </button>
          </div>
        )}
      </div>
    </>
  );
}
