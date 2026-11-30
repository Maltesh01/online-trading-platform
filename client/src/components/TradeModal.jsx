import { useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function TradeModal({ stock, token, onClose }) {
  const { refresh } = useAuth();
  const [type, setType] = useState("BUY");
  const [quantity, setQuantity] = useState(1);
  const [msg, setMsg] = useState({ text: "", ok: true });

  async function submit(e) {
    e.preventDefault();
    try {
      await api("/trade", { method: "POST", token, body: { symbol: stock.symbol, type, quantity } });
      await refresh();
      setMsg({ text: `${type} order executed`, ok: true });
    } catch (err) {
      setMsg({ text: err.message, ok: false });
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <form className="card modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h3>{stock.symbol} · ₹{stock.price.toFixed(2)}</h3>
        <div className="toggle">
          <button type="button" className={type === "BUY" ? "active buy" : ""} onClick={() => setType("BUY")}>Buy</button>
          <button type="button" className={type === "SELL" ? "active sell" : ""} onClick={() => setType("SELL")}>Sell</button>
        </div>
        <input type="number" min="1" step="1" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
        <p className="muted">Estimated: ₹{(stock.price * quantity || 0).toFixed(2)}</p>
        {msg.text && <p className={msg.ok ? "up" : "error"}>{msg.text}</p>}
        <button className="btn" type="submit">Place {type} order</button>
        <button className="btn-small" type="button" onClick={onClose}>Close</button>
      </form>
    </div>
  );
}
