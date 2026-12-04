"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X, Sun, Moon, Bot } from "lucide-react";
import { profile } from "@/data/portfolio";
import { callOdin } from "@/components/odin-companion";

export function SiteHeader({mode="landing", className=""}:{mode?:"landing"|"general"|"story";className?:string}){
 const [open,setOpen]=useState(false);
 function toggleTheme(){const next=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=next;try{localStorage.setItem("portfolio-theme",next);}catch{/* Continue with an in-memory theme if storage is unavailable. */}}
 return <header className={`site-header ${className}`} onKeyDown={(event)=>{if(event.key==="Escape")setOpen(false);}}>
  <Link href="/" className="wordmark" aria-label="Sasan Dilantha, home">SASAN<span>DILANTHA.</span></Link>
  <nav className={`primary-nav ${open?"is-open":""}`} id="site-navigation" aria-label="Primary navigation"><Link href="/portfolio" aria-current={mode==="general"?"page":undefined} onClick={()=>setOpen(false)}>Work & about<span>01</span></Link><Link href="/story" aria-current={mode==="story"?"page":undefined} onClick={()=>setOpen(false)}>Playground<span>02</span></Link><a href={profile.links.cv} download>Résumé <ArrowUpRight size={12}/></a></nav>
  <div className="header-actions"><button className="icon-button odin-summon" aria-label="Call Odin" onClick={()=>callOdin("hello")}><Bot size={18}/></button><button className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle light and dark theme"><Sun className="sun-icon" size={18}/><Moon className="moon-icon" size={18}/></button><a className="header-contact" href={profile.links.email}>LET’S TALK <ArrowUpRight size={14}/></a><button className="icon-button menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button></div>
 </header>;
}
