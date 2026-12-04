"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import type { Application } from "@splinetool/runtime";
import { usePathname, useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight, Bot, CircleDot, Hand, Heart, MousePointer2, Music2, Pause, X } from "lucide-react";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });
type Action = "hello" | "follow" | "fetch" | "dance" | "park" | "hide";
export function callOdin(action: Action = "hello") {
  window.dispatchEvent(new CustomEvent("odin-action", { detail: action }));
}
class RobotBoundary extends Component<{children: ReactNode; fallback: ReactNode}, {failed: boolean}> {
  state = {failed: false};
  static getDerivedStateFromError() { return {failed: true}; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function OdinCompanion() {
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [menu, setMenu] = useState(false);
  const [mode, setMode] = useState<Action>("hello");
  const [message, setMessage] = useState("Hey, I’m Odin. Drag me anywhere.");
  const [loaded, setLoaded] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [ball, setBall] = useState<{x: number; y: number} | null>(null);
  const [catches, setCatches] = useState(0);
  const [petted, setPetted] = useState(false);
  const [compact, setCompact] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 100, damping: 24 });
  const springY = useSpring(y, { stiffness: 100, damping: 24 });
  const app = useRef<Application | null>(null);
  const modeRef = useRef<Action>("hello");
  const dimensions = useRef({w: 240, h: 300});
  const dragging = useRef<{x: number; y: number; originX: number; originY: number; moved: boolean} | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const actionRef = useRef<(action: Action) => void>(() => {});
  const fetching = useRef(false);
  const previousPath = useRef(pathname);

  function later(callback: () => void, delay: number) { timers.current.push(setTimeout(callback, delay)); }
  function place(nextX: number, nextY: number) {
    x.set(Math.max(4, Math.min(innerWidth - dimensions.current.w - 4, nextX)));
    y.set(Math.max(88, Math.min(innerHeight - dimensions.current.h - 62, nextY)));
  }
  function park() {
    place(innerWidth - dimensions.current.w - 30, innerHeight - dimensions.current.h - 84);
  }
  function spawnBall() {
    setBall({x: 50 + Math.random() * Math.max(10, innerWidth - 150), y: 140 + Math.random() * Math.max(10, innerHeight - 370)});
  }
  function act(action: Action) {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    fetching.current = false;
    modeRef.current = action;
    setMode(action);
    setBall(null);
    setPetted(false);
    if (action === "hide") { setVisible(false); setMenu(false); app.current?.stop(); return; }
    setVisible(true);
    if (!reducedMotion) app.current?.play();
    if (action === "hello") { setMenu(true); setMessage("A little robot. A lot of curiosity. What shall we do?"); park(); }
    if (action === "follow") { setMenu(false); setMessage("Lead the way. I’m right behind you."); }
    if (action === "fetch") { setMenu(false); setMessage("Tap the blue ball. I’ll catch it."); spawnBall(); }
    if (action === "dance") {
      setMenu(false); setMessage(reducedMotion ? "A quiet little celebration, just for you." : "Compiling some excellent dance moves.");
      later(() => { modeRef.current = "park"; setMode("park"); setMessage("Your move. Or we could look at some projects."); }, 3800);
    }
    if (action === "park") { setMenu(false); setMessage("I’ll be here. Take your time."); park(); app.current?.stop(); }
  }
  useEffect(() => { actionRef.current = act; });

