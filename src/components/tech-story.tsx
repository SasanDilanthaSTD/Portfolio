"use client";

import { FormEvent, KeyboardEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  CornerDownLeft,
  Download,
  ExternalLink,
  GitBranch,
  Mail,
  Map,
  Maximize2,
  Minus,
  TerminalSquare,
  Wifi,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SiteHeader } from "@/components/site-header";
import { SplineScene } from "@/components/ui/spline-scene";
import {
  destinations,
  experience,
  leadership,
  profile,
  projects,
  recognition,
  skillGroups,
  type StoryDestination,
} from "@/data/portfolio";

type ActiveDestination = StoryDestination | "map";
type LogEntry = { id: number; command?: string; output: string; tone?: "success" | "error" | "muted" };

const odinGuidance: Record<ActiveDestination, string> = {
  map: "Your chart is loaded. Type a travel command or use one of the destination cards.",
  about: "Origin reached. This chapter explains the graduate behind the systems and what drives his work.",
  experience: "Field log open. Here’s where production constraints turned into measurable engineering outcomes.",
  projects: "Build archive unlocked. Each entry connects a real problem to a working technical system.",
  skills: "Systems map online. Read this as connected capability, not a bag of keywords.",
  contact: "Comms deck ready. You can reach Sasan directly or continue through either GitHub profile.",
  cv: "Cargo located. The current graduate résumé is ready to open or download.",
};

const transitionPresets = [
  { x: 42, y: 0, scale: 0.985, filter: "blur(8px)" },
  { x: -42, y: 0, scale: 0.985, filter: "blur(8px)" },
  { x: 0, y: 34, scale: 0.97, filter: "blur(7px)" },
  { x: 0, y: -24, scale: 1.02, filter: "blur(9px)" },
];

