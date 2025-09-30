import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("sl_cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("sl_cart", JSON.stringify(cart));
  }, [cart]);

  const updateQty = (id, q) => {
    setCart(cart.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, q) } : i)));
  };
  const removeItem = (id) => setCart(cart.filter((i) => i.id !== id));

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="container">
      <div className="section">
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <div>
            {cart.map((item) => (
              <div className="line" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <div>${item.price.toFixed(2)} each</div>
                  <small>Type: {item.type}</small>
                </div>
                <div>
                  {item.type === "subscription" ? (
                    <span>Qty: 1 (fixed)</span>
                  ) : (
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 1)}
                    />
                  )}
                </div>
                <div>${(item.price * item.quantity).toFixed(2)}</div>
                <div>
                  <button className="btn secondary" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            ))}
            <div className="total">Total: ${total.toFixed(2)}</div>
            <div style={{ textAlign:"right", marginTop:12 }}>
              <Link className="btn" to="/checkout">Proceed to Checkout</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
