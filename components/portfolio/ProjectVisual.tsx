import Image from "next/image";
import type { Project } from "@/lib/configuration/portfolio";
import { BrowserFrame, DashboardSketch, GridSketch, PhoneFrame, PhoneSketch, SiteSketch } from "@/components/shared/Mockups";

/** Shows a real screenshot when supplied; otherwise an illustrative mockup in the project palette. */
export function ProjectVisual({ project, index = 0 }: { project: Project; index?: number }) {
  const { palette, mockup } = project;

  if (project.image) {
    return (
      <BrowserFrame url={project.liveUrl?.replace(/^https?:\/\//, "") || "project preview"}>
        <Image src={project.image} alt={`${project.title} — screenshot`} width={1600} height={1000} className="h-auto w-full" />
      </BrowserFrame>
    );
  }

  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden p-[8%]" style={{ background: palette.bg }}>
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25"
        style={{ border: `1px solid ${palette.accent}` }}
      />
      {mockup === "phone" ? (
        <div className="flex w-full items-end justify-center gap-[6%]">
          <PhoneFrame className="w-[34%] translate-y-4">
            <PhoneSketch palette={{ ...palette, bg: "#ffffff" }} />
          </PhoneFrame>
          <PhoneFrame className="w-[30%] -translate-y-2 opacity-95">
            <PhoneSketch palette={{ bg: palette.accent, accent: palette.bg, ink: palette.ink === "#F8F4EF" ? "#252126" : "#ffffff" }} />
          </PhoneFrame>
        </div>
      ) : (
        <BrowserFrame className="w-full" dark={palette.bg === "#252126" || palette.bg === "#1F2A2E" || palette.bg === "#3F1F33"}>
          {mockup === "dashboard" ? (
            <DashboardSketch palette={{ ...palette, bg: "#ffffff" }} />
          ) : mockup === "grid" ? (
            <GridSketch palette={{ ...palette, bg: "#ffffff" }} />
          ) : (
            <SiteSketch palette={{ ...palette, bg: "#ffffff" }} variant={index} />
          )}
        </BrowserFrame>
      )}
    </div>
  );
}
