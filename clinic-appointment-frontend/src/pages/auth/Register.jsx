import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, UserPlus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState("");
  const {register}=useAuth(); const navigate=useNavigate();
  function submit(e){e.preventDefault();try{register(name,email,password);navigate("/dashboard");}catch(err){setError(err.message);}}
  return <section className="auth-section"><div className="auth-card"><Link to="/" className="brand auth-brand"><span className="brand-icon"><Activity/></span><span>CarePoint<small>CLINIC & WELLNESS</small></span></Link><span className="eyebrow">JOIN CAREPOINT</span><h1>Create your account</h1><p className="muted">Register to book and manage clinic appointments.</p>{error&&<div className="alert error">{error}</div>}<form onSubmit={submit} className="stack-form"><label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" required/></label><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label><label>Password<input type="password" minLength="6" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" required/></label><button className="button button-primary button-full">Create account <UserPlus size={16}/></button></form><p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p></div></section>;
}
