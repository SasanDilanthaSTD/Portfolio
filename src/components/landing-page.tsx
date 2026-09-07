"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, TerminalSquare } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SiteHeader } from "@/components/site-header";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/spline-scene";
import { profile } from "@/data/portfolio";

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

const odinMessages = {
  default: "Welcome aboard. I’m Odin, Sasan’s guide. Pick your route and I’ll handle the navigation.",
  general: "A clean, familiar route through the work. You’ll still find me along the way.",
  story: "Good choice. We’ll use a command deck to travel through every chapter.",
};

export function LandingPage() {
  const reduceMotion = useReducedMotion();
  const [activeRoute, setActiveRoute] = useState<keyof typeof odinMessages>("default");
  const initial = reduceMotion ? false : "hidden";

  return (
    <main className="landing-shell">
      <a className="skip-link" href="#journey-options">Skip to journey options</a>
      <SiteHeader />

      <section id="top" className="hero hero--portal" aria-labelledby="hero-title">
        <Spotlight />
        <div className="hero-copy">
          <motion.div className="availability" initial={initial} animate="visible" variants={reveal} transition={{ duration: 0.6 }}>
            <span /> Graduate · Building in production
          </motion.div>
          <motion.p className="eyebrow" initial={initial} animate="visible" variants={reveal} transition={{ duration: 0.7, delay: 0.08 }}>
            Sasan Dilantha · {profile.role}
          </motion.p>
          <motion.h1 id="hero-title" initial={initial} animate="visible" variants={reveal} transition={{ duration: 0.75, delay: 0.16 }}>
            Every project is a place. <em>Choose how you arrive.</em>
          </motion.h1>
          <motion.p className="hero-summary" initial={initial} animate="visible" variants={reveal} transition={{ duration: 0.75, delay: 0.24 }}>
            Explore the work of a Computer Science graduate engineering intelligent products across software, AI, data, cloud, and connected devices.
          </motion.p>

          <motion.div id="journey-options" className="journey-options" initial={initial} animate="visible" variants={reveal} transition={{ duration: 0.75, delay: 0.32 }}>
            <Link
              className="journey-card"
              href="/portfolio"
              onMouseEnter={() => setActiveRoute("general")}
              onMouseLeave={() => setActiveRoute("default")}
              onFocus={() => setActiveRoute("general")}
              data-testid="general-route"
            >
              <span className="journey-card__icon"><Compass size={18} /></span>
              <span><strong>General experience</strong><small>Browse with familiar sections</small></span>
              <ArrowRight size={17} />
            </Link>
            <Link
              className="journey-card journey-card--accent"
              href="/story"
              onMouseEnter={() => setActiveRoute("story")}
              onMouseLeave={() => setActiveRoute("default")}
              onFocus={() => setActiveRoute("story")}
              data-testid="story-route"
            >
              <span className="journey-card__icon"><TerminalSquare size={18} /></span>
              <span><strong>TechStory journey</strong><small>Pilot the interactive command deck</small></span>
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>

        <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.975 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.1 }}>
          <div className="scene-frame">
            <SplineScene scene="/assets/robot.splinecode" />
            <div className="scene-vignette" aria-hidden="true" />
            <motion.div
              className="odin-dialogue"
              key={activeRoute}
              initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
            >
              <span>ODIN // NAVIGATOR</span>
              <p>{odinMessages[activeRoute]}</p>
            </motion.div>
            <p className="scene-hint"><span /> Move your cursor to meet Odin</p>
          </div>
        </motion.div>

        <div className="hero-meta" aria-label="Current focus">
          <p><span>Now</span> Agentic AI · scalable software · AIoT</p>
          <p className="hero-meta__route">ROUTE SELECT / 00</p>
        </div>
      </section>
    </main>
  );
}
