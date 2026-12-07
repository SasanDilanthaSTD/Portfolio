"use client";

import Image from "next/image";
import { useState } from "react";

const logoSource = "/brand/full-emblem-on-light.svg";
const popoverId = "logo-decoder";
const bytes = "01010011 01100001 01110011 01100001 01101110 00100000 01000100 01101001 01101100 01100001 01101110 01110100 01101000 01100001"
  .split(" ")
  .map((bits) => {
    const ascii = Number.parseInt(bits, 2);
    return { bits, ascii, character: String.fromCharCode(ascii) };
  });

const regions = [
  "Upper circle", "Upper circle", "Outer circle", "Outer circle", "Outer circle", "Inward arrow",
  "Triangle · right edge", "Triangle · bottom edge", "Triangle · left edge", "Left ascending arrow",
  "Central ascending arrow", "Right ascending arrow", "Upper curved arrow", "Lower curved arrow",
];

type Shape = { transform?: string } & (
  | { kind: "loop"; cx: string; cy: string; rx: string; ry: string }
  | { kind: "stroke"; d: string }
);

type Geometry = { viewBox: string; groups: Shape[][] };

function readGeometry(source: string): Geometry {
  const svg = new DOMParser().parseFromString(source, "image/svg+xml").documentElement;
  const viewBox = svg.getAttribute("viewBox");
  const groups = [...svg.querySelectorAll("g[data-byte-index]")];

  if (!viewBox || groups.length !== bytes.length) throw new Error("Missing binary logo geometry");

  return {
    viewBox,
    groups: groups.map((group, index) => {
      const { bits } = bytes[index];
      const marks = [...group.children];
      if (group.getAttribute("data-byte-index") !== String(index + 1)
        || group.getAttribute("data-ascii-byte") !== bits
        || marks.map((mark) => mark.getAttribute("data-bit")).join("") !== bits) {
        throw new Error("Binary logo geometry and ASCII sequence differ");
      }

      return marks.map((mark, bitIndex) => {
        const transform = mark.getAttribute("transform") ?? undefined;
        if (bits[bitIndex] === "0" && mark.localName === "ellipse") {
          const [cx, cy, rx, ry] = ["cx", "cy", "rx", "ry"].map((attribute) => mark.getAttribute(attribute));
          if (cx && cy && rx && ry) return { kind: "loop", cx, cy, rx, ry, transform };
        }
        if (bits[bitIndex] === "1" && mark.localName === "path") {
          const d = mark.getAttribute("d");
          if (d) return { kind: "stroke", d, transform };
        }
        throw new Error("Missing binary logo mark");
      });
    }),
  };
}

export function LogoDecoder() {
  const [geometry, setGeometry] = useState<Geometry | "idle" | "loading" | "error">("idle");
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState(() => new Set([0]));
  const { ascii, character } = bytes[active];
  const decoded = bytes.map((byte, index) => revealed.has(index) ? byte.character : "·").join("");

  async function loadGeometry() {
    if (geometry !== "idle" && geometry !== "error") return;

    setGeometry("loading");
    try {
      const response = await fetch(logoSource);
      if (!response.ok) throw new Error("Could not load the binary logo");
      setGeometry(readGeometry(await response.text()));
    } catch {
      setGeometry("error");
    }
  }

  function selectByte(index: number) {
    setActive(index);
    setRevealed((current) => current.has(index) ? current : new Set([...current, index]));
  }

  return (
    <li className="dock-item">
      <button className="dock-tile dock-tile-brand" type="button" aria-label="Decode the binary logo" aria-haspopup="dialog" popoverTarget={popoverId} onClick={loadGeometry}>
        <span className="dock-brand" aria-hidden="true" />
      </button>
      <span className="dock-label dock-label-brand" aria-hidden="true">Decode the logo</span>

      <section className="logo-decoder" id={popoverId} popover="auto" role="dialog" aria-labelledby="logo-decoder-title">
        <header className="decoder-header">
          <div>
            <h2 id="logo-decoder-title">Decode the logo</h2>
            <p>Pick a byte to reveal its character and trace it on the emblem.</p>
          </div>
          <button className="decoder-button decoder-close" type="button" aria-label="Close logo decoder" popoverTarget={popoverId} popoverTargetAction="hide">×</button>
        </header>

        <div className="decoder-body">
          <figure className="decoder-figure">
            <div className="decoder-emblem" role="img" aria-label="Sri Lankan bird emblem with binary geometry">
              <Image className="decoder-emblem-image" src={logoSource} width={971} height={1620} alt="" unoptimized />
              {typeof geometry === "object" && (
                <svg className="decoder-highlight" viewBox={geometry.viewBox} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {geometry.groups[active].map((mark, index) => mark.kind === "loop" ? (
                    <ellipse className="decoder-loop" key={index} cx={mark.cx} cy={mark.cy} rx={mark.rx} ry={mark.ry} transform={mark.transform} />
                  ) : (
                    <path className="decoder-stroke" key={index} d={mark.d} transform={mark.transform} />
                  ))}
                </svg>
              )}
            </div>
            <figcaption className="decoder-legend">
              <span><i className="decoder-loop" />0 loop</span>
              <span><i className="decoder-stroke" />1 stroke</span>
            </figcaption>
          </figure>

          <div className="decoder-controls">
            <div className="decoder-result">
              <span>Decoded name</span>
              <output aria-label="Decoded name">{decoded}</output>
            </div>
            <div className="decoder-bytes" role="group" aria-label="ASCII bytes in reading order">
              {bytes.map(({ bits }, index) => (
                <button className="decoder-button decoder-byte" key={index} type="button" aria-label={`Byte ${index + 1}: ${bits.split("").join(" ")}`} aria-pressed={index === active} data-revealed={revealed.has(index)} onClick={() => selectByte(index)}>
                  {bits}
                </button>
              ))}
            </div>
            <div className="decoder-reading" aria-live="polite">
              <strong>{character === " " ? "Space" : character}</strong>
              <span>ASCII {ascii} · {regions[active]}</span>
            </div>
            {geometry === "error" && <p className="decoder-error" role="status">Emblem highlights are unavailable. Reopen to retry.</p>}
            <div className="decoder-navigation">
              <button className="decoder-button" type="button" disabled={active === 0} onClick={() => selectByte(active - 1)}>Previous</button>
              <span>{active + 1} / {bytes.length}</span>
              <button className="decoder-button" type="button" disabled={active === bytes.length - 1} onClick={() => selectByte(active + 1)}>Next</button>
            </div>
          </div>
        </div>
      </section>
    </li>
  );
}
