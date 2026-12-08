import type { ReactNode } from "react";

/**
 * Illustrative device mockups drawn in HTML/CSS.
 * They depict abstract website layouts (no real brands or clients)
 * and need no image downloads, which keeps pages fast.
 */

type Palette = { bg: string; accent: string; ink: string };

const defaultPalette: Palette = { bg: "#F8F4EF", accent: "#542B45", ink: "#252126" };

export function BrowserFrame({
  children,
  url = "yourbusiness.com",
  className = "",
  dark = false,
}: {
  children: ReactNode;
  url?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border shadow-mockup ${dark ? "border-white/10 bg-[#1d1a1e]" : "border-black/5 bg-white"} ${className}`}
      aria-hidden="true"
    >
      <div className={`flex items-center gap-2 px-4 py-2.5 ${dark ? "bg-[#2a252b]" : "bg-[#f1ece6]"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5a39f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e7cf8f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#a9cfa5]" />
        <span
          className={`ml-3 flex-1 truncate rounded-full px-3 py-1 text-[10px] ${dark ? "bg-white/5 text-white/40" : "bg-white text-charcoal/40"}`}
        >
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

/** An abstract editorial website layout. */
export function SiteSketch({ palette = defaultPalette, variant = 0 }: { palette?: Palette; variant?: number }) {
  const { bg, accent, ink } = palette;
  return (
    <div style={{ background: bg }} className="aspect-[16/10] w-full p-[5%]">
      <div className="flex items-center justify-between">
        <div className="h-2 w-16 rounded-full" style={{ background: accent }} />
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-1.5 w-6 rounded-full opacity-40" style={{ background: ink }} />
          ))}
        </div>
      </div>
      <div className={`mt-[6%] grid gap-[5%] ${variant % 2 ? "grid-cols-[1fr_1.1fr]" : "grid-cols-[1.2fr_1fr]"}`}>
        <div className={variant % 2 ? "order-2" : ""}>
          <div className="h-3 w-[90%] rounded-sm" style={{ background: ink }} />
          <div className="mt-2 h-3 w-[70%] rounded-sm" style={{ background: ink }} />
          <div className="mt-2 h-3 w-[50%] rounded-sm opacity-80" style={{ background: accent }} />
          <div className="mt-4 space-y-1.5">
            {[100, 92, 80].map((w) => (
              <div key={w} className="h-1 rounded-full opacity-30" style={{ background: ink, width: `${w}%` }} />
            ))}
          </div>
          <div className="mt-4 h-4 w-20 rounded-full" style={{ background: accent }} />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-md" style={{ background: accent }}>
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${bg}55, transparent 55%), linear-gradient(160deg, transparent 40%, ${ink}55)`,
            }}
          />
          <div className="absolute bottom-[10%] left-[10%] h-1.5 w-1/2 rounded-full" style={{ background: bg }} />
        </div>
      </div>
      <div className="mt-[6%] grid grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-sm p-2" style={{ background: `${ink}0d` }}>
            <div className="h-1.5 w-1/2 rounded-full" style={{ background: accent }} />
            <div className="mt-1.5 h-1 w-full rounded-full opacity-25" style={{ background: ink }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[2rem] border-[6px] border-charcoal bg-charcoal p-0 shadow-mockup ${className}`}
      aria-hidden="true"
    >
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-charcoal" />
      <div className="overflow-hidden rounded-[1.6rem]">{children}</div>
    </div>
  );
}

export function PhoneSketch({ palette = defaultPalette }: { palette?: Palette }) {
  const { bg, accent, ink } = palette;
  return (
    <div style={{ background: bg }} className="aspect-[9/19] w-full px-[9%] pb-[8%] pt-[22%]">
      <div className="h-2 w-1/2 rounded-full" style={{ background: accent }} />
      <div className="mt-[10%] aspect-square w-full rounded-lg" style={{ background: accent, opacity: 0.85 }} />
      <div className="mt-[8%] h-2.5 w-[85%] rounded-sm" style={{ background: ink }} />
      <div className="mt-1.5 h-2.5 w-[60%] rounded-sm" style={{ background: ink }} />
      <div className="mt-[8%] space-y-1.5">
        {[100, 90, 70].map((w) => (
          <div key={w} className="h-1 rounded-full opacity-30" style={{ background: ink, width: `${w}%` }} />
        ))}
      </div>
      <div className="mt-[10%] h-6 w-full rounded-full" style={{ background: accent }} />
    </div>
  );
}

export function DashboardSketch({ palette = defaultPalette }: { palette?: Palette }) {
  const { bg, accent, ink } = palette;
  const bars = [40, 55, 48, 66, 72, 64, 80, 86];
  return (
    <div style={{ background: bg }} className="grid aspect-[16/10] w-full grid-cols-[22%_1fr] gap-[3%] p-[4%]">
      <div className="space-y-2 rounded-md p-2" style={{ background: `${ink}0f` }}>
        <div className="h-2 w-3/4 rounded-full" style={{ background: accent }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-1.5 rounded-full opacity-30" style={{ background: ink, width: `${85 - i * 8}%` }} />
        ))}
      </div>
      <div className="flex flex-col gap-[4%]">
        <div className="grid grid-cols-3 gap-[4%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md p-2" style={{ background: `${ink}0f` }}>
              <div className="h-1 w-1/2 rounded-full opacity-40" style={{ background: ink }} />
              <div className="mt-2 h-3 w-2/3 rounded-sm" style={{ background: i === 0 ? accent : ink }} />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[3%] rounded-md p-3" style={{ background: `${ink}0a` }}>
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ height: `${h}%`, background: i === bars.length - 1 ? accent : `${accent}66` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function GridSketch({ palette = defaultPalette }: { palette?: Palette }) {
  const { bg, accent, ink } = palette;
  const tones = [accent, `${ink}`, `${accent}aa`, bg, `${accent}66`, `${ink}aa`];
  return (
    <div style={{ background: bg }} className="grid aspect-[16/10] w-full grid-cols-3 grid-rows-2 gap-[2.5%] p-[3%]">
      {tones.map((c, i) => (
        <div
          key={i}
          className={`relative overflow-hidden rounded-md ${i === 0 ? "row-span-2" : ""}`}
          style={{ background: c === bg ? `${ink}22` : c }}
        >
          <div
            className="absolute inset-0"
            style={{ background: `radial-gradient(circle at 70% 20%, ${bg}44, transparent 60%)` }}
          />
          {i % 2 === 1 && (
            <div className="absolute bottom-2 left-2 flex h-4 w-4 items-center justify-center rounded-full bg-white/80">
              <div className="ml-0.5 h-0 w-0 border-y-[3px] border-l-[5px] border-y-transparent border-l-charcoal" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
