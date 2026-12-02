import type { Metadata } from "next";
import SpatialCanvas from "@/components/canvas/SpatialCanvas";

export const metadata: Metadata = {
  title: "About",
  description: "Background, craft, and engineering focus behind this portfolio.",
};

export default function AboutPage() {
  return <SpatialCanvas initialRoute="/about" />;
}
