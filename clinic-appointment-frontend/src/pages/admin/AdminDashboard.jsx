import { Link } from "react-router-dom";
import { CalendarDays, Users, Stethoscope, Clock3, ArrowRight } from "lucide-react";
import { useAppData } from "../../context/AppDataContext";
import StatCard from "../../components/StatCard";

export default function AdminDashboard() {
  const {appointments,doctors}=useAppData();
  return <div className="page-content"><div className="dashboard-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>Clinic overview</h1><p>Monitor appointments and manage clinic resources.</p></div></div><div className="stats-grid"><StatCard icon={CalendarDays} label="Total appointments" value={appointments.length} note="All booking requests"/><StatCard icon={Clock3} label="Pending requests" value={appointments.filter(a=>a.status==="Pending").length} note="Require review"/><StatCard icon={Stethoscope} label="Doctors" value={doctors.length} note="In the directory"/><StatCard icon={Users} label="Patients" value={new Set(appointments.map(a=>a.email)).size} note="With appointments"/></div><div className="content-card"><div className="card-heading"><div><h2>Recent appointments</h2><p>Review incoming booking requests.</p></div><Link to="/admin/appointments" className="text-link">Manage all <ArrowRight size={15}/></Link></div><div className="table-wrap"><table><thead><tr><th>Patient</th><th>Service / Doctor</th><th>Date</th><th>Status</th></tr></thead><tbody>{appointments.slice(0,6).map(a=><tr key={a.id}><td><b>{a.patient}</b><small>{a.email}</small></td><td>{a.service}<small>{a.doctor}</small></td><td>{a.date} · {a.time}</td><td><span className={`status status-${a.status.toLowerCase()}`}>{a.status}</span></td></tr>)}</tbody></table></div></div></div>;
}
