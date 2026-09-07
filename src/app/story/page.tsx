import type { Metadata } from "next";
import { TechStory } from "@/components/tech-story";

export const metadata: Metadata = {
  title: "TechStory | Sasan Dilantha",
  description: "An interactive command-line journey through Sasan Dilantha’s engineering story.",
};

export default function StoryPage() {
  return <TechStory />;
}
