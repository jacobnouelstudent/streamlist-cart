import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const sampleItems = [
  { id: 1, name: "EZTech Premium Subscription", price: 9.99, type: "subscription" },
  { id: 2, name: "EZTech Plus Subscription", price: 4.99, type: "subscription" },
  { id: 3, name: "EZTech Shirt", price: 19.99, type: "accessory" },
  { id: 4, name: "EZTech Phone Case", price: 14.99, type: "accessory" },
];

export default function Home() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("sl_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [warning, setWarning] = useState("");

  useEffect(() => {
    localStorage.setItem("sl_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setWarning("");
    if (item.type === "subscription") {
      const hasSub = cart.some((i) => i.type === "subscription");
      if (hasSub) {
        setWarning("Only one subscription can be added at a time.");
        return;
      }
      setCart([...cart, { ...item, quantity: 1 }]);
    } else {
      const existing = cart.find((i) => i.id === item.id);
      if (existing) {
        setCart(cart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)));
      } else {
        setCart([...cart, { ...item, quantity: 1 }]);
      }
    }
  };

  const cartCount = cart.reduce((n, i) => n + i.quantity, 0);

  return (
    <div className="container">
      {warning && <div className="section" style={{ background:"#fff3cd", borderColor:"#ffeeba" }}>{warning}</div>}

      <div className="section">
        <h2>Products</h2>
        <div className="grid">
          {sampleItems.map((item) => (
            <div className="card" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <div>${item.price.toFixed(2)}</div>
              </div>
              <button className="btn" onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      <div className="section" style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>Cart items: <strong>{cartCount}</strong></div>
        <Link className="btn" to="/cart">View Cart</Link>
      </div>
    </div>
  );
}
