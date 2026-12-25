"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Gift, Heart, LockKeyhole, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const [mode, setMode] = useState<"login"|"signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) return toast.error("Enter your email and password.");
    if (mode==="signup" && (!name.trim() || password!==confirm)) return toast.error("Check your name and make sure your passwords match.");
    toast("Authentication is not connected yet", {description:"Your form is ready for the Supabase auth integration."});
  }
  return <main className="auth-page"><div className="auth-aside"><Link href="/" className="brand"><span className="brand-mark"><Gift size={20}/></span><span>giftc<span className="brand-dot">.</span></span></Link><div className="auth-aside-content"><div className="section-kicker">A LITTLE PAGE. A LOT OF LOVE.</div><h1>Keep the moments<br/>that <em>matter.</em></h1><p>Create a little corner of the internet for the people who make life special.</p><div className="auth-quote"><Heart size={17} fill="currentColor"/><span>“The best memories are the ones we make together.”</span></div></div><span className="auth-aside-foot">GIFTC · MADE FOR MOMENTS THAT MATTER</span></div><section className="auth-main"><Link href="/" className="auth-back"><ArrowLeft size={15}/> Back to home</Link><div className="auth-card"><div className="auth-card-icon"><Gift size={23}/></div><div className="section-kicker">{mode==="signup"?"YOUR NEXT CHAPTER STARTS HERE":"WELCOME BACK"}</div><h2>{mode==="signup"?"Create your account":"Good to see you again."}</h2><p>{mode==="signup"?"Save your celebrations and make every moment count.":"Sign in to pick up where the celebrations left off."}</p><div className="auth-tabs"><button className={mode==="signup"?"selected":""} onClick={()=>setMode("signup")}>Create account</button><button className={mode==="login"?"selected":""} onClick={()=>setMode("login")}>Log in</button></div><form onSubmit={submit}>{mode==="signup"&&<label className="field-label">Full name<span className="auth-input"><UserRound size={16}/><input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" autoComplete="name"/></span></label>}<label className="field-label">Email address<span className="auth-input"><Mail size={16}/><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email"/></span></label><label className="field-label">Password<span className="auth-input"><LockKeyhole size={16}/><input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete={mode==="signup"?"new-password":"current-password"}/></span></label>{mode==="signup"&&<label className="field-label">Confirm password<span className="auth-input"><LockKeyhole size={16}/><input type="password" value={confirm} onChange={(e)=>setConfirm(e.target.value)} placeholder="Enter your password again" autoComplete="new-password"/></span></label>}<button className="button button-primary button-large auth-submit" type="submit">{mode==="signup"?"Create my account":"Log in"} <ArrowRight size={16}/></button></form><small className="auth-legal">By continuing, you agree to our Terms of Service and Privacy Policy. Authentication will be enabled when the backend is connected.</small></div></section></main>;
}