import { useAppData } from "../../context/AppDataContext";
import { Users } from "lucide-react";
export default function ManageUsers() {
  const {appointments}=useAppData();
  const users=[...new Map(appointments.map(a=>[a.email,{name:a.patient,email:a.email}])).values()];
  return <div className="page-content"><div className="dashboard-heading"><div><span className="eyebrow">USER DIRECTORY</span><h1>Manage users</h1><p>View patients who have submitted appointment requests.</p></div></div><div className="content-card"><div className="card-heading"><div><h2>Patients</h2><p>{users.length} patient(s) in demo data</p></div></div><div className="table-wrap"><table><thead><tr><th>Patient name</th><th>Email address</th><th>Role</th></tr></thead><tbody>{users.map(u=><tr key={u.email}><td><b>{u.name}</b></td><td>{u.email}</td><td><span className="status status-confirmed">User</span></td></tr>)}</tbody></table></div>{!users.length&&<div className="empty-state"><Users/><h3>No patient records</h3><p>Patient records will appear after appointments are submitted.</p></div>}</div><p className="muted small-note">This demo list is derived from appointment records. Connect it to a protected users API for full user management.</p></div>;
}
