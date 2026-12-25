import { useAuth } from "../../context/AuthContext";
import { UserRound, Mail, ShieldCheck } from "lucide-react";
export default function Profile() {
  const {user}=useAuth();
  return <div className="page-content narrow-content"><div className="dashboard-heading"><div><span className="eyebrow">ACCOUNT SETTINGS</span><h1>My profile</h1><p>Your account information.</p></div></div><div className="profile-card"><div className="profile-avatar">{user.name.slice(0,1).toUpperCase()}</div><h2>{user.name}</h2><p className="muted">{user.email}</p><div className="profile-detail"><UserRound/> <span><small>Full name</small><b>{user.name}</b></span></div><div className="profile-detail"><Mail/> <span><small>Email address</small><b>{user.email}</b></span></div><div className="profile-detail"><ShieldCheck/> <span><small>Account role</small><b>Patient / User</b></span></div><div className="form-note">Profile editing can be connected to your backend API as a future enhancement.</div></div></div>;
}
