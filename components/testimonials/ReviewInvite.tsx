import Link from "next/link";
import { Star } from "lucide-react";

/** Shown instead of testimonial cards until genuine, approved reviews have been added. */
export function ReviewInvite({ reviewHref = "/testimonials#leave-a-review" }: { reviewHref?: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-band p-10 md:p-14">
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} className="h-6 w-6 fill-[#ffc54d] text-[#ffc54d]" />
        ))}
      </div>
      <h3 className="mt-6 max-w-2xl font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-white">
        Worked with Mercy Joy Digital? Share your experience.
      </h3>
      <p className="mt-4 max-w-xl text-white/70">
        Client reviews appear here once they&apos;ve been received and checked. Your feedback helps other businesses
        decide, and takes about two minutes.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={reviewHref} className="btn-light">
          Leave a review
        </Link>
        <Link href="/portfolio" className="btn-ghost-light">
          View our portfolio
        </Link>
      </div>
    </div>
  );
}
