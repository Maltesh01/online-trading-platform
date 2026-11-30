import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import TradeModal from "../components/TradeModal.jsx";

export default function Dashboard() {
  const { token } = useAuth();
  const [stocks, setStocks] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let alive = true;
    const load = () => api("/stocks").then((d) => alive && setStocks(d)).catch(() => {});
    load();
    const id = setInterval(load, 5000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  return (
    <>
      <h2>Market</h2>
      <div className="card">
        <table>
          <thead>
            <tr><th>Symbol</th><th>Company</th><th>Price</th><th>Change</th><th></th></tr>
          </thead>
          <tbody>
            {stocks.map((s) => {
              const diff = s.price - s.prevPrice;
              const pct = (diff / s.prevPrice) * 100;
              return (
                <tr key={s.symbol}>
                  <td><b>{s.symbol}</b></td>
                  <td>{s.name}</td>
                  <td>₹{s.price.toFixed(2)}</td>
                  <td className={diff >= 0 ? "up" : "down"}>
                    {diff >= 0 ? "▲" : "▼"} {pct.toFixed(2)}%
                  </td>
                  <td>
                    <button className="btn-small" onClick={() => setSelected(s)}>Trade</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {selected && <TradeModal stock={selected} token={token} onClose={() => setSelected(null)} />}
    </>
  );
}
