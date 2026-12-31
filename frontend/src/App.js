import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Category, Account, Cart } from "./Hello.js";
import { Login } from "./Login.jsx";
import { Register } from "./Register.jsx";
import axiosInstance from "./axiosInstance.js";

const ShopNowMark = lazy(() => import("./ShopNowMark.jsx"));

const decodeToken = (token) => {
  try { return JSON.parse(atob(token.split(".")[1])); } catch { return null; }
};

const Header = ({ user, onLogout, search, onSearchChange }) => {
  return <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm"><div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
    <Link to="/Category" aria-label="ShopNow categories" className="flex shrink-0 items-center gap-2 text-2xl font-bold tracking-tight text-indigo-600">
      <Suspense fallback={<span aria-hidden="true" className="h-9 w-9 rounded-xl bg-indigo-50" />}><ShopNowMark /></Suspense><span>ShopNow</span>
    </Link>
    <div className="relative max-w-xl flex-1"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">🔎</span><input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search products..." className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-4 text-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" /></div>
    <nav className="flex shrink-0 items-center gap-3">{user ? <><span className="text-sm font-medium text-gray-700">Hi, <span className="font-semibold text-indigo-600">{user.userName}</span></span><button onClick={onLogout} className="rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600">Logout</button></> : <><Link to="/Login" className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-indigo-50 hover:text-indigo-600">Login</Link><Link to="/Register" className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Register</Link></>}</nav>
  </div></header>;
};

const Footer = () => {
  const location = useLocation();
  const links = [["/Category", "Category", "🗂️"], ["/Account", "Account", "👤"], ["/Cart", "Cart", "🛒"]];
  return <footer className="sticky bottom-0 z-50 border-t border-gray-100 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.06)]"><nav className="mx-auto flex max-w-7xl items-center justify-around px-6 py-3">{links.map(([to, label, icon]) => <Link key={to} to={to} className={`flex flex-col items-center gap-1 rounded-xl px-6 py-1 text-xs font-medium transition ${location.pathname === to ? "bg-indigo-50 text-indigo-600" : "text-gray-500 hover:bg-gray-50 hover:text-indigo-500"}`}><span className="text-xl">{icon}</span>{label}</Link>)}</nav></footer>;
};

const StartupLoader = () => <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center"><Suspense fallback={<span className="h-16 w-16 rounded-2xl bg-indigo-100" />}><div className="scale-150"><ShopNowMark /></div></Suspense><h1 className="mt-7 text-3xl font-bold tracking-tight text-indigo-600">ShopNow</h1><p className="mt-2 text-sm text-slate-500">Finding the best picks for you…</p><div className="mt-6 h-1.5 w-36 overflow-hidden rounded-full bg-indigo-100"><div className="h-full w-1/2 animate-pulse rounded-full bg-indigo-600" /></div></div>;

const App = () => {
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const [isStarting, setIsStarting] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setIsStarting(false), 2500);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { const loadUser = async () => { const token = localStorage.getItem("token"); const decoded = token && decodeToken(token); if (!decoded || decoded.exp * 1000 < Date.now()) { localStorage.removeItem("token"); return; } try { const res = await axiosInstance.get(`/users/${decoded.id}`); setUser({ userName: res.data.data.userName, email: res.data.data.email }); } catch { setUser({ userName: decoded.email, email: decoded.email }); } }; loadUser(); }, []);
  const logout = () => { localStorage.removeItem("token"); setUser(null); };
  if (isStarting) return <StartupLoader />;
  return <BrowserRouter><div className="flex h-screen flex-col bg-gray-50 font-sans"><Header user={user} onLogout={logout} search={search} onSearchChange={setSearch} /><main className="flex-1 overflow-y-auto"><div className="mx-auto h-full max-w-7xl px-4 py-6"><Routes><Route path="/" element={<Navigate to="/Category" replace />} /><Route path="/Register" element={<Register />} /><Route path="/Login" element={<Login onLoginSuccess={setUser} />} /><Route path="/Category" element={<Category searchTerm={search} />} /><Route path="/Account" element={<Account user={user} />} /><Route path="/Cart" element={<Cart />} /></Routes></div></main><Footer /></div></BrowserRouter>;
};

export default App;
