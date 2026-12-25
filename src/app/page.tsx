"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cake,
  Check,
  ChevronDown,
  CirclePlay,
  Gift,
  Heart,
  Menu,
  MessageCircle,
  Music2,
  Palette,
  PartyPopper,
  Sparkles,
  Star,
  WandSparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

const features = [
  {
    icon: Palette,
    title: "Make it yours",
    description: "Pick a beautiful theme, add favourite photos, and write a message that feels like you.",
    number: "01",
  },
  {
    icon: MessageCircle,
    title: "Bring everyone together",
    description: "Friends and family can leave heartfelt wishes, memories, and little notes on one page.",
    number: "02",
  },
  {
    icon: Gift,
    title: "Make their day",
    description: "Add thoughtful gift ideas and turn a simple birthday link into a lovely surprise.",
    number: "03",
  },
];

const wishes = [
  { initials: "AM", name: "Ama Mensah", time: "2 hours ago", message: "Wishing you a year full of soft moments, big wins and all the happiness you deserve. Keep shining! 💜", color: "lilac" },
  { initials: "KJ", name: "Kojo James", time: "Yesterday", message: "More life, more laughter and more adventures! So grateful to have you in my corner. Have the best day! 🎉", color: "peach" },
  { initials: "EL", name: "Esi L.", time: "Yesterday", message: "May every wish you make today find its way back to you. Sending you the biggest hug! ✨", color: "mint" },
];

