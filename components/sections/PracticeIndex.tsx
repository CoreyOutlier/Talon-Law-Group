import Link from "next/link";
import { practiceAreas } from "@/lib/site";
import { LineReveal, Reveal } from "@/components/Motion";

/* What we do best. The list alone, full width. Shaheen took the photo panel out (Dec 3, 2026). */
export function PracticeIndex() {
  return (
    <section className="border-y border-line bg-ground-2">
      <div className="shell py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <LineReveal as="h2" className="display text-[clamp(2.5rem,6vw,5rem)]" lines={["What we do best."]} />
          <Reveal delay={0.2}><Link href="/practice-areas" className="btn btn-ghost">All practice areas</Link></Reveal>
        </div>
        <ul className="border-t border-line">
          {practiceAreas.map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/practice-areas/${p.slug}`} className="group row-draw relative flex items-center justify-between gap-6 py-6 md:py-7">
                <span className="flex items-baseline gap-5 md:gap-8">
                  <span className="figure text-[12px] text-fg-3 transition-colors duration-500 group-hover:text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display block text-[clamp(1.125rem,2.2vw,1.75rem)] leading-tight text-fg transition-colors duration-500 group-hover:text-accent">{p.name}</span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-transparent text-fg-3 transition-all duration-500 group-hover:border-accent group-hover:text-accent" aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
