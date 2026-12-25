"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Gift, Heart, ImagePlus, Sparkles } from "lucide-react";
import { toast } from "sonner";

const themes = [
  { id: "lavender", name: "Lavender dream", color: "#a98acb", bg: "#f3edf9" },
  { id: "sunset", name: "Golden hour", color: "#c88b69", bg: "#fbf0e8" },
  { id: "garden", name: "Soft garden", color: "#789b83", bg: "#edf4ee" },
];

export default function CreatePage() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("May this next chapter be your most beautiful one yet. Here's to more laughter, more love, and everything you've been wishing for.");
  const [theme, setTheme] = useState("lavender");
  const [created, setCreated] = useState(false);
  const selectedTheme = useMemo(() => themes.find((item) => item.id === theme) ?? themes[0], [theme]);
  const slug = (name.trim() || "your-celebration").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  function createCelebration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !from.trim() || !date) {
      toast.error("Add the celebrant's name, your name, and the date.");
      return;
    }
    setCreated(true);
    toast.success("Your preview is ready!");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/celebration/${slug}`);
      toast.success("Preview link copied!");
    } catch {
      toast.error("Copy isn't available in this browser.");
    }
  }

  return (
    <main className="builder-page">
      <header className="builder-header">
        <Link href="/" className="brand"><span className="brand-mark"><Gift size={20}/></span><span>giftc<span className="brand-dot">.</span></span></Link>
        <span className="builder-step"><span>01</span> YOUR CELEBRATION</span>
        <Link href="/" className="builder-exit"><ArrowLeft size={15}/> Back home</Link>
      </header>
      <div className="builder-wrap">
        <div className="builder-intro"><div className="section-kicker">A LITTLE SOMETHING SPECIAL</div><h1>Let's make their<br/><em>day unforgettable.</em></h1><p>Start with the little details. You can always make it more personal later.</p></div>
        <div className="builder-grid">
          <form className="builder-form" onSubmit={createCelebration}>
            <section className="builder-section"><div className="builder-section-title"><span>01</span><div><h2>The birthday star</h2><p>Who are we celebrating?</p></div></div>
              <label className="field-label">Their name<input value={name} onChange={(e)=>setName(e.target.value)} placeholder="e.g. Jasmine" maxLength={50}/></label>
              <label className="field-label">Your name<input value={from} onChange={(e)=>setFrom(e.target.value)} placeholder="e.g. Ama" maxLength={50}/></label>
              <label className="field-label">Celebration date<input type="date" value={date} onChange={(e)=>setDate(e.target.value)}/></label>
            </section>
            <section className="builder-section"><div className="builder-section-title"><span>02</span><div><h2>Choose a feeling</h2><p>Pick a colour story for their page.</p></div></div>
              <div className="theme-choices">{themes.map((item)=><button type="button" key={item.id} onClick={()=>setTheme(item.id)} className={theme===item.id?"theme-choice selected":"theme-choice"}><span style={{background:item.bg}}><i style={{background:item.color}}/></span><strong>{item.name}</strong>{theme===item.id&&<Check size={15}/>}</button>)}</div>
            </section>
            <section className="builder-section"><div className="builder-section-title"><span>03</span><div><h2>Say something lovely</h2><p>A few words they'll want to keep.</p></div></div>
              <label className="field-label">Your birthday message<textarea rows={5} maxLength={500} value={message} onChange={(e)=>setMessage(e.target.value)} /></label><div className="field-hint">{message.length}/500 characters</div>
            </section>
            <button className="button button-primary button-large builder-submit" type="submit">Create my celebration <ArrowRight size={17}/></button>
            <p className="builder-disclaimer">This creates a local preview. Account saving and public sharing will be connected with the backend.</p>
          </form>
          <aside className="builder-preview"><div className="preview-label"><Sparkles size={14}/> LIVE PREVIEW <span>Updates as you type</span></div><div className="builder-preview-card" style={{background:selectedTheme.bg}}><div className="builder-preview-top">A DAY ALL ABOUT YOU <span>✳</span></div><div className="builder-preview-art" style={{background:`linear-gradient(140deg,${selectedTheme.color}, #e9c8c1)`}}><div className="builder-preview-initial">{(name.trim()[0]||"J").toUpperCase()}</div><span>THE BIRTHDAY STAR</span></div><div className="builder-preview-body"><small>A LITTLE CELEBRATION FOR</small><h2>{name.trim() ? name + "'s day" : "Someone special's day"}</h2><p>{message || "A little note for someone who means the world."}</p><div className="builder-preview-from">WITH LOVE, {from.trim() ? from.toUpperCase() : "YOUR PEOPLE"} ♡</div></div></div><div className="preview-tip"><ImagePlus size={17}/><span><strong>Make it even more personal</strong>Photo uploads and music will be available in the next builder update.</span></div></aside>
        </div>
        {created&&<div className="created-panel"><div className="created-icon"><Heart size={21} fill="currentColor"/></div><div><strong>Your celebration preview is ready, {from}!</strong><p>We've prepared {name}'s page preview. Your details are not saved to an account yet.</p></div><button className="button button-ghost" onClick={copyLink}><Copy size={15}/> Copy preview URL</button></div>}
      </div>
    </main>
  );
}