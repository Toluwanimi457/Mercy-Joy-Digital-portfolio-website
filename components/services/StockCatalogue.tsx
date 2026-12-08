"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Image as ImageIcon, Search, Video } from "lucide-react";
import { stockAssets, stockIndustries, type StockAsset } from "@/lib/configuration/stock-catalogue";

type TypeFilter = "all" | "image" | "video";

function requestHref(opts: { collection?: string; asset?: StockAsset }) {
  const p = new URLSearchParams({ service: "stock-images-video" });
  if (opts.collection) p.set("collection", opts.collection);
  if (opts.asset) p.set("asset", `${opts.asset.id} — ${opts.asset.title}`);
  return `/contact?${p.toString()}`;
}

/** Searchable, filterable catalogue of licensed images and videos with request buttons. */
export function StockCatalogue() {
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState<string>("All");
  const [type, setType] = useState<TypeFilter>("all");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return stockAssets.filter(
      (a) =>
        (industry === "All" || a.industry === industry) &&
        (type === "all" || a.type === type) &&
        (!needle || `${a.title} ${a.tags.join(" ")} ${a.industry}`.toLowerCase().includes(needle)),
    );
  }, [q, industry, type]);

  const hasAssets = stockAssets.length > 0;

  return (
    <div>
      {/* Controls */}
      <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <label htmlFor="stock-search" className="text-sm font-medium text-charcoal">
            Search the catalogue
          </label>
          <div className="mt-2 flex items-center gap-3 border-b border-charcoal/25 focus-within:border-burgundy">
            <Search className="h-4 w-4 text-charcoal/50" aria-hidden="true" />
            <input
              id="stock-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. office team, clinic, product flat lay"
              className="w-full border-0 bg-transparent py-3 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
            />
          </div>
        </div>
        <div className="lg:col-span-3">
          <label htmlFor="stock-industry" className="text-sm font-medium text-charcoal">
            Industry
          </label>
          <select
            id="stock-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="mt-2 w-full border-0 border-b border-charcoal/25 bg-transparent px-0 py-3 text-charcoal focus:border-burgundy focus:outline-none focus:ring-0"
          >
            <option>All</option>
            {stockIndustries.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
        <div role="group" aria-label="Asset type" className="flex gap-2 lg:col-span-4 lg:justify-end">
          {(["all", "image", "video"] as TypeFilter[]).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={`rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 ${
                type === t ? "border-burgundy bg-burgundy text-white" : "border-charcoal/20 text-charcoal/75 hover:border-burgundy"
              }`}
            >
              {t === "all" ? "All types" : t === "image" ? "Images" : "Videos"}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {hasAssets ? (
        results.length ? (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {results.map((a) => (
              <li key={a.id} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                  {a.type === "video" && a.videoPreview ? (
                    <video src={a.videoPreview} poster={a.preview} muted loop playsInline preload="none" className="h-full w-full object-cover" onMouseEnter={(e) => void e.currentTarget.play()} onMouseLeave={(e) => e.currentTarget.pause()} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={a.preview} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105" />
                  )}
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs text-charcoal">
                    {a.type === "video" ? <Video className="h-3.5 w-3.5" /> : <ImageIcon className="h-3.5 w-3.5" />}
                    {a.type === "video" ? "Video" : "Image"}
                  </span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-charcoal">{a.title}</p>
                    <p className="text-sm text-charcoal/55">{a.industry}</p>
                    <p className="mt-1 text-xs text-charcoal/55">{a.licence}</p>
                  </div>
                  <Link href={requestHref({ asset: a })} className="shrink-0 text-sm font-semibold text-burgundy">
                    <span className="link-line pb-0.5">Request</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-16 text-center text-charcoal/65" aria-live="polite">
            Nothing matches those filters yet.{" "}
            <Link href={requestHref({ collection: industry !== "All" ? industry : undefined })} className="text-burgundy underline underline-offset-4">
              Request it as a custom asset
            </Link>
            .
          </p>
        )
      ) : (
        <div className="mt-10">
          <p className="max-w-2xl text-charcoal/70">
            The licensed catalogue is being prepared. Choose an industry collection below and request the images or
            videos you need. We&apos;ll confirm availability and licence terms before anything is supplied.
          </p>
          <ul className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-5" aria-live="polite">
            {stockIndustries
              .filter((i) => industry === "All" || i === industry)
              .filter((i) => !q.trim() || i.toLowerCase().includes(q.trim().toLowerCase()))
              .map((i) => (
                <li key={i} className="bg-white">
                  <Link href={requestHref({ collection: i })} className="group flex h-full min-h-[150px] flex-col justify-between p-6 transition-colors duration-300 hover:bg-burgundy">
                    <span className="font-serif text-[1.55rem] leading-tight text-charcoal transition-colors group-hover:text-white">{i}</span>
                    <span className="mt-6 text-sm font-medium text-burgundy transition-colors group-hover:text-gold">
                      Request {type === "video" ? "videos" : type === "image" ? "images" : "images or videos"}
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
