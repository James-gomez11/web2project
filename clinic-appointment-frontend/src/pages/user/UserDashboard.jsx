import { Link } from "react-router-dom";
import { CalendarDays, Clock3, CheckCircle2, Plus, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAppData } from "../../context/AppDataContext";
import StatCard from "../../components/StatCard";

export default function UserDashboard() {
  const {user}=useAuth(); const {appointments}=useAppData();
  const mine=appointments.filter(a=>a.email===user.email); const upcoming=mine.filter(a=>a.status!=="Cancelled");
  return <div className="page-content"><div className="dashboard-heading"><div><span className="eyebrow">PATIENT PORTAL</span><h1>Welcome back, {user.name.split(" ")[0]}.</h1><p>Here's an overview of your clinic activity.</p></div><Link className="button button-primary" to="/book-appointment"><Plus size={17}/> Book appointment</Link></div><div className="stats-grid"><StatCard icon={CalendarDays} label="Total appointments" value={mine.length} note="Your bookings"/><StatCard icon={Clock3} label="Upcoming visits" value={upcoming.length} note="Not cancelled"/><StatCard icon={CheckCircle2} label="Confirmed" value={mine.filter(a=>a.status==="Confirmed").length} note="Ready for your visit"/></div><div className="content-card"><div className="card-heading"><div><h2>Your appointments</h2><p>Keep track of your upcoming clinic visits.</p></div><Link className="text-link" to="/my-appointments">View all <ArrowRight size={15}/></Link></div><AppointmentTable rows={mine.slice(0,5)}/></div></div>;
}

function AppointmentTable({rows}) {
  return rows.length ? <div className="table-wrap"><table><thead><tr><th>Service / Doctor</th><th>Date</th><th>Time</th><th>Status</th></tr></thead><tbody>{rows.map(a=><tr key={a.id}><td><b>{a.service}</b><small>{a.doctor}</small></td><td>{a.date}</td><td>{a.time}</td><td><span className={`status status-${a.status.toLowerCase()}`}>{a.status}</span></td></tr>)}</tbody></table></div> : <div className="empty-state"><CalendarDays/><h3>No appointments yet</h3><p>Your bookings will appear here.</p><Link to="/book-appointment" className="button button-primary">Book your first appointment</Link></div>;
}
