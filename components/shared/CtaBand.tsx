import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBand({
  title,
  text,
  button,
  href = "/contact",
}: {
  title: string;
  text?: string;
  button: string;
  href?: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-burgundy py-24 text-ivory md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 bottom-[-12rem] h-[28rem] w-[28rem] rounded-full border border-gold/20" />
        <div className="absolute -left-10 bottom-[-9rem] h-[22rem] w-[22rem] rounded-full border border-rose/10" />
      </div>
      <div className="container relative grid items-end gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <h2 className="text-display-lg text-ivory">{title}</h2>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-4">
          {text && <p className="mb-8 text-lg leading-relaxed text-ivory/75">{text}</p>}
          <Link href={href} className="btn-gold group">
            {button}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
