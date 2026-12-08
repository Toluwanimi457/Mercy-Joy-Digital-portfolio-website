import { Database, Globe, Mail, Sparkles, Workflow } from "lucide-react";
import type { Service } from "@/lib/configuration/services";
import { photos } from "@/lib/configuration/images";
import { Photo } from "@/components/shared/Photo";

/**
 * Editorial photo composition for each service. Every service uses a
 * different arrangement so the five sections never look identical.
 * Photos: Unsplash License (see lib/configuration/images.ts).
 */
export function ServiceVisual({ kind, tone = "light" }: { kind: Service["visual"]; tone?: "light" | "dark" }) {
  const frame = tone === "dark" ? "border-charcoal" : "border-ivory";

  switch (kind) {
    // 01 — Website: large landscape photo with a smaller overlapping detail shot
    case "browser":
      return (
        <div className="relative pb-[14%] pr-[10%]">
          <div className="relative aspect-[4/3] overflow-hidden shadow-mockup">
            <Photo photo={photos.webPrimary} sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div className={`absolute bottom-0 right-0 aspect-[4/3] w-[42%] overflow-hidden border-[6px] ${frame} shadow-mockup`}>
            <Photo photo={photos.webSecondary} sizes="(min-width: 1024px) 22vw, 42vw" />
          </div>
          <span aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-gold" />
        </div>
      );

    // 02 — SEO: photo with offset secondary image and a label chip
    case "search":
      return (
        <div className="relative pl-[12%] pt-[12%]">
          <div className="relative aspect-[5/4] overflow-hidden shadow-mockup">
            <Photo photo={photos.seoPrimary} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div className={`absolute left-0 top-0 aspect-square w-[34%] overflow-hidden border-[6px] ${frame} shadow-mockup`}>
            <Photo photo={photos.seoSecondary} sizes="(min-width: 1024px) 16vw, 34vw" />
          </div>
          <span className="absolute -bottom-4 right-4 rounded-full bg-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal shadow-lg">
            Audit · Optimize · Report
          </span>
        </div>
      );

    // 03 — Google Business Profile: tall storefront portrait with a small landscape inset
    case "profile":
      return (
        <div className="relative mx-auto max-w-md pb-[10%] pl-[8%]">
          <div className="relative aspect-[4/5] overflow-hidden shadow-mockup">
            <Photo photo={photos.gbpPrimary} sizes="(min-width: 1024px) 30vw, 90vw" />
          </div>
          <div className={`absolute bottom-0 left-0 aspect-[4/3] w-[55%] overflow-hidden border-[6px] ${frame} shadow-mockup`}>
            <Photo photo={photos.gbpSecondary} sizes="(min-width: 1024px) 18vw, 50vw" />
          </div>
        </div>
      );

    // 04 — AI & Automation: wide photo with an overlaid workflow card
    case "flow": {
      const steps = [
        { I: Globe, label: "Website enquiry" },
        { I: Sparkles, label: "AI summary" },
        { I: Database, label: "CRM record" },
        { I: Mail, label: "Team follow-up" },
      ];
      return (
        <div className="relative">
          <div className="relative aspect-[16/11] overflow-hidden shadow-mockup">
            <Photo photo={photos.aiPrimary} sizes="(min-width: 1024px) 45vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-charcoal/85 p-4 text-ivory backdrop-blur-sm md:bottom-6 md:left-6 md:right-auto md:w-[62%]">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              <Workflow className="h-3.5 w-3.5" /> Connected workflow
            </p>
            <ol className="grid grid-cols-2 gap-2 text-xs">
              {steps.map(({ I, label }, i) => (
                <li key={label} className="flex items-center gap-2">
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${i === 1 ? "bg-gold text-charcoal" : "bg-white/10"}`}>
                    <I className="h-3 w-3" />
                  </span>
                  {label}
                </li>
              ))}
            </ol>
          </div>
        </div>
      );
    }

    // 05 — Stock images & video: three-photo editorial grid with licence line
    case "gallery":
      return (
        <div>
          <div className="grid grid-cols-5 grid-rows-2 gap-3" style={{ aspectRatio: "1 / 0.8" }}>
            <div className="relative col-span-3 row-span-2 overflow-hidden">
              <Photo photo={photos.stockPrimary} sizes="(min-width: 1024px) 30vw, 60vw" />
            </div>
            <div className="relative col-span-2 overflow-hidden">
              <Photo photo={photos.stockSecondary} sizes="(min-width: 1024px) 20vw, 40vw" />
            </div>
            <div className="relative col-span-2 overflow-hidden">
              <Photo photo={photos.stockVideo} sizes="(min-width: 1024px) 20vw, 40vw" />
            </div>
          </div>
          <div className={`mt-3 flex items-center justify-between border-t pt-3 text-[10px] font-semibold uppercase tracking-[0.2em] ${tone === "dark" ? "border-ivory/20 text-ivory/60" : "border-burgundy/15 text-charcoal/50"}`}>
            <span>Licence: commercial use</span>
            <span>Releases: checked</span>
          </div>
        </div>
      );
  }
}
