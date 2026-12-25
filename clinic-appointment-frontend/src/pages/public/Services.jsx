import SectionHeading from "../../components/SectionHeading";
import { services } from "../../data/clinicData";
import { Link } from "react-router-dom";
import { ArrowRight, Stethoscope, HeartPulse, Baby, Smile, Eye, Activity } from "lucide-react";
const iconMap = { Stethoscope, HeartPulse, Baby, Smile, Eye, Activity };
export default function Services() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">OUR SERVICES</span><h1>Support for your <span>wellbeing.</span></h1><p>Explore our range of clinic services and find the care that fits your needs.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="CLINIC SERVICES" title="How we can help" description="Choose a service to learn more and request an appointment."/><div className="service-grid">{services.map((s,i)=>{const Icon=iconMap[s.icon]||Stethoscope;return <article className="service-card" key={s.id}><span className={`service-icon service-${i}`}><Icon/></span><h3>{s.name}</h3><p>{s.description}</p><span className="service-duration">Typical duration: {s.duration}</span><Link className="text-link" to="/book-appointment">Book this service <ArrowRight size={15}/></Link></article>})}</div></div></section></>;
}
