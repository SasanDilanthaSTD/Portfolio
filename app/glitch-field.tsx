"use client";

import { useEffect, useRef } from "react";

const glyphs = "01ABCDEFHIKLMNPRSTUVWXYZ+*#<>/=[]:;";
const glyphColorTokens = ["--glyph-dim", "--glyph-mid", "--glyph-bright"];
const horizontalStep = 16;
const verticalStep = 18;

export function GlitchField({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const style = window.getComputedStyle(canvas);
    const colors = glyphColorTokens.map((token) => style.getPropertyValue(token).trim());
    let columns = 0;
    let rows = 0;
    let visible = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function paint(ctx: CanvasRenderingContext2D, index: number) {
      const x = (index % columns) * horizontalStep;
      const y = Math.floor(index / columns) * verticalStep;
      ctx.clearRect(x, y, horizontalStep, verticalStep);
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.fillText(glyphs.charAt(Math.floor(Math.random() * glyphs.length)), x + 2, y + 13);
    }

    function resize() {
      if (!canvas || !context) return;
      const { clientWidth: width, clientHeight: height } = canvas;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.font = '11px ui-monospace, "Courier New", monospace';

      columns = Math.ceil(width / horizontalStep);
      rows = Math.ceil(height / verticalStep);
      for (let index = 0; index < columns * rows; index++) paint(context, index);
    }

    resize();
    const sizing = new ResizeObserver(resize);
    sizing.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibility.observe(canvas);

    const interval = window.setInterval(() => {
      if (!visible || document.hidden || reducedMotion.matches) return;
      const cells = columns * rows;
      const updates = Math.ceil(cells * 0.035);
      for (let index = 0; index < updates; index++) {
        paint(context, Math.floor(Math.random() * cells));
      }
    }, 110);

    return () => {
      sizing.disconnect();
      visibility.disconnect();
      window.clearInterval(interval);
    };
  }, [active]);

  return <canvas className="glitch-canvas" ref={canvasRef} aria-hidden="true" />;
}
