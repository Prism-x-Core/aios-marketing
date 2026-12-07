import type { Metadata } from "next";
import { ProductExperience } from "@/components/product/ProductExperience";

export const metadata: Metadata = {
  title: "Product — Dynamic Island & Mission Control Hub",
  description:
    "Explore AIOS's dual-surface architecture: an always-on-top Dynamic Island HUD and a local-first Mission Control Hub.",
};

export default function ProductPage() {
  return <ProductExperience />;
}
