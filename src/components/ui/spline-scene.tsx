"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import type { Application } from "@splinetool/runtime";
import { Cpu, Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function SplineScene({ scene, className, zoom = 0.85 }: { scene: string; className?: string; zoom?: number }) {
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const app = useRef<Application | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const inView = useRef(true);

  useEffect(() => {
    if (loaded) return;
    const timer = setTimeout(() => setTimedOut(true), 25000);
    return () => clearTimeout(timer);
  }, [loaded, attempt]);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotion = () => {
      pausedRef.current = media.matches;
      setPaused(media.matches);
      if (media.matches) app.current?.stop();
      else if (!document.hidden && inView.current) app.current?.play();
    };
    const visibility = () => {
      if (document.hidden || pausedRef.current || !inView.current) app.current?.stop();
      else app.current?.play();
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      if (!entry.isIntersecting || pausedRef.current || document.hidden) app.current?.stop();
      else app.current?.play();
    });
    const themeObserver = new MutationObserver(() => {
      app.current?.setBackgroundColor(getComputedStyle(document.documentElement).getPropertyValue("--art").trim());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    if (container.current) observer.observe(container.current);
    media.addEventListener("change", applyMotion);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); themeObserver.disconnect(); media.removeEventListener("change", applyMotion); document.removeEventListener("visibilitychange", visibility); app.current = null; };
  }, []);

  function onLoad(instance: Application) {
    app.current = instance;
    instance.setBackgroundColor(getComputedStyle(document.documentElement).getPropertyValue("--art").trim());
    instance.setZoom(zoom);
    setLoaded(true);
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    pausedRef.current = reduceMotion;
    setPaused(reduceMotion);
    if (reduceMotion || document.hidden || !inView.current) instance.stop();
  }
  function togglePause() {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    if (next) app.current?.stop(); else app.current?.play();
  }
  function retry() { setTimedOut(false); setLoaded(false); setAttempt((value) => value + 1); }
  const fallback = <div className="scene-fallback"><Cpu size={40} strokeWidth={1} /><strong>Odin is taking a moment.</strong><p>You can still explore every part of the portfolio.</p><button onClick={retry}><RotateCcw size={14} /> Try the 3D scene again</button></div>;
  return <div ref={container} className={cn("spline-scene", className)}>
    {!loaded && !timedOut && <div className="scene-loader" role="status"><Cpu size={28} strokeWidth={1} /><span>Waking up Odin…</span></div>}
    {timedOut && !loaded ? fallback : <SceneBoundary key={attempt} fallback={fallback}><Spline scene={scene} onLoad={onLoad} className={cn("scene-canvas", loaded && "is-loaded")} /></SceneBoundary>}
    {loaded && <div className="scene-controls"><span>{paused ? "A moment of stillness" : "Move your cursor. I’m listening."}</span><button onClick={togglePause} aria-label={paused ? "Resume Odin animation" : "Pause Odin animation"} title={paused ? "Resume animation" : "Pause animation"}>{paused ? <Play size={13} /> : <Pause size={13} />}</button></div>}
  </div>;
}
