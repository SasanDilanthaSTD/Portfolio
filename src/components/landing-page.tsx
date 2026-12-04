"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Command, MoveUpRight, Play, Plus } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { callOdin } from "@/components/odin-companion";
import { profile, projects } from "@/data/portfolio";

export function LandingPage() {
  const [active, setActive] = useState(0);
  return <main className="landing-shell">
    <a className="skip-link" href="#explore">Skip to experiences</a>
    <SiteHeader />
    <section className="launch-hero" aria-labelledby="hero-title">
      <div className="hero-kicker"><span className="status-dot" /> ENGINEER BY TRADE. EXPLORER BY DEFAULT.<span className="hero-coordinate">6.9271° N / 79.8612° E</span></div>
      <h1 id="hero-title">A little human.<br /><span>A lot of</span><br /><span className="hero-last">possibility<em>.</em></span></h1>
      <div className="launch-bottom"><p>I’m Sasan. I turn complex problems into intelligent software—connecting AI, data, and the world outside your screen.</p><div><Link className="primary-button" href="/portfolio">Explore my work <ArrowUpRight size={18} /></Link><button className="plain-button" onClick={() => callOdin("hello")}><Play size={14} /> Meet my sidekick</button></div></div>
      <div className="hero-baseline"><span>SOFTWARE ENGINEER + AI BUILDER</span><a href="#explore">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>SRI LANKA → EVERYWHERE</span></div>
    </section>
    <section className="entry-section" id="explore" aria-labelledby="entry-title">
      <div className="section-label"><span>01 / CHOOSE YOUR EXPERIENCE</span><Plus size={16} /></div>
      <div className="entry-heading"><h2 id="entry-title">There’s more than<br />one way <span>in.</span></h2><p>The same work. Two completely different ways to discover it. Follow your curiosity.</p></div>
      <div className="experience-doors"><Link href="/portfolio" className="experience-door" data-testid="general-route"><span className="door-number">01</span><div><span className="mini-label">FOR THE BIG PICTURE</span><h3>The portfolio.</h3><p>Selected work. Real experience. The whole story.</p></div><MoveUpRight size={36} strokeWidth={1} /></Link><Link href="/story" className="experience-door experience-door--blue" data-testid="story-route"><span className="door-number"><Command size={32} strokeWidth={1} /></span><div><span className="mini-label">FOR THE CURIOUS MIND</span><h3>The playground.</h3><p>A command line, six chapters, and your own way through.</p></div><MoveUpRight size={36} strokeWidth={1} /></Link></div>
    </section>
    <section className="selected-section" aria-labelledby="selected-title">
      <div className="section-label"><span>02 / SELECTED TRANSMISSIONS</span><span>2024 — NOW</span></div>
      <div className="selected-heading"><h2 id="selected-title">Built to leave<br /><span>an impact.</span></h2><Link className="text-link" href="/portfolio#projects">View all six projects <ArrowUpRight size={17} /></Link></div>
      <div className="project-showcase"><div className="project-selector" role="tablist" aria-label="Featured projects">{projects.slice(0,3).map((project,index) => <button key={project.id} role="tab" aria-selected={active===index} tabIndex={active===index ? 0 : -1} onKeyDown={(event) => { const direction = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 0; if (direction || event.key === "Home" || event.key === "End") { event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + direction + 3) % 3; setActive(next); document.getElementById(`feature-tab-${next}`)?.focus(); } }} aria-controls="featured-project" id={`feature-tab-${index}`} onClick={() => setActive(index)}><span>{project.index}</span><strong>{project.title}</strong><ArrowUpRight size={19} /></button>)}</div><article id="featured-project" role="tabpanel" aria-labelledby={`feature-tab-${active}`} className="featured-description"><span className="mini-label">{projects[active].type}</span><h3>{projects[active].title}</h3><p>{projects[active].description}</p><div className="tag-list">{projects[active].stack.map(tool=><span key={tool}>{tool}</span>)}</div><Link className="text-link" href={`/portfolio#${projects[active].id}`}>Explore the project <ArrowUpRight size={17} /></Link></article></div>
    </section>
    <section className="play-invite"><span className="mini-label">A SMALL BREAK FROM SERIOUS THINGS</span><h2>Good software has<br /><span>a little personality.</span></h2><p>Odin isn’t part of the furniture. Drag him around, play fetch, or let him follow your curiosity.</p><div><button className="primary-button" onClick={()=>callOdin("fetch")}>Play with Odin <CircleIcon /></button><button className="plain-button" onClick={()=>callOdin("follow")}>Take him for a walk <ArrowUpRight size={16}/></button></div></section>
    <footer className="site-footer"><Link href="/" className="footer-name">SASAN<br />DILANTHA<span>.</span></Link><div><a href={profile.links.email}>Let’s build something worth making <ArrowUpRight size={18}/></a><p>© {new Date().getFullYear()} / Built with curiosity.</p></div></footer>
  </main>;
}
function CircleIcon(){return <Play size={15}/>;}
