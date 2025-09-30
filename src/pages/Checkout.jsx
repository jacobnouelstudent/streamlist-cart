import { useEffect, useState } from "react";

const ccMask = (s) =>
  s.replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();

function luhnValid(num) {
  const digits = num.replace(/\s/g, "").split("").reverse().map((d) => +d);
  const sum = digits.reduce((acc, d, i) => {
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    return acc + d;
  }, 0);
  return sum % 10 === 0 && digits.length === 16;
}

function guessBrand(numWithSpaces) {
  const n = numWithSpaces.replace(/\s/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^5[1-5]/.test(n)) return "Mastercard";
  if (/^3[47]/.test(n)) return "Amex";
  return "Card";
}

export default function Checkout() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [exp, setExp] = useState("");
  const [cvv, setCvv] = useState("");
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    const savedCard = localStorage.getItem("sl_card");
    if (savedCard) setSaved(JSON.parse(savedCard));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formatted = ccMask(number);
    if (formatted.length !== 19) return alert("Card must be 16 digits (#### #### #### ####).");
    if (!luhnValid(formatted)) return alert("Card number failed validation.");
    if (!/^\d{2}\/\d{2}$/.test(exp)) return alert("Use MM/YY for expiry.");
    if (!/^\d{3,4}$/.test(cvv)) return alert("CVV must be 3–4 digits.");

    const last4 = formatted.slice(-4);
    const record = {
      name,
      numberMasked: `**** **** **** ${last4}`,
      last4,
      exp,
      brand: guessBrand(formatted),
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem("sl_card", JSON.stringify(record));
    setSaved(record);
    alert("Card saved (masked) in localStorage for the assignment.");
  };

  return (
    <div className="container">
      <div className="section" style={{ maxWidth: 520 }}>
        <h2>Payment Details</h2>
        <form onSubmit={handleSubmit}>
          <label>Cardholder Name
            <input required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>Card Number
            <input
              inputMode="numeric"
              placeholder="1234 5678 9012 3456"
              value={number}
              onChange={(e) => setNumber(ccMask(e.target.value))}
              maxLength={19}
            />
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label>Expiry (MM/YY)
              <input
                placeholder="MM/YY"
                value={exp}
                onChange={(e) => {
                  let v = e.target.value.replace(/[^\d]/g, "").slice(0, 4);
                  if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                  setExp(v);
                }}
                maxLength={5}
              />
            </label>
            <label>CVV
              <input
                inputMode="numeric"
                placeholder="123"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                maxLength={4}
              />
            </label>
          </div>
          <button type="submit" className="btn" style={{ marginTop: 12 }}>Save Card</button>
        </form>

        {saved && (
          <div className="card" style={{ marginTop: 16 }}>
            <strong>Saved Card</strong>
            <div>{saved.numberMasked} (exp {saved.exp}) — {saved.brand}</div>
          </div>
        )}
      </div>
    </div>
  );
}
