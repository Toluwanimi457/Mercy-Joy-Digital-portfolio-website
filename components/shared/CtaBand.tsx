import Link from "next/link";
import { Magnetic } from "@/components/motion/Magnetic";

/** Closing call to action used at the end of inner pages. */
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
    <section className="bg-burgundy py-24 text-white md:py-36">
      <div className="container text-center">
        <h2 className="mx-auto max-w-4xl text-display-lg text-white">{title}</h2>
        {text && <p className="mx-auto mt-6 max-w-xl text-lede text-white/70">{text}</p>}
        <div className="mt-10 flex justify-center">
          <Magnetic strength={0.4}>
            <Link href={href} className="btn-light !px-10 !py-5 !text-base">
              {button}
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
