"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  TerminalSquare,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { motion, useReducedMotion } from "motion/react";
import { SiteHeader } from "@/components/site-header";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/spline-scene";
import { experience, leadership, profile, projects, recognition, skillGroups, stats } from "@/data/portfolio";

const sectionReveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

export function GeneralPortfolio() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    <main className="general-shell">
      <a className="skip-link" href="#about">Skip to portfolio</a>
      <SiteHeader mode="general" />

      <section className="general-hero" aria-labelledby="general-title">
        <Spotlight />
        <div className="general-hero__copy">
          <motion.div className="availability" initial={initial} animate="visible" variants={sectionReveal} transition={{ duration: 0.5 }}>
            <span /> Open to meaningful engineering work
          </motion.div>
          <motion.p className="eyebrow" initial={initial} animate="visible" variants={sectionReveal} transition={{ duration: 0.6, delay: 0.06 }}>
            Computer Science graduate · Sri Lanka
          </motion.p>
          <motion.h1 id="general-title" initial={initial} animate="visible" variants={sectionReveal} transition={{ duration: 0.7, delay: 0.12 }}>
            I build intelligent systems for the <em>real world.</em>
          </motion.h1>
          <motion.p className="hero-summary" initial={initial} animate="visible" variants={sectionReveal} transition={{ duration: 0.7, delay: 0.18 }}>
            {profile.extendedSummary}
          </motion.p>
          <motion.div className="hero-actions" initial={initial} animate="visible" variants={sectionReveal} transition={{ duration: 0.7, delay: 0.24 }}>
            <a className="button button--primary" href="#projects">Explore selected work <ArrowUpRight size={17} /></a>
            <a className="button button--ghost" href={profile.links.email}>Start a conversation <Mail size={17} /></a>
          </motion.div>
        </div>

        <motion.div className="general-hero__visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }}>
          <SplineScene scene="/assets/robot.splinecode" />
          <div className="scene-vignette" aria-hidden="true" />
          <div className="odin-dialogue odin-dialogue--general">
            <span>ODIN // GENERAL ROUTE</span>
            <p>Scroll when you’re ready. I’ve arranged the signal and removed the noise.</p>
          </div>
          <p className="scene-hint"><span /> Odin responds to your cursor</p>
        </motion.div>
      </section>

      <section className="stats-strip" aria-label="Profile highlights">
        {stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
      </section>

      <motion.section id="about" className="content-section about-section" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={sectionReveal}>
        <SectionHeading index="01" eyebrow="About" title="Engineering across the boundaries." />
        <div className="about-grid">
          <div className="about-copy">
            <p className="section-lead">{profile.summary}</p>
            <p>
              My work moves between product engineering and applied intelligence. I’m most useful when a problem needs the whole path: data in, models and services in the middle, and a clear experience at the edge.
            </p>
            <div className="profile-facts">
              <span><MapPin size={15} /> {profile.location}</span>
              <span><BriefcaseBusiness size={15} /> Production engineer since 2025</span>
            </div>
          </div>
          <div className="education-stack">
            <article className="education-card education-card--primary">
              <GraduationCap size={22} />
              <div><span>{profile.education.period}</span><h3>{profile.education.degree}</h3><p>{profile.education.university}</p></div>
              <div className="education-result"><BadgeCheck size={15} /> {profile.education.result} · GPA {profile.education.gpa}</div>
            </article>
            <article className="education-card">
              <Code2 size={21} />
              <div><span>{profile.diploma.period}</span><h3>{profile.diploma.degree}</h3><p>{profile.diploma.university}</p></div>
            </article>
          </div>
        </div>
      </motion.section>

      <motion.section id="experience" className="content-section" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={sectionReveal}>
        <SectionHeading index="02" eyebrow="Experience" title="Systems shipped. Workflows improved." />
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item" key={item.company}>
              <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="timeline-meta"><p>{item.period}</p><span>{item.location}</span></div>
              <div className="timeline-content">
                <p className="eyebrow">{item.company}</p>
                <h3>{item.role}</h3>
                <p>{item.summary}</p>
                <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section id="projects" className="content-section" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sectionReveal}>
        <SectionHeading index="03" eyebrow="Selected projects" title="From field data to working products." />
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card__top"><span>{project.index}</span><p>{project.type}</p></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</div>
              <div className="project-links">
                {project.link ? <a href={project.link} target="_blank" rel="noreferrer">View project <ExternalLink size={15} /></a> : <span>Commercial work · private</span>}
                {project.secondaryLink && <a href={project.secondaryLink} target="_blank" rel="noreferrer">Second link <ArrowUpRight size={15} /></a>}
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section id="skills" className="content-section" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sectionReveal}>
        <SectionHeading index="04" eyebrow="Capabilities" title="A stack organized around outcomes." />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <span>0{index + 1}</span><h3>{group.title}</h3><p>{group.description}</p>
              <div className="tag-list tag-list--large">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="signals-grid">
          <div><p className="eyebrow">Recognition</p>{recognition.map((item) => <span key={item}>{item}</span>)}</div>
          <div><p className="eyebrow">Leadership & community</p>{leadership.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </motion.section>

      <section id="contact" className="contact-section">
        <div>
          <p className="eyebrow">05 · Get in touch</p>
          <h2>Have a hard problem that needs a practical build?</h2>
          <p>I’m open to software engineering, AI/ML, data, cloud, and intelligent automation opportunities.</p>
        </div>
        <div className="contact-actions">
          <a className="button button--primary" href={profile.links.email}>Email Sasan <Mail size={17} /></a>
          <a className="icon-link" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn size={18} /></a>
          <a className="icon-link" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub size={18} /></a>
          <a className="icon-link" href={profile.links.cv} download aria-label="Download résumé"><Download size={18} /></a>
        </div>
      </section>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Sasan Dilantha</p>
        <Link href="/story"><TerminalSquare size={15} /> Switch to TechStory</Link>
      </footer>
    </main>
  );
}

function SectionHeading({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) {
  return (
    <div className="section-heading">
      <p><span>{index}</span> {eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

