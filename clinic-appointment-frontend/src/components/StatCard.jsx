export default function StatCard({ icon: Icon, label, value, note }) {
  return <div className="stat-card"><span className="stat-icon"><Icon size={20}/></span><div><p>{label}</p><strong>{value}</strong><small>{note}</small></div></div>;
}
