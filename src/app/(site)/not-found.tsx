import type { Metadata } from "next";
import { NotFoundView } from "@/components/sections/NotFoundView";

export default function NotFound() {
  return <NotFoundView />;
}

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };
