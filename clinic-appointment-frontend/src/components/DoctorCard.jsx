import { CalendarDays, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  return <article className="doctor-card"><div className={`doctor-avatar avatar-${doctor.color || "blue"}`}>{doctor.initials || doctor.name.split(" ").filter(Boolean).slice(-2).map(p => p[0]).join("")}</div><div className="doctor-info"><span className="doctor-specialty">{doctor.specialty}</span><h3>{doctor.name}</h3><p>{doctor.experience} experience</p><div className="doctor-availability"><CalendarDays size={15}/>{doctor.availability}</div><Link to="/book-appointment" className="text-link">Book a visit <ArrowUpRight size={15}/></Link></div></article>;
}
