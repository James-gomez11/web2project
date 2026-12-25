import { useAppData } from "../../context/AppDataContext";
import SectionHeading from "../../components/SectionHeading";
import DoctorCard from "../../components/DoctorCard";
export default function Doctors() {
  const { doctors } = useAppData();
  return <><section className="page-hero"><div className="container"><span className="eyebrow">OUR HEALTHCARE TEAM</span><h1>Meet the people behind <span>your care.</span></h1><p>Browse our sample doctor directory and choose a professional for your visit.</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="OUR DOCTORS" title="Dedicated to helping you feel better"/><div className="doctor-grid">{doctors.map(d=><DoctorCard key={d.id} doctor={d}/>)}</div></div></section></>;
}
