import { NavLink, useNavigate } from "react-router-dom";
import { Activity, LayoutDashboard, CalendarDays, CalendarPlus, UserRound, Users, Stethoscope, ClipboardList, LogOut, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ admin }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = admin
    ? [["Overview", "/admin", LayoutDashboard], ["Appointments", "/admin/appointments", CalendarDays], ["Doctors", "/admin/doctors", Stethoscope], ["Users", "/admin/users", Users]]
    : [["Overview", "/dashboard", LayoutDashboard], ["Book appointment", "/book-appointment", CalendarPlus], ["My appointments", "/my-appointments", CalendarDays], ["My profile", "/profile", UserRound]];
  function handleLogout() { logout(); navigate("/"); }
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand sidebar-brand"><span className="brand-icon"><Activity size={20}/></span><span>CarePoint<small>CLINIC PORTAL</small></span></NavLink>
      <div className="sidebar-label">{admin ? "ADMINISTRATION" : "PATIENT PORTAL"}</div>
      <nav className="side-links">{links.map(([label, path, Icon]) => <NavLink end key={path} to={path}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="sidebar-bottom">
        <div className="user-mini"><span className="avatar">{(user?.name || "U").slice(0,1).toUpperCase()}</span><span><b>{user?.name}</b><small>{admin ? "Administrator" : "Patient account"}</small></span></div>
        <button className="side-logout" onClick={handleLogout}><LogOut size={17}/> Sign out</button>
        <NavLink className="back-link" to="/"><ArrowLeft size={15}/> Back to website</NavLink>
      </div>
    </aside>
  );
}
