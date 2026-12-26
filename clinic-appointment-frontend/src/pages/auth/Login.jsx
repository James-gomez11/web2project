import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, LockKeyhole } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const {login}=useAuth(); const navigate=useNavigate();
  async function submit(e){e.preventDefault();setLoading(true);setError("");try{const user=await login(email,password);navigate(user.role==="admin"?"/admin":"/dashboard");}catch(err){setError(err.message);}finally{setLoading(false);}}
  return <section className="auth-section"><div className="auth-card"><Link to="/" className="brand auth-brand"><span className="brand-icon"><Activity/></span><span>CarePoint<small>CLINIC & WELLNESS</small></span></Link><span className="eyebrow">WELCOME BACK</span><h1>Sign in to your account</h1><p className="muted">Access your appointments and manage your care.</p>{error&&<div className="alert error">{error}</div>}<form onSubmit={submit} className="stack-form"><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required/></label><button disabled={loading} className="button button-primary button-full">{loading?"Signing in...":"Sign in"} <LockKeyhole size={16}/></button></form><div className="demo-note"><b>Demo access</b><span>User: user@carepoint.test</span><span>Admin: admin@carepoint.test</span><small>Any password works in this frontend demo.</small></div><p className="auth-switch">Don't have an account? <Link to="/register">Create an account</Link></p></div></section>;
}
