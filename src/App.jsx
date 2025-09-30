import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";

function Nav() {
  const { user, signOut } = useAuth();
  return (
    <nav className="navbar">
      <Link to="/">EZTechMovie</Link>
      <div className="spacer" />
      {user ? (
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <img src={user.picture} alt="avatar" style={{ width:28, height:28, borderRadius:14 }} />
          <span>{user.name}</span>
          <button className="btn secondary" onClick={signOut}>Sign out</button>
        </div>
      ) : (
        <Link className="btn" to="/login">Sign in</Link>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<RequireAuth><Home /></RequireAuth>} />
          <Route path="/cart" element={<RequireAuth><Cart /></RequireAuth>} />
          <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
