import { Link, NavLink } from "react-router-dom";
import { Activity, Menu, X, UserRound } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const links = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Doctors", "/doctors"], ["Contact", "/contact"]];
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand"><span className="brand-icon"><Activity size={21}/></span><span>CarePoint<span className="brand-dot">.</span><small>CLINIC & WELLNESS</small></span></Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <div className="mobile-nav-actions">
            {user ? <Link className="button button-outline" to={user.role === "admin" ? "/admin" : "/dashboard"} onClick={() => setOpen(false)}><UserRound size={16}/> Dashboard</Link> : <><Link className="login-link" to="/login" onClick={() => setOpen(false)}>Log in</Link><Link className="button button-primary" to="/register" onClick={() => setOpen(false)}>Get started</Link></>}
          </div>
        </nav>
        <div className="nav-actions">
          {user ? <Link className="button button-outline button-small" to={user.role === "admin" ? "/admin" : "/dashboard"}><UserRound size={16}/> Dashboard</Link> : <><Link className="login-link" to="/login">Log in</Link><Link className="button button-primary button-small" to="/register">Get started</Link></>}
        </div>
      </div>
    </header>
  );
}
