"use client";

import { ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { motion, useReducedMotion } from "motion/react";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/spline-scene";

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

export function LandingPage() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    <main className="landing-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Sasan Dilantha, home">SD<span>.</span></a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="https://www.sasan-dilantha.me/#AboutMe">About</a><a href="https://github.com/SasanDilantha" target="_blank" rel="noreferrer">Work</a><a href="mailto:sasandilantha@gmail.com">Contact</a>
        </nav>
        <a className="resume-link" href="https://www.sasan-dilantha.me/CV/Sasan_Dilantha_SE.pdf" target="_blank" rel="noreferrer">Résumé <Download size={14} /></a>
      </header>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <Spotlight />
        <div className="hero-copy">
          <motion.div className="availability" initial={initial} animate="visible" variants={reveal} transition={{ duration: .6 }}><span /> Available for opportunities</motion.div>
          <motion.p className="eyebrow" initial={initial} animate="visible" variants={reveal} transition={{ duration: .7, delay: .08 }}>Computer science undergraduate · Sri Lanka</motion.p>
          <motion.h1 id="hero-title" initial={initial} animate="visible" variants={reveal} transition={{ duration: .75, delay: .16 }}>I build intelligent systems for the <em>real world.</em></motion.h1>
          <motion.p className="hero-summary" initial={initial} animate="visible" variants={reveal} transition={{ duration: .75, delay: .24 }}>I’m Sasan Dilantha, a software engineer and AI/ML developer creating useful products across the web, cloud, and connected devices.</motion.p>
          <motion.div className="hero-actions" initial={initial} animate="visible" variants={reveal} transition={{ duration: .75, delay: .32 }}>
            <a className="button button--primary" href="https://github.com/SasanDilantha" target="_blank" rel="noreferrer">Explore my work <ArrowDownRight size={17} /></a>
            <a className="button button--ghost" href="mailto:sasandilantha@gmail.com">Get in touch <ArrowUpRight size={17} /></a>
          </motion.div>
        </div>

        <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: .975 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .1 }}>
          <div className="scene-frame">
            <SplineScene scene="/assets/robot.splinecode" />
            <div className="scene-vignette" aria-hidden="true" />
            <p className="scene-hint"><span /> Drag to interact</p>
          </div>
        </motion.div>

        <div className="hero-meta" aria-label="Professional profiles">
          <p><span>Focus</span> Full-stack · AI/ML · AIoT</p>
          <div>
            <a href="https://github.com/SasanDilantha" target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub size={17} /></a>
            <a href="https://linkedin.com/in/sasan-dilantha" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn size={16} /></a>
            <a href="mailto:sasandilantha@gmail.com" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
