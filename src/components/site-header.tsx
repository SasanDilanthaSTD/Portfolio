import Link from "next/link";
import { Download, Route } from "lucide-react";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  mode?: "landing" | "general" | "story";
  className?: string;
};

export function SiteHeader({ mode = "landing", className }: SiteHeaderProps) {
  return (
    <header className={cn("site-header", className)}>
      <Link className="wordmark" href="/" aria-label="Sasan Dilantha, home">
        SD<span>.</span>
      </Link>

      <nav className="primary-nav" aria-label="Primary navigation">
        {mode === "general" ? (
          <>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </>
        ) : (
          <>
            <Link href="/portfolio">General</Link>
            <Link href="/story">TechStory</Link>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </>
        )}
      </nav>

      {mode === "general" ? (
        <a className="resume-link" href={profile.links.cv} download>
          Résumé <Download size={14} />
        </a>
      ) : (
        <Link className="resume-link" href={mode === "story" ? "/portfolio" : "/story"}>
          {mode === "story" ? "General route" : "Open console"} <Route size={14} />
        </Link>
      )}
    </header>
  );
}