export function TechStory() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [destination, setDestination] = useState<ActiveDestination>("map");
  const [input, setInput] = useState("");
  const [transitionIndex, setTransitionIndex] = useState(0);
  const [odinLayout, setOdinLayout] = useState(0);
  const [history, setHistory] = useState<LogEntry[]>([
    { id: 1, output: "Odin Shell 2.5.1 (x86_64-web)\nCopyright (c) 2026 Sasan Dilantha", tone: "muted" },
    { id: 2, command: "odinctl mount portfolio --guest", output: "mount: /story ready · route table: 6 entries", tone: "success" },
    { id: 3, output: "Run `help` to list commands. Tab completes a route; ↑ recalls the last command." },
  ]);
  const commandHistory = useRef<string[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }, [history, reduceMotion]);

  const suggestedCommands = useMemo(() => destinations.map((item) => item.command), []);

  function travel(next: ActiveDestination, command: string, output: string) {
    setDestination(next);
    setTransitionIndex((value) => value + 1);
    setOdinLayout((current) => {
      const candidate = Math.floor(Math.random() * 4);
      return candidate === current ? (candidate + 1) % 4 : candidate;
    });
    setHistory((items) => [...items, { id: Date.now(), command, output, tone: "success" }]);
  }

  function executeCommand(rawCommand: string) {
    const command = rawCommand.trim().toLowerCase().replace(/\s+/g, " ");
    if (!command) return;
    commandHistory.current.push(command);

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    if (["help", "destinations", "map", "ls"].includes(command)) {
      travel("map", command, "Route map restored · choose any travel command below.");
      setInput("");
      return;
    }
    if (["home", "exit", "route home"].includes(command)) {
      router.push("/");
      return;
    }
    if (["general", "route general", "open portfolio"].includes(command)) {
      router.push("/portfolio");
      return;
    }

    const requested = command.replace(/^(travel|cd|open|go)\s+/, "").replace(/^to\s+/, "");
    const normalized = requested === "project" ? "projects" : requested === "skill" ? "skills" : requested;
    const match = destinations.find((item) => item.id === normalized);

    if (match) {
      travel(match.id, command, `${match.label} reached · ${match.description}`);
      if (match.id === "cv" && command.includes("download")) {
        const link = document.createElement("a");
        link.href = profile.links.cv;
        link.download = "Sasan_Dilantha_CV.pdf";
        link.click();
      }
    } else if (command === "whoami" || command === "status") {
      setHistory((items) => [...items, { id: Date.now(), command, output: `${profile.name} · ${profile.role} · ${profile.location}`, tone: "success" }]);
    } else {
      setHistory((items) => [...items, { id: Date.now(), command, output: `Command not found: ${command}. Try ‘help’.`, tone: "error" }]);
    }
    setInput("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    executeCommand(input);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Tab") {
      event.preventDefault();
      const match = [...suggestedCommands, "help", "clear", "home", "general"].find((item) => item.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
    if (event.key === "ArrowUp") {
      const latest = commandHistory.current.at(-1);
      if (latest) setInput(latest);
    }
  }

  const transition = transitionPresets[transitionIndex % transitionPresets.length];

  return (
    <main className="story-shell">
      <SiteHeader mode="story" className="story-header" />
      <section className={`story-stage story-stage--layout-${odinLayout}`}>
        <motion.aside
          className="story-odin"
          animate={reduceMotion ? undefined : { y: [0, odinLayout % 2 ? 8 : -7, 0], rotate: [0, odinLayout % 2 ? 0.35 : -0.35, 0] }}
          transition={{ duration: 5 + odinLayout, repeat: Infinity, ease: "easeInOut" }}
        >
          <SplineScene scene="/assets/robot.splinecode" />
          <div className="story-odin__fade" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.div
              className="odin-dialogue odin-dialogue--story"
              key={`${destination}-${transitionIndex}`}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <span>ODIN // {destination.toUpperCase()}</span>
              <p>{odinGuidance[destination]}</p>
            </motion.div>
          </AnimatePresence>
        </motion.aside>

        <div className="command-deck">
          <div className="terminal-window" aria-label="Odin command deck">
            <div className="terminal-bar">
              <div className="terminal-app" aria-hidden="true"><TerminalSquare size={13} strokeWidth={1.7} /><span>Terminal</span></div>
              <div className="terminal-title">odin@sasan: ~/portfolio/{destination}</div>
              <div className="terminal-window-actions" aria-hidden="true">
                <span><Minus size={13} /></span>
                <span><Maximize2 size={10} /></span>
                <span><X size={13} /></span>
              </div>
            </div>

            <div className="terminal-session-strip" aria-label="Current terminal session">
              <span className="terminal-session-strip__state"><Wifi size={10} /> connected</span>
              <span>profile: visitor</span>
              <span>tty: odin-01</span>
              <span className="terminal-session-strip__secure">local session</span>
            </div>

            <div className="terminal-screen">
              <div className="terminal-log" aria-live="polite">
                {history.slice(-6).map((entry) => (
                  <div className={`terminal-entry terminal-entry--${entry.tone ?? "default"}`} key={entry.id}>
                    {entry.command && (
                      <p className="terminal-command-line">
                        <span className="terminal-command-line__prompt">❯</span>
                        <span>{entry.command}</span>
                      </p>
                    )}
                    <output>{entry.output}</output>
                  </div>
                ))}
                <div ref={logEndRef} />
              </div>

              <form className="terminal-form" onSubmit={onSubmit}>
                <div className="terminal-prompt-context" aria-hidden="true">
                  <span className="terminal-prompt-context__user">odin@sasan</span>
                  <span className="terminal-prompt-context__path">~/portfolio/{destination}</span>
                  <span className="terminal-prompt-context__branch"><GitBranch size={10} /> main</span>
                </div>
                <div className="terminal-input-line">
                  <span className="terminal-input-line__prompt" aria-hidden="true">❯</span>
                  <label className="sr-only" htmlFor="odin-command">Enter a TechStory command</label>
                  <input
                    id="odin-command"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder="travel projects"
                    autoComplete="off"
                    spellCheck={false}
                    data-testid="story-command"
                  />
                  <span className="terminal-enter-hint" aria-hidden="true"><CornerDownLeft size={11} /> enter</span>
                  <button className="sr-only" type="submit">Run command</button>
                </div>
              </form>
            </div>

            <div className="terminal-statusbar" aria-hidden="true">
              <span>odin-zsh</span>
              <span>UTF-8</span>
              <span>Ln 1, Col {Math.max(input.length + 1, 1)}</span>
            </div>
          </div>

          <div className="story-workspace">
            <div className="story-workspace__rail">
              <div><span>Current destination</span><strong>{destination === "map" ? "Route map" : destinations.find((item) => item.id === destination)?.label}</strong></div>
              <button onClick={() => executeCommand("help")}><Map size={15} /> Map</button>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                className="story-panel"
                key={`${destination}-${transitionIndex}`}
                initial={reduceMotion ? false : { opacity: 0, ...transition }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985, filter: "blur(6px)" }}
                transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              >
                <StoryPanel destination={destination} executeCommand={executeCommand} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}

function StoryPanel({ destination, executeCommand }: { destination: ActiveDestination; executeCommand: (command: string) => void }) {
  if (destination === "map") {
    return (
      <div className="destination-map">
        <div className="story-panel__heading"><p>TECHSTORY / ROUTE MAP</p><h1>Choose a destination.</h1><span>Click a command or type it into Odin’s console. Tab completes a partial command; ↑ repeats the previous one.</span></div>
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
  return <div className="story-chapter"><div className="story-panel__heading"><p>{overline}</p><h1>{title}</h1></div>{children}</div>;
}
