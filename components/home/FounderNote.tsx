import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { siteConfig } from "@/lib/configuration/site";

/**
 * Personal note from the founder, with her portrait once supplied.
 * Mercy Joy should review this wording and make it her own.
 */
export function FounderNote() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
          {siteConfig.founderPhoto ? (
            <Image
              src={siteConfig.founderPhoto}
              alt={`${siteConfig.founder}, founder of ${siteConfig.name}`}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-12">
              <Image src={siteConfig.logo.monogram.src} alt="" width={260} height={218} className="h-auto w-3/5 opacity-90" />
            </div>
          )}
        </div>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <h2 className="text-display-md text-charcoal">Hi, I&apos;m {siteConfig.founder}.</h2>
        <div className="mt-8 space-y-5 font-serif text-[1.45rem] leading-[1.55] text-charcoal/85">
          <p>
            Mercy Joy Digital exists to give businesses one thoughtful partner for their website, their visibility
            online and the systems that run behind them.
          </p>
          <p>
            Every project starts with listening. I want to understand how your business really works before
            recommending anything, and I&apos;ll tell you plainly what will help and what won&apos;t.
          </p>
          <p>When we finish, you should have something you&apos;re proud to send people to, and the confidence to run it.</p>
        </div>
        <p className="mt-10 font-serif text-3xl italic text-burgundy">{siteConfig.founder}</p>
        <p className="mt-1 text-sm text-charcoal/60">Founder, {siteConfig.name}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {siteConfig.founderVideoUrl && (
            <a href={siteConfig.founderVideoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Play className="h-4 w-4" aria-hidden="true" />
              Watch my intro{siteConfig.founderVideoLength ? ` (${siteConfig.founderVideoLength})` : ""}
            </a>
          )}
          <Link href="/about" className="btn-ghost">
            More about us
          </Link>
        </div>
      </div>
    </div>
  );
}
