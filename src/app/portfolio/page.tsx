import type { Metadata } from "next";
import { GeneralPortfolio } from "@/components/general-portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Sasan Dilantha",
  description: "Software engineering, AI/ML, data, cloud, robotics, and AIoT work by Sasan Dilantha.",
};

export default function PortfolioPage() {
  return <GeneralPortfolio />;
}