  useEffect(() => {
    const resize = () => {
      const small = innerWidth < 700;
      setCompact(small);
      dimensions.current = small ? {w: 130, h: 180} : {w: 240, h: 300};
      x.set(Math.max(4, Math.min(innerWidth - dimensions.current.w - 24, x.get())));
      y.set(Math.max(88, Math.min(innerHeight - dimensions.current.h - 84, y.get())));
    };
    resize();
    x.set(innerWidth - dimensions.current.w - (innerWidth < 700 ? 12 : 90));
    y.set(Math.max(88, Math.min(innerHeight - dimensions.current.h - 84, innerWidth < 700 ? innerHeight : innerHeight * .43)));
    const pointer = (event: PointerEvent) => {
      if (dragging.current) {
        const drag = dragging.current;
        const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
        x.set(Math.max(4, Math.min(innerWidth - dimensions.current.w - 4, drag.originX + dx)));
        y.set(Math.max(88, Math.min(innerHeight - dimensions.current.h - 62, drag.originY + dy)));
      } else if (modeRef.current === "follow") {
        // Leave the cursor and whatever it is pointing at unobstructed.
        const targetX = event.clientX > innerWidth / 2 ? event.clientX - dimensions.current.w - 48 : event.clientX + 48;
        x.set(Math.max(4, Math.min(innerWidth - dimensions.current.w - 4, targetX)));
        y.set(Math.max(88, Math.min(innerHeight - dimensions.current.h - 62, event.clientY - dimensions.current.h / 2)));
      }
    };
    const action = (event: Event) => actionRef.current((event as CustomEvent<Action>).detail);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") actionRef.current("park"); };
    const focus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.closest(".odin-pet, .companion-dock")) return;
      setMenu(false);
      if (!target.matches("input, textarea, select")) return;
      // Give typing and form controls the whole working area, including the submit button.
      const bounds = (target.closest("form") ?? target).getBoundingClientRect();
      actionRef.current("park");
      x.set(Math.max(4, innerWidth - dimensions.current.w - 24));
      y.set(bounds.top > innerHeight / 2 ? 100 : Math.max(88, innerHeight - dimensions.current.h - 84));
      app.current?.stop();
    };
    const visibility = () => { if (document.hidden || modeRef.current === "park" || modeRef.current === "hide" || matchMedia("(prefers-reduced-motion: reduce)").matches) app.current?.stop(); else app.current?.play(); };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", pointer, {passive: true});
    window.addEventListener("odin-action", action);
    window.addEventListener("keydown", escape);
    document.addEventListener("focusin", focus);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("resize", resize); window.removeEventListener("pointermove", pointer);
      window.removeEventListener("odin-action", action); window.removeEventListener("keydown", escape);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("focusin", focus);
      timers.current.forEach(clearTimeout);
    };
  }, [x, y]);
  useEffect(() => {
    if (loaded) return;
    const timer = setTimeout(() => setUnavailable(true), 25000);
    return () => clearTimeout(timer);
  }, [loaded, attempt]);
  useEffect(() => {
    if (reducedMotion) { app.current?.stop(); }
    else if (modeRef.current !== "park" && modeRef.current !== "hide") app.current?.play();
  }, [reducedMotion]);
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (modeRef.current !== "follow" && modeRef.current !== "hide") actionRef.current("park");
  }, [pathname]);

  function onLoad(instance: Application) {
    app.current = instance;
    instance.setBackgroundColor("rgba(0, 0, 0, 0)");
    instance.setGlobalEvents(false);
    // Keep the scene camera stable; compact screens scale its canvas in CSS.
    instance.setSize(240, 300);
    instance.setZoom(.8);
    setLoaded(true);
    later(() => {
      if (reducedMotion || modeRef.current === "park" || modeRef.current === "hide" || document.hidden) instance.stop();
    }, 250);
  }
  function catchBall() {
    if (!ball || fetching.current) return;
    fetching.current = true;
    place(ball.x - dimensions.current.w / 2, ball.y - dimensions.current.h / 2);
    setMessage("On it!");
    later(() => { setBall(null); setCatches((count) => count + 1); setPetted(true); setMessage("Got it. Another one?"); }, reducedMotion ? 50 : 850);
    later(() => { setPetted(false); fetching.current = false; spawnBall(); }, reducedMotion ? 1200 : 1900);
  }
  const fallback = <button className="odin-fallback" onClick={() => { app.current = null; setLoaded(false); setUnavailable(false); setAttempt((value) => value + 1); }}><Bot size={52} strokeWidth={1} /><span>Wake up Odin</span></button>;
  return <>
    <motion.div className={`odin-pet ${compact ? "is-compact" : ""}`} style={{x: reducedMotion ? x : springX, y: reducedMotion ? y : springY, visibility: visible ? "visible" : "hidden"}} aria-hidden={!visible} inert={!visible} data-mode={mode}>
      <div className="pet-speech" aria-live="polite"><span>ODIN</span>{message}</div>
      <motion.div className="pet-model" animate={mode === "dance" && !reducedMotion ? {rotate: [0,-12,12,-12,12,0], y: [0,-18,0,-18,0]} : {rotate:0,y:0}} transition={{duration: .75, repeat: mode === "dance" && !reducedMotion ? 4 : 0}}>
        {unavailable ? fallback : <RobotBoundary key={attempt} fallback={fallback}><Spline scene="/assets/robot.splinecode" onLoad={onLoad} className={loaded ? "pet-canvas is-ready" : "pet-canvas"} /></RobotBoundary>}
        {!loaded && !unavailable && <span className="pet-loading"><Bot size={28} /> Waking up…</span>}
        {loaded && <button className="pet-touch" aria-label="Pet or drag Odin" title="Drag me anywhere. Click to say hello."
          onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); dragging.current = {x:event.clientX,y:event.clientY,originX:x.get(),originY:y.get(),moved:false}; if(modeRef.current === "follow") { modeRef.current="park"; setMode("park"); } }}
          onPointerUp={(event) => { const wasDragging = dragging.current?.moved; dragging.current=null; event.currentTarget.releasePointerCapture(event.pointerId); if (!wasDragging) {setPetted(true); setMessage("That’s the good stuff. You’re my kind of human."); setMenu(true); later(() => setPetted(false), 1800);} }}
          onPointerCancel={() => {dragging.current=null;}}
          onClick={(event) => { if (event.detail === 0) {setMenu(true); setMessage("Hi there. Pick something for us to do.");} }} />}
        {petted && <span className="pet-heart"><Heart size={28} fill="currentColor" /></span>}
      </motion.div>
      <span className="pet-shadow" aria-hidden="true" />
    </motion.div>
    {ball && visible && <button className="fetch-ball" style={{left:ball.x,top:ball.y}} onClick={catchBall} aria-label="Throw ball for Odin"><CircleDot size={30} /><span>Throw</span></button>}
    <div className="companion-dock">
      {menu && <section className="pet-menu" aria-label="Odin companion controls"><div className="pet-menu-title"><div><strong>A little company?</strong><span>Odin / your curious companion</span></div><button onClick={() => setMenu(false)} aria-label="Close companion controls"><X size={16} /></button></div>
        <div className="pet-actions"><button onClick={() => act("follow")}><MousePointer2 size={18} />Follow me</button><button onClick={() => act("fetch")}><CircleDot size={18} />Play fetch</button><button onClick={() => act("dance")}><Music2 size={18} />Dance</button><button onClick={() => act("park")}><Pause size={18} />Stay here</button></div>
        <button className="pet-guide" onClick={() => {act("park");router.push("/portfolio#projects");}}>Show me the work <ArrowUpRight size={16} /></button>
        <div className="pet-menu-foot"><span>{catches ? `${catches} ${catches === 1 ? "catch" : "catches"}` : "Drag to move · Esc to park"}</span><button onClick={() => act("hide")}>Hide Odin</button></div>
      </section>}
      <button className="companion-toggle" aria-expanded={menu} onClick={() => { if(!visible) act("hello"); else setMenu(!menu); }}><span className="companion-status" /><Bot size={17} /><span>{!visible ? "Bring Odin back" : mode === "fetch" ? `Fetch · ${catches} caught` : "Odin is here"}</span><Hand size={15} /></button>
    </div>
  </>;
}
