"use client";

import { useEffect, useRef, useState } from "react";
import { LogoDecoder } from "./logo-decoder";
import { profile } from "./portfolio";
import { Terminal } from "./terminal";

type DockIconName = "home" | "terminal-2" | "new-section" | "exchange" | "brand-x" | "brand-github" | "brand-linkedin";

function DockIcon({ name }: { name: DockIconName }) {
  return <span className="dock-icon" aria-hidden="true" style={{ maskImage: `url(/dock-icons/${name}.svg)` }} />;
}

function DockLink({ label, icon, href }: { label: string; icon: DockIconName; href: string }) {
  return (
    <li className="dock-item">
      <a className="dock-tile" href={href} target="_blank" rel="noreferrer" aria-label={label}>
        <DockIcon name={icon} />
      </a>
      <span className="dock-label" aria-hidden="true">{label}</span>
    </li>
  );
}

function alignTerminalWithDock(slot: HTMLDivElement, launcher: HTMLButtonElement) {
  const windowBounds = slot.getBoundingClientRect();
  const iconBounds = launcher.getBoundingClientRect();
  if (!windowBounds.width || !windowBounds.height) return;

  const x = iconBounds.left + iconBounds.width / 2 - (windowBounds.left + windowBounds.width / 2);
  slot.style.setProperty("--dock-x", `${x}px`);
  slot.style.setProperty("--dock-y", `${iconBounds.bottom - windowBounds.bottom}px`);
  slot.style.setProperty("--dock-scale-x", String(iconBounds.width / windowBounds.width));
  slot.style.setProperty("--dock-scale-y", String(iconBounds.height / windowBounds.height));
}

export function TerminalDesktop() {
  const [open, setOpen] = useState(false);
  const slotRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    const launcher = launcherRef.current;
    const stage = slot?.parentElement;
    if (!slot || !launcher || !stage) return;

    const align = () => alignTerminalWithDock(slot, launcher);
    align();
    const observer = new ResizeObserver(align);
    observer.observe(stage);
    observer.observe(slot);
    observer.observe(launcher);
    return () => observer.disconnect();
  }, []);

  function setTerminalOpen(nextOpen: boolean, returnFocus = true) {
    const slot = slotRef.current;
    const launcher = launcherRef.current;
    if (slot && launcher) alignTerminalWithDock(slot, launcher);
    if (!nextOpen && returnFocus) launcher?.focus({ preventScroll: true });
    setOpen(nextOpen);
  }

  function goHome() {
    setTerminalOpen(false, false);
  }

  return (
    <main className="terminal-page" data-terminal-open={open}>
      <div className="terminal-stage">
        <div className="desktop-bird" aria-hidden="true" />
        <div className="terminal-slot" ref={slotRef}>
          <div className="terminal-window" id="terminal-window" inert={!open}>
            <Terminal active={open} onHide={() => setTerminalOpen(false)} />
          </div>
        </div>
      </div>

      <nav className="floating-dock" aria-label="Portfolio dock">
        <ul>
          <li className="dock-item">
            <button className="dock-tile" type="button" aria-label="Home" onClick={goHome}>
              <DockIcon name="home" />
            </button>
            <span className="dock-label" aria-hidden="true">Home</span>
          </li>

          <li className="dock-item">
            <button className="dock-tile" type="button" ref={launcherRef} aria-label="Terminal" aria-controls="terminal-window" aria-expanded={open} onClick={() => setTerminalOpen(!open)}>
              <DockIcon name="terminal-2" />
            </button>
            <span className="dock-label" aria-hidden="true">Terminal</span>
          </li>

          <DockLink label="Projects" icon="new-section" href={`${profile.github}?tab=repositories`} />
          <DockLink label="LinkedIn" icon="brand-linkedin" href={profile.linkedin} />

          <LogoDecoder />

          <DockLink label="Activity" icon="exchange" href={`${profile.github}?tab=overview`} />
          <DockLink label="X" icon="brand-x" href={profile.socialX} />
          <DockLink label="GitHub" icon="brand-github" href={profile.github} />
          <DockLink label="GitHub · SasanDilanthaSTD" icon="brand-github" href={profile.githubSecondary} />
        </ul>
      </nav>
    </main>
  );
}
