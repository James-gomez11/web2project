import { Activity, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Link to="/" className="brand footer-brand"><span className="brand-icon"><Activity size={21}/></span><span>CarePoint<span className="brand-dot">.</span><small>CLINIC & WELLNESS</small></span></Link><p className="footer-muted">Thoughtful healthcare, closer to you. Book appointments with confidence and focus on what matters most — your health.</p></div>
        <div><h4>Explore</h4><Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/doctors">Our doctors</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Contact</h4><p><MapPin size={16}/> Brikama, The Gambia</p><p><Phone size={16}/> +220 000 0000</p><p><Mail size={16}/> hello@carepoint.example</p><p><Clock size={16}/> Mon – Sat, 8am – 6pm</p></div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} CarePoint Clinic. Demo project for educational use.</div>
    </footer>
  );
}
