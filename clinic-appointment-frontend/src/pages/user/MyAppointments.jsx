import { useAuth } from "../../context/AuthContext";
import { useAppData } from "../../context/AppDataContext";
import { CalendarDays, XCircle } from "lucide-react";

export default function MyAppointments() {
  const {user}=useAuth(); const {appointments,updateAppointment}=useAppData();
  const mine=appointments.filter(a=>a.email===user.email);
  return <div className="page-content"><div className="dashboard-heading"><div><span className="eyebrow">YOUR BOOKINGS</span><h1>My appointments</h1><p>Review and manage your appointment requests.</p></div></div><div className="content-card"><div className="card-heading"><div><h2>Appointment list</h2><p>{mine.length} appointment(s) found</p></div></div>{mine.length?<div className="table-wrap"><table><thead><tr><th>Service / Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Action</th></tr></thead><tbody>{mine.map(a=><tr key={a.id}><td><b>{a.service}</b><small>{a.doctor}</small></td><td>{a.date}</td><td>{a.time}</td><td><span className={`status status-${a.status.toLowerCase()}`}>{a.status}</span></td><td>{a.status!=="Cancelled"&&<button className="icon-button danger-text" title="Cancel appointment" onClick={()=>updateAppointment(a.id,{status:"Cancelled"})}><XCircle size={18}/></button>}</td></tr>)}</tbody></table></div>:<div className="empty-state"><CalendarDays/><h3>No bookings found</h3><p>Book an appointment to see it here.</p></div>}</div></div>;
}
