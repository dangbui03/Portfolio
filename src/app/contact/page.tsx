import type { Metadata } from "next";
import SpatialCanvas from "@/components/canvas/SpatialCanvas";

export const metadata: Metadata = {
  title: "Contact",
  description: "Direct correspondence and project inquiry details.",
};

export default function ContactPage() {
  return <SpatialCanvas initialRoute="/contact" />;
}
