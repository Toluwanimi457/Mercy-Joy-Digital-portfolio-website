import { Search, Star, MapPin, Phone, Globe, Clock, Workflow, Database, Mail, Sparkles, Play } from "lucide-react";
import type { Service } from "@/lib/configuration/services";
import { BrowserFrame, PhoneFrame, PhoneSketch, SiteSketch } from "@/components/shared/Mockups";

/**
 * A distinct illustrative composition for each service, so the five
 * services never look identical. All content is abstract — no real
 * brands, clients or results are depicted.
 */
export function ServiceVisual({ kind, tone = "light" }: { kind: Service["visual"]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  switch (kind) {
    case "browser":
      return (
        <div className="relative pb-10 pr-10" aria-hidden="true">
          <BrowserFrame url="yourbusiness.com">
            <SiteSketch palette={{ bg: "#FFFFFF", accent: "#542B45", ink: "#252126" }} />
          </BrowserFrame>
          <PhoneFrame className="absolute -bottom-2 right-0 w-[26%]">
            <PhoneSketch palette={{ bg: "#F8F4EF", accent: "#D3B47D", ink: "#252126" }} />
          </PhoneFrame>
        </div>
      );

    case "search":
      return (
        <div className={`relative p-6 md:p-8 ${dark ? "bg-white/5" : "bg-white"} shadow-mockup`} aria-hidden="true">
          <div className="flex items-center gap-3 rounded-full border border-charcoal/10 bg-white px-4 py-3">
            <Search className="h-4 w-4 text-charcoal/40" />
            <div className="h-2 w-40 rounded-full bg-charcoal/20" />
          </div>
          <div className="mt-6 space-y-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`rounded-lg p-4 ${i === 0 ? "bg-rose-light/60 ring-1 ring-burgundy/20" : ""}`}>
                <div className="flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-charcoal/40" />
                  <div className="h-1.5 w-28 rounded-full bg-charcoal/25" />
                </div>
                <div className={`mt-2.5 h-3 rounded-sm ${i === 0 ? "w-3/4 bg-burgundy" : "w-2/3 bg-[#3b5ccc]/60"}`} />
                <div className="mt-2 h-1.5 w-full rounded-full bg-charcoal/15" />
                <div className="mt-1.5 h-1.5 w-5/6 rounded-full bg-charcoal/15" />
              </div>
            ))}
          </div>
          <div className="absolute -right-4 -top-4 rounded-full bg-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal shadow-lg">
            Audit · Optimize · Report
          </div>
        </div>
      );

    case "profile":
      return (
        <div className="relative mx-auto flex max-w-md justify-center" aria-hidden="true">
          <div className="absolute inset-x-6 top-10 bottom-10 rounded-[2rem] bg-[linear-gradient(135deg,#E5C6C5_0%,#F8F4EF_60%)]" />
          <PhoneFrame className="relative w-[62%]">
            <div className="aspect-[9/19] bg-white pt-[18%]">
              <div className="h-[28%] bg-[repeating-linear-gradient(45deg,#efe7dd_0_8px,#f8f4ef_8px_16px)]">
                <div className="flex h-full items-center justify-center">
                  <MapPin className="h-7 w-7 text-burgundy" />
                </div>
              </div>
              <div className="px-4 py-4">
                <div className="h-3 w-3/4 rounded-sm bg-charcoal" />
                <div className="mt-2 flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                  ))}
                  <div className="ml-2 h-1.5 w-12 rounded-full bg-charcoal/20" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[Phone, Globe, Clock].map((I, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 rounded-md bg-ivory py-2">
                      <I className="h-3.5 w-3.5 text-burgundy" />
                      <div className="h-1 w-6 rounded-full bg-charcoal/20" />
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-1.5">
                  {[100, 85, 70].map((w) => (
                    <div key={w} className="h-1.5 rounded-full bg-charcoal/15" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </PhoneFrame>
        </div>
      );

    case "flow": {
      const nodes = [
        { I: Globe, label: "Website enquiry" },
        { I: Sparkles, label: "AI summary" },
        { I: Database, label: "CRM record" },
        { I: Mail, label: "Team follow-up" },
      ];
      return (
        <div className={`relative p-6 md:p-10 ${dark ? "" : "bg-charcoal"} shadow-mockup`} aria-hidden="true">
          <div className="mb-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            <Workflow className="h-4 w-4" /> Connected workflow
          </div>
          <ol className="relative space-y-4">
            <span className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-gradient-to-b from-gold via-rose/50 to-gold/20" />
            {nodes.map(({ I, label }, i) => (
              <li key={label} className="relative flex items-center gap-4">
                <span className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full ${i === 1 ? "bg-gold text-charcoal" : "bg-white/10 text-ivory"} ring-1 ring-white/15`}>
                  <I className="h-5 w-5" />
                </span>
                <span className="flex-1 rounded-lg bg-white/5 px-4 py-3 text-sm text-ivory/85 ring-1 ring-white/10">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    }

    case "gallery":
      return (
        <div aria-hidden="true">
        <div className="grid grid-cols-6 grid-rows-6 gap-3" style={{ aspectRatio: "1 / 0.85" }}>
          <div className="col-span-4 row-span-4 bg-[linear-gradient(150deg,#542B45,#8a5576_55%,#D3B47D)]" />
          <div className="col-span-2 row-span-3 bg-[linear-gradient(200deg,#E5C6C5,#c59a9b)]" />
          <div className="relative col-span-2 row-span-3 bg-[linear-gradient(160deg,#252126,#542B45)]">
            <span className="absolute inset-0 m-auto flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90">
              <Play className="ml-0.5 h-4 w-4 fill-charcoal text-charcoal" />
            </span>
          </div>
          <div className="col-span-2 row-span-2 bg-[linear-gradient(120deg,#D3B47D,#efe0c2)]" />
          <div className="col-span-2 row-span-2 bg-[linear-gradient(120deg,#efe7dd,#d9c9b7)]" />
        </div>
          <div className="mt-3 flex items-center justify-between border-t border-burgundy/15 pt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">
            <span>Licence: commercial use</span>
            <span>Releases: checked</span>
          </div>
        </div>
      );
  }
}
