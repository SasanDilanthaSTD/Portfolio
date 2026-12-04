"use client";
import { type FormEvent, type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Check, Download, ExternalLink, Mail, ArrowRight, Command, Plus } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { callOdin } from "@/components/odin-companion";
import { destinations, experience, leadership, profile, projects, recognition, skillGroups, type StoryDestination } from "@/data/portfolio";
type ActiveDestination = StoryDestination | "map";
type LogEntry = {command: string; output: string};

export function TechStory(){
 const router=useRouter();
 const [destination,setDestination]=useState<ActiveDestination>("map");
 const [input,setInput]=useState("");
 const [history,setHistory]=useState<LogEntry[]>([{command:"hello",output:"Welcome to TechStory. Choose a chapter or type a command."}]);
 const commands=useRef<string[]>([]);
 const historyIndex=useRef(0);
 const panel=useRef<HTMLDivElement>(null);
 function executeCommand(raw:string){
  const command=raw.trim().toLowerCase().replace(/\s+/g," ");
  if(!command)return;
  commands.current.push(command);historyIndex.current=commands.current.length;
  let output="";
  if(command==="clear"){setHistory([]);setInput("");return;}
  if(["home","exit"].includes(command)){router.push("/");return;}
  if(["general","portfolio"].includes(command)){router.push("/portfolio");return;}
  if(["odin","play","fetch","dance","follow","park"].includes(command)){
   callOdin(command==="fetch"?"fetch":command==="dance"?"dance":command==="follow"?"follow":command==="park"?"park":"hello");
   output="Odin is on it. Use the companion controls or press Esc to park him.";
  }else if(["help","map","ls","destinations"].includes(command)){setDestination("map");output="Six chapters. Your order. Try: travel projects, travel about, or play.";}
  else if(["whoami","status"].includes(command)){output=`${profile.name} / ${profile.role} / ${profile.location}`;}
  else{
   const name=command.replace(/^(travel|cd|open|go|download)\s+/,"").replace(/^to\s+/,"");
   const match=destinations.find(item=>item.id===(name==="project"?"projects":name==="skill"?"skills":name));
   if(match){setDestination(match.id);output=`${match.label} opened. ${match.description}`;if(match.id==="cv"&&command.startsWith("download")){const link=document.createElement("a");link.href=profile.links.cv;link.download="Sasan_Dilantha_CV.pdf";link.click();}}
   else output=`No command called “${command}”. Try help, travel projects, or play.`;
  }
  setHistory(items=>[...items.slice(-19),{command,output}]);setInput("");panel.current?.scrollTo({top:0,behavior:"instant"});
 }
 function onKeyDown(event:KeyboardEvent<HTMLInputElement>){
  event.stopPropagation();
  if(event.key==="Tab"&&!event.shiftKey&&input.trim()){const match=[...destinations.map(item=>item.command),"help","clear","home","play","fetch","dance","follow","park"].find(item=>item.startsWith(input.toLowerCase()));if(match&&match!==input){event.preventDefault();setInput(match);}}
  if(event.key==="ArrowUp"){event.preventDefault();historyIndex.current=Math.max(0,historyIndex.current-1);setInput(commands.current[historyIndex.current]??"");}
  if(event.key==="ArrowDown"){event.preventDefault();historyIndex.current=Math.min(commands.current.length,historyIndex.current+1);setInput(commands.current[historyIndex.current]??"");}
 }
 function submit(event:FormEvent){event.preventDefault();executeCommand(input);}
 return <main className="story-shell"><a className="skip-link" href="#odin-command">Skip to command input</a><SiteHeader mode="story"/>
  <div className="playground-heading"><div><span className="mini-label">TECHSTORY / AN INTERACTIVE FIELD GUIDE</span><h1>Follow the <span>signal.</span></h1></div><button className="plain-button" onClick={()=>callOdin("hello")}>Need a sidekick? <ArrowUpRight size={17}/></button></div>
  <section className="explorer"><aside className="explorer-nav"><div className="explorer-label"><Command size={17}/><span>EXPLORER</span></div><button className={destination==="map"?"is-active":""} onClick={()=>executeCommand("map")}><Plus size={14}/><span>Overview</span><span>00</span></button>{destinations.map((item,index)=><button className={destination===item.id?"is-active":""} key={item.id} onClick={()=>executeCommand(item.id==="cv"?"open cv":item.command)} data-testid={`chapter-${item.id}`}><span className="nav-dot"/><span>{item.label}</span><span>0{index+1}</span></button>)}<div className="explorer-foot"><span className="status-dot"/>LOCAL SESSION<br/><span>No wrong turns here.</span></div></aside>
  <div className="explorer-main"><div className="explorer-breadcrumb"><span>sasan / portfolio / <strong>{destination}</strong></span><span>READ. EXPLORE. REPEAT.</span></div><div className="story-panel" ref={panel} key={destination}><StoryPanel destination={destination} executeCommand={executeCommand}/></div><div className="command-console"><div className="console-output" aria-live="polite">{history.at(-1)?.output??"Console cleared. Ready when you are."}</div><form onSubmit={submit}><label htmlFor="odin-command"><Command size={17}/><span className="sr-only">Enter a TechStory command</span></label><input id="odin-command" value={input} onChange={event=>setInput(event.target.value)} onKeyDown={onKeyDown} placeholder="Try ‘travel projects’ or ‘play’" autoComplete="off" spellCheck={false}/><button type="submit" aria-label="Run command">Run <ArrowRight size={16}/></button></form><div className="console-hints"><span><kbd>Tab</kbd> autocomplete <kbd>↑</kbd> history</span><details><summary>Session log ({history.length})</summary><div>{history.map((entry,index)=><p key={index}><strong>› {entry.command}</strong>{entry.output}</p>)}</div></details></div></div></div></section>
 </main>;
}
function StoryPanel({ destination, executeCommand }: { destination: ActiveDestination; executeCommand: (command: string) => void }) {
  if (destination === "map") {
    return (
      <div className="destination-map">
        <div className="story-panel__heading"><p>TECHSTORY / ROUTE MAP</p><h2>Choose a destination.</h2><span>Click a command or type it into Odin’s console. Tab completes a partial command; ↑ repeats the previous one.</span></div>
        <div className="destination-grid">
          {destinations.map((item, index) => (
            <button key={item.id} onClick={() => executeCommand(item.command)} data-testid={`destination-${item.id}`}>
              <span>0{index + 1}</span><div><strong>{item.label}</strong><p>{item.description}</p><code>{item.command}</code></div><ArrowUpRight size={17} />
            </button>
          ))}
        </div>
        <div className="story-shortcuts"><span><kbd>help</kbd> route map</span><span><kbd>clear</kbd> clear log</span><span><kbd>general</kbd> switch route</span><span><kbd>home</kbd> exit journey</span></div>
      </div>
    );
  }

  if (destination === "about") {
    return (
      <StoryChapter overline="ORIGIN / ABOUT" title="Software that connects intelligence to the real world.">
        <div className="story-about">
          <p className="story-lead">{profile.extendedSummary}</p>
          <div className="story-fact-grid">
            <div><span>Degree</span><strong>{profile.education.degree}</strong><p>{profile.education.university}</p></div>
            <div><span>Result</span><strong>{profile.education.result}</strong><p>GPA {profile.education.gpa} · {profile.education.period}</p></div>
            <div><span>Core signal</span><strong>Builder across layers</strong><p>AI, data, backend, cloud, robotics, and interfaces.</p></div>
          </div>
          <div className="story-two-column"><div><p className="eyebrow">Recognition</p>{recognition.map((item) => <span key={item}><Check size={14} /> {item}</span>)}</div><div><p className="eyebrow">Leadership</p>{leadership.slice(0, 3).map((item) => <span key={item}><Check size={14} /> {item}</span>)}</div></div>
        </div>
      </StoryChapter>
    );
  }

  if (destination === "experience") {
    return (
      <StoryChapter overline="FIELD LOG / EXPERIENCE" title="Production pressure turned into useful systems.">
        <div className="story-timeline">
          {experience.map((item) => <article key={item.company}><span>{item.period}</span><h2>{item.role}</h2><p className="story-company">{item.company} · {item.location}</p><p>{item.summary}</p><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></article>)}
        </div>
      </StoryChapter>
    );
  }

  if (destination === "projects") {
    return (
      <StoryChapter overline="BUILD ARCHIVE / PROJECTS" title="Six systems. Six different edges of engineering.">
        <div className="story-projects">
          {projects.map((project) => <article key={project.id}><div><span>{project.index}</span><p>{project.type}</p></div><h2>{project.title}</h2><p>{project.description}</p><div className="tag-list">{project.stack.slice(0, 5).map((tool) => <span key={tool}>{tool}</span>)}</div>{project.link ? <a href={project.link} target="_blank" rel="noreferrer">Open repository <ExternalLink size={14} /></a> : <span className="private-label">Production work · private</span>}</article>)}
        </div>
      </StoryChapter>
    );
  }

  if (destination === "skills") {
    return (
      <StoryChapter overline="SYSTEMS MAP / SKILLS" title="Capabilities mapped by the job they do.">
        <div className="story-skills">
          {skillGroups.map((group, index) => <article key={group.title}><span>0{index + 1}</span><div><h2>{group.title}</h2><p>{group.description}</p><div className="tag-list tag-list--large">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div></article>)}
        </div>
      </StoryChapter>
    );
  }

  if (destination === "contact") {
    return (
      <StoryChapter overline="COMMS DECK / CONTACT" title="Let’s build the next useful system.">
        <div className="story-contact">
          <p>I’m open to conversations about software engineering, applied AI, data platforms, cloud systems, robotics, and AIoT.</p>
          <a className="story-contact__primary" href={profile.links.email}><Mail size={19} /><span><small>Direct channel</small>{profile.email}</span><ArrowUpRight size={18} /></a>
          <div><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14} /></a><a href={profile.links.github} target="_blank" rel="noreferrer">GitHub / main <ExternalLink size={14} /></a><a href={profile.links.githubLearning} target="_blank" rel="noreferrer">GitHub / lab <ExternalLink size={14} /></a></div>
        </div>
      </StoryChapter>
    );
  }

  return (
    <StoryChapter overline="CARGO BAY / RÉSUMÉ" title="The current graduate résumé is ready.">
      <div className="story-cv">
        <div className="story-cv__document"><span>SD</span><div><small>Curriculum Vitae · 2026</small><h2>{profile.name}</h2><p>{profile.role}</p></div></div>
        <p>This résumé covers current full-stack experience, AI and data systems, cloud delivery, research, projects, certifications, awards, and leadership.</p>
        <div><a className="button button--primary" href={profile.links.cv} download>Download PDF <Download size={17} /></a><a className="button button--ghost" href={profile.links.cv} target="_blank" rel="noreferrer">Open in browser <ArrowUpRight size={17} /></a></div>
      </div>
    </StoryChapter>
  );
}

function StoryChapter({ overline, title, children }: { overline: string; title: string; children: ReactNode }) {
  return <div className="story-chapter"><div className="story-panel__heading"><p>{overline}</p><h2>{title}</h2></div>{children}</div>;
}
