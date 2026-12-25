import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ThemesGallery } from "@/components/ThemesGallery";
import { LINKS } from "@/data/project";

export const metadata: Metadata = {
  title: "Themes — create-base-backend",
  description:
    "Explore modern Light and Dark UI theme palettes and preview them live across the create-base-backend site.",
};

async function getLatestNpmVersion(): Promise<string> {
  try {
    const res = await fetch(
      "https://registry.npmjs.org/@aditya3012singh/create-base-backend/latest",
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return LINKS.fallbackVersion;
    const data = (await res.json()) as { version?: string };
    return data.version || LINKS.fallbackVersion;
  } catch {
    return LINKS.fallbackVersion;
  }
}

export default async function ThemesPage() {
  const version = await getLatestNpmVersion();
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar version={version} />
      <ThemesGallery />
    </div>
  );
}
