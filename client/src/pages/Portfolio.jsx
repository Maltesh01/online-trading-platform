import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Portfolio() {
  const { token, user } = useAuth();
  const [stocks, setStocks] = useState({});
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api("/stocks").then((d) => setStocks(Object.fromEntries(d.map((s) => [s.symbol, s]))));
    api("/trade/orders", { token }).then(setOrders).catch(() => {});
  }, [token, user?.balance]);

  const holdings = user?.holdings || [];
  const invested = holdings.reduce((a, h) => a + h.avgPrice * h.quantity, 0);
  const current = holdings.reduce((a, h) => a + (stocks[h.symbol]?.price || h.avgPrice) * h.quantity, 0);
  const pnl = current - invested;

  return (
    <>
      <h2>Portfolio</h2>
      <div className="stats">
        <div className="card"><span className="muted">Cash</span><h3>₹{user?.balance.toFixed(2)}</h3></div>
        <div className="card"><span className="muted">Invested</span><h3>₹{invested.toFixed(2)}</h3></div>
        <div className="card"><span className="muted">P&amp;L</span><h3 className={pnl >= 0 ? "up" : "down"}>₹{pnl.toFixed(2)}</h3></div>
      </div>

      <h3>Holdings</h3>
      <div className="card">
        {holdings.length === 0 ? <p className="muted">No holdings yet. Head to Market to buy.</p> : (
          <table>
            <thead><tr><th>Symbol</th><th>Qty</th><th>Avg</th><th>LTP</th><th>P&amp;L</th></tr></thead>
            <tbody>
              {holdings.map((h) => {
                const ltp = stocks[h.symbol]?.price || h.avgPrice;
                const p = (ltp - h.avgPrice) * h.quantity;
                return (
                  <tr key={h.symbol}>
                    <td><b>{h.symbol}</b></td><td>{h.quantity}</td>
                    <td>₹{h.avgPrice.toFixed(2)}</td><td>₹{ltp.toFixed(2)}</td>
                    <td className={p >= 0 ? "up" : "down"}>₹{p.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <h3>Order history</h3>
      <div className="card">
        {orders.length === 0 ? <p className="muted">No orders yet.</p> : (
          <table>
            <thead><tr><th>Date</th><th>Symbol</th><th>Type</th><th>Qty</th><th>Price</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>{new Date(o.createdAt).toLocaleString()}</td>
                  <td>{o.symbol}</td>
                  <td className={o.type === "BUY" ? "up" : "down"}>{o.type}</td>
                  <td>{o.quantity}</td><td>₹{o.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
