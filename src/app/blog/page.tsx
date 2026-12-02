import type { Metadata } from "next";
import SpatialCanvas from "@/components/canvas/SpatialCanvas";

export const metadata: Metadata = {
  title: "Journal",
  description: "Technical field notes and essays on WebGL and web architecture.",
};

export default function BlogPage() {
  return <SpatialCanvas initialRoute="/blog" />;
}
