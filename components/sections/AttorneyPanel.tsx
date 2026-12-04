import Link from "next/link";
import { attorney } from "@/lib/site";
import { Figure } from "@/components/Figure";
import { LineReveal, Reveal } from "@/components/Motion";

/* The attorney, briefly. A square portrait and the text centred against it,
   so neither side leaves a hole in the other. */
export function AttorneyPanel() {
  return (
    <section className="shell grid items-center gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-5">
        <Figure src={attorney.portrait} alt={`${attorney.name}, ${attorney.suffix}`} ratio="1 / 1" wipe="x" parallax={4} imgClassName="object-[72%_40%]" />
      </Reveal>
      <div className="lg:col-span-7 lg:pl-4">
        <LineReveal as="h2" className="display text-[clamp(1.75rem,3.4vw,3rem)]" lines={[<span key="n">Shaheen Wallace, <em className="not-italic text-accent">Esq.</em></span>]} />
        <Reveal delay={0.15}><p className="h2-soft mt-7 max-w-[36ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-snug text-fg-2 text-pretty">{attorney.homeLede}</p></Reveal>
        <Reveal delay={0.3}><Link href="/about" className="btn btn-ghost mt-10">Read the full profile</Link></Reveal>
      </div>
    </section>
  );
}
