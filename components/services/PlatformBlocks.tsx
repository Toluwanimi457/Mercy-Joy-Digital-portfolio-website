import Link from "next/link";
import type { Platform } from "@/lib/configuration/service-content";

const tones: Record<Platform["tone"], { wrap: string; role: string; body: string; point: string; mark: string; btn: string }> = {
  plum: { wrap: "bg-burgundy text-white", role: "text-gold", body: "text-white/75", point: "border-white/15 text-white/85", mark: "text-white/10", btn: "btn-light" },
  ink: { wrap: "bg-charcoal text-white", role: "text-gold", body: "text-white/70", point: "border-white/15 text-white/85", mark: "text-white/[0.07]", btn: "btn-light" },
  ivory: { wrap: "bg-ivory text-charcoal", role: "text-burgundy", body: "text-charcoal/70", point: "border-charcoal/12 text-charcoal/80", mark: "text-burgundy/[0.07]", btn: "btn-primary" },
  white: { wrap: "bg-white text-charcoal border-y border-line", role: "text-burgundy", body: "text-charcoal/70", point: "border-charcoal/12 text-charcoal/80", mark: "text-burgundy/[0.06]", btn: "btn-primary" },
  rose: { wrap: "bg-rose-light text-charcoal", role: "text-burgundy", body: "text-charcoal/70", point: "border-charcoal/12 text-charcoal/80", mark: "text-burgundy/[0.08]", btn: "btn-primary" },
};

/** One full-width block per platform/tool, each with its own colour treatment and enquiry button. */
export function PlatformBlocks({ platforms }: { platforms: Platform[] }) {
  return (
    <div>
      {platforms.map((p, i) => {
        const t = tones[p.tone];
        const id = `platform-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <section key={p.name} id={id} aria-labelledby={`${id}-title`} className={`relative scroll-mt-24 overflow-hidden ${t.wrap}`}>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-[0.18em] select-none whitespace-nowrap font-serif text-[clamp(6rem,17vw,15rem)] leading-none ${t.mark} ${i % 2 ? "-left-[0.05em]" : "-right-[0.05em]"}`}
            >
              {p.name}
            </span>
            <div className="container relative grid gap-10 py-20 md:py-28 lg:grid-cols-12">
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <p className={`text-sm font-medium ${t.role}`}>{p.role}</p>
                <h3 id={`${id}-title`} className="mt-3 font-serif text-[clamp(2.8rem,5vw,4.5rem)] leading-none">
                  {p.name}
                </h3>
                <p className={`mt-6 text-lede ${t.body}`}>{p.body}</p>
                <Link href={`/contact?service=website-design-development&platform=${encodeURIComponent(p.name)}`} className={`${t.btn} mt-8`}>
                  Discuss a {p.name} project
                </Link>
              </div>
              <ul className={`self-end lg:col-span-6 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                {p.points.map((pt) => (
                  <li key={pt} className={`border-b py-3.5 text-[1.02rem] first:border-t ${t.point}`}>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </div>
  );
}
