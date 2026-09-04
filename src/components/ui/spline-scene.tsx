"use client";

import dynamic from "next/dynamic";
import { Component, type ErrorInfo, type ReactNode, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV === "development") console.error("Spline scene failed", error, info);
  }

  render() {
    if (this.state.failed) return <div className="scene-unavailable">3D scene unavailable</div>;
    return this.props.children;
  }
}

export function SplineScene({ scene, className }: { scene: string; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("spline-scene", className)}>
      {!loaded && <div className="scene-loader" role="status"><LoaderCircle size={18} /><span>Loading interactive scene</span></div>}
      <SceneBoundary>
        <Spline scene={scene} onLoad={() => setLoaded(true)} className={cn("scene-canvas", loaded && "is-loaded")} />
      </SceneBoundary>
    </div>
  );
}