const giftIdeas = [
  { emoji: "🌷", title: "A little bouquet", detail: "For a little colour" },
  { emoji: "🍰", title: "Something sweet", detail: "Because it's their day" },
  { emoji: "🎧", title: "A shared playlist", detail: "Songs that mean something" },
];

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wish, setWish] = useState("");
  const [sender, setSender] = useState("");
  const [wishesList, setWishesList] = useState(wishes);
  const [showAllWishes, setShowAllWishes] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  function submitWish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sender.trim() || !wish.trim()) {
      toast.error("Add your name and a birthday wish first.");
      return;
    }
    setWishesList((current) => [
      { initials: sender.trim().slice(0, 2).toUpperCase(), name: sender.trim(), time: "Just now", message: wish.trim(), color: "lilac" },
      ...current,
    ]);
    setWish("");
    setSender("");
    toast.success("Your birthday wish has been added!");
  }

  function createPage() {
    setShowCreate(true);
    toast("Your celebration starts here", { description: "The page builder is coming in the next release." });
  }

  return (
    <main>
      <div className="announcement">
        <Sparkles size={14} />
        <span>A little page. A lot of love.</span>
        <span className="announcement-divider">·</span>
        <span>Meet the new way to celebrate</span>
        <ArrowUpRight size={13} />
      </div>

      <header className="site-header">
        <a className="brand" href="#" aria-label="GIFTC home">
          <span className="brand-mark"><Gift size={21} strokeWidth={2.2} /></span>
          <span>giftc<span className="brand-dot">.</span></span>
        </a>
        <nav className={mobileOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How it works</a>
          <a href="#features" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#birthday-preview" onClick={() => setMobileOpen(false)}>Explore a page</a>
        </nav>
        <div className="header-actions">
          <button className="button button-ghost sign-in" onClick={() => toast("Accounts are coming soon.")}>Log in</button>
          <button className="button button-primary header-cta" onClick={createPage}>Create your page <ArrowUpRight size={16} /></button>
        </div>
        <button className="mobile-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE ART OF CELEBRATING <Sparkles size={13} /></div>
          <h1>Make their day<br />feel <span className="serif-accent">like magic.</span></h1>
          <p className="hero-description">Some people make life special. Give them a little space on the internet that makes them feel just as loved.</p>
          <div className="hero-actions">
            <button className="button button-primary button-large" onClick={createPage}>Create a birthday page <ArrowRight size={17} /></button>
            <a className="watch-link" href="#birthday-preview"><span className="play-icon"><CirclePlay size={19} /></span> See a live example</a>
          </div>
          <div className="social-proof">
            <div className="avatar-stack"><span>AM</span><span>KJ</span><span>EL</span><span>+</span></div>
            <div><div className="proof-stars">★★★★★</div><p>Made for the people who mean everything.</p></div>
          </div>
        </div>

        <div className="hero-art" aria-label="A preview of a personalised birthday celebration page">
          <div className="art-glow" />
          <div className="floating-note note-top"><Sparkles size={14} /> made with love</div>
          <div className="floating-note note-bottom"><Heart size={14} fill="currentColor" /> 24 lovely wishes</div>
          <div className="birthday-card">
            <div className="card-topline"><span> A DAY ALL ABOUT YOU </span><span>✳</span></div>
            <div className="birthday-photo">
              <div className="photo-sun" />
              <div className="photo-orb orb-one" />
              <div className="photo-orb orb-two" />
              <div className="photo-person"><span>J</span></div>
              <div className="photo-caption">the birthday star</div>
            </div>
            <div className="birthday-card-content">
              <div className="mini-label">A LITTLE CELEBRATION FOR</div>
              <h2>Jasmine<span>’</span>s day<span className="title-sparkle">✳</span></h2>
              <p>Another trip around the sun.<br />And the world is better with you in it.</p>
              <div className="card-countdown">
                <div><strong>02</strong><small>DAYS</small></div><i>:</i>
                <div><strong>14</strong><small>HRS</small></div><i>:</i>
                <div><strong>36</strong><small>MINS</small></div>
              </div>
              <div className="card-footer"><span>WITH LOVE, YOUR PEOPLE</span><span>♡</span></div>
            </div>
          </div>
          <div className="confetti confetti-one">✳</div><div className="confetti confetti-two">✦</div><div className="confetti confetti-three">✧</div>
        </div>
      </section>

      <div className="ticker" aria-label="Celebrate every kind of moment">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span className="ticker-group" key={index}>
              <span>Birthdays</span><Sparkles /><span>Anniversaries</span><Heart /><span>Little wins</span><Star /><span>Big milestones</span><PartyPopper /><span>Just because</span><Sparkles />
            </span>
          ))}
        </div>
      </div>

      <section className="intro-section section-shell" id="how-it-works">
        <div className="section-kicker">A NEW KIND OF PRESENT</div>
        <div className="intro-grid">
          <h2>Not just another<br />birthday <span className="serif-accent">message.</span></h2>
          <div className="intro-copy"><p>Think of it as a digital scrapbook, a surprise party, and a group hug — all wrapped into one beautiful link.</p><a href="#features" className="text-link">Get to know GIFTC <ArrowDown size={15} /></a></div>
        </div>
      </section>

      <section className="features-section section-shell" id="features">
        <div className="features-heading"><div><div className="section-kicker">THOUGHTFUL BY DESIGN</div><h2>Little details.<br /><span className="serif-accent">Big feelings.</span></h2></div><p>Everything you need to turn “happy birthday” into something they’ll want to keep.</p></div>
        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return <article className="feature-card" key={feature.number}><div className="feature-card-top"><span>{feature.number}</span><Icon size={21} /></div><h3>{feature.title}</h3><p>{feature.description}</p><span className="feature-arrow"><ArrowUpRight size={18} /></span></article>;
          })}
        </div>
      </section>

      <section className="preview-section section-shell" id="birthday-preview">
        <div className="preview-heading"><div className="section-kicker">A LITTLE SNEAK PEEK</div><h2>Imagine opening <span className="serif-accent">this.</span></h2><p>One link, filled with all the people and little things that make a birthday feel special.</p></div>
        <div className="preview-layout">
          <div className="preview-main-card">
            <div className="preview-banner"><span>✳ A DAY MADE FOR YOU ✳</span><div className="banner-decoration">✦</div></div>
            <div className="preview-profile"><div className="profile-portrait"><span>J</span><i>✳</i></div><div><span className="mini-label">TODAY WE CELEBRATE</span><h3>Happy birthday, Jasmine!</h3><p>You're someone's favourite reason to smile.</p></div></div>
            <div className="preview-message"><span className="quote-mark">“</span><p>May this next chapter be your most beautiful one yet. Here's to more laughter, more love, and everything you've been wishing for.</p><span className="message-signature">With all my love ♡</span></div>
            <div className="preview-stats"><div><Heart size={16} /><strong>24</strong><span>WISHES</span></div><div><Gift size={16} /><strong>08</strong><span>SURPRISES</span></div><div><Music2 size={16} /><strong>01</strong><span>PLAYLIST</span></div></div>
          </div>
          <div className="preview-side">
            <div className="wishes-panel"><div className="panel-heading"><div><span className="mini-label">A WHOLE LOT OF LOVE</span><h3>Birthday wishes <Heart size={16} fill="currentColor" /></h3></div><span className="wish-count">{wishesList.length.toString().padStart(2, "0")}</span></div>
              <div className="wish-list">{wishesList.slice(0, showAllWishes ? undefined : 2).map((item, index) => <article className="wish-item" key={item.name + index}><div className={"wish-avatar " + item.color}>{item.initials}</div><div><div className="wish-meta"><strong>{item.name}</strong><span>{item.time}</span></div><p>{item.message}</p></div></article>)}</div>
              <button className="view-wishes" onClick={() => setShowAllWishes(!showAllWishes)}>{showAllWishes ? "Show less" : "Read all wishes"} <ArrowRight size={15} /></button>
            </div>
            <div className="leave-wish-panel"><div className="leave-wish-heading"><MessageCircle size={18} /><strong>Leave a little love</strong></div><form onSubmit={submitWish}><input aria-label="Your name" placeholder="Your name" value={sender} onChange={(e) => setSender(e.target.value)} maxLength={40} /><textarea aria-label="Your birthday message" placeholder="Write something lovely..." value={wish} onChange={(e) => setWish(e.target.value)} maxLength={300} rows={3} /><div className="form-footer"><span>{wish.length}/300</span><button type="submit" aria-label="Send birthday wish"><ArrowUpRight size={18} /></button></div></form></div>
          </div>
        </div>
      </section>

      <section className="gift-section section-shell">
        <div className="gift-copy"><div className="section-kicker">THE CHERRY ON TOP</div><h2>A little something<br />to make them <span className="serif-accent">smile.</span></h2><p>Sometimes the sweetest gifts aren't things. They're the thought behind them. Add a few ideas to make their day even brighter.</p><button className="button button-dark" onClick={createPage}>Make a page of your own <ArrowUpRight size={16} /></button></div>
        <div className="gift-ideas">{giftIdeas.map((gift, index) => <div className="gift-idea" key={gift.title}><div className={"gift-emoji gift-emoji-" + index}>{gift.emoji}</div><div><strong>{gift.title}</strong><span>{gift.detail}</span></div><ArrowUpRight size={17} /></div>)}<div className="gift-note"><Sparkles size={15} /> The best gifts come from the heart.</div></div>
      </section>

      <section className="closing-section">
        <div className="closing-sparkle sparkle-left">✳</div><div className="closing-sparkle sparkle-right">✧</div>
        <div className="section-kicker">YOUR PEOPLE. YOUR MOMENT. YOUR PAGE.</div>
        <h2>Make a little <span className="serif-accent">magic.</span></h2>
        <p>The next birthday worth celebrating is just around the corner.</p>
        <button className="button button-primary button-large" onClick={createPage}>Create your free page <ArrowRight size={17} /></button>
        <span className="closing-footnote"><Check size={13} /> No design skills needed. Just a little love.</span>
      </section>

      <footer className="site-footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><Gift size={19} /></span><span>giftc<span className="brand-dot">.</span></span></a><span>Made for moments that matter. <Heart size={13} fill="currentColor" /></span><div><a href="#how-it-works">About</a><a href="#features">Features</a><a href="mailto:hello@giftc.app">Say hello</a></div><small>© {new Date().getFullYear()} GIFTC. Made with love.</small></footer>

      {showCreate && <div className="modal-backdrop" role="presentation" onClick={() => setShowCreate(false)}><section className="create-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setShowCreate(false)} aria-label="Close"><X size={19} /></button><div className="modal-icon"><WandSparkles size={24} /></div><span className="section-kicker">LET'S MAKE SOMETHING LOVELY</span><h2 id="modal-title">Your celebration<br /><span className="serif-accent">starts here.</span></h2><p>The GIFTC page creator is the next thing we're building. Soon you'll be able to choose a theme, add photos, and invite everyone to leave a wish.</p><button className="button button-primary button-large" onClick={() => { setShowCreate(false); toast.success("Thanks for your excitement!"); }}>Can't wait <Heart size={16} /></button></section></div>}
    </main>
  );
}