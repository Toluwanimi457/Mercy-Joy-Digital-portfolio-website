import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory pt-32">
      <div className="container text-center">
        <p className="font-serif text-[8rem] leading-none text-burgundy/15">404</p>
        <h1 className="mt-4 text-display-md text-burgundy">This page couldn&apos;t be found.</h1>
        <p className="mx-auto mt-4 max-w-md text-charcoal/65">The page may have moved, or the link may be incorrect.</p>
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/services" className="btn-outline">Our services</Link>
        </div>
      </div>
    </section>
  );
}
