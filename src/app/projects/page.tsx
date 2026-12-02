import type { Metadata } from "next";
import SpatialCanvas from "@/components/canvas/SpatialCanvas";

export const metadata: Metadata = {
  title: "Projects",
  description: "Interactive 3D workstation studies and software engineering works.",
};

export default function ProjectsPage() {
  return <SpatialCanvas initialRoute="/projects" />;
}
