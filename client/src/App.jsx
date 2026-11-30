import { Routes, Route, Navigate, Link } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Portfolio from "./pages/Portfolio.jsx";

function Protected({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { token, user, logout } = useAuth();

  return (
    <>
      <nav className="nav">
        <Link to="/" className="brand">TradeX</Link>
        {token && (
          <div className="nav-right">
            <Link to="/">Market</Link>
            <Link to="/portfolio">Portfolio</Link>
            <span className="muted">
              ₹{user ? user.balance.toLocaleString("en-IN", { maximumFractionDigits: 2 }) : "..."}
            </span>
            <button className="btn-small" onClick={logout}>Logout</button>
          </div>
        )}
      </nav>
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Protected><Dashboard /></Protected>} />
          <Route path="/portfolio" element={<Protected><Portfolio /></Protected>} />
        </Routes>
      </main>
    </>
  );
}
