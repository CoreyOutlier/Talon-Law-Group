import type { Metadata } from "next";
import Link from "next/link";
import { admissions, attorney, brand, markets } from "@/lib/site";
import { Figure } from "@/components/Figure";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Motion";
import { CTA } from "@/components/sections/CTA";
import { Ticker } from "@/components/sections/Ticker";

export const metadata: Metadata = {
  title: "Shaheen Wallace, Esq. — Trial Attorney",
  description:
    "Shaheen Z. Wallace is the founder of Talon Law Group, a Pittsburgh trial practice serving injured people across Pennsylvania, New York and Georgia.",
};

const education = attorney.credentials.filter((c) => !c.label.startsWith("Admitted"));
const stateBars = admissions.filter((a) => a.meta !== "Federal");
const federal = admissions.filter((a) => a.meta === "Federal");

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Founder & trial attorney"
        lines={["Shaheen", <em key="e" className="not-italic text-accent">Wallace,</em>, "Esq."]}
        lede={attorney.lede}
        photo="/media/photos/headshot-smiling.webp"
        photoAlt="Shaheen Wallace, Esq., smiling, in a navy suit against a dark wall"
        photoClassName="object-[51%_50%]"
      />

      <Ticker />

      <section className="dark border-b border-line">
        <div className="shell py-16 md:py-20">
          <Reveal><p className="h2-soft max-w-[40ch] text-[clamp(1.5rem,2.8vw,2.5rem)] text-fg text-pretty">{brand.mission}</p></Reveal>
        </div>
      </section>

      {/* Credentials: three labelled columns, nothing floating */}
      <section className="shell py-20 md:py-28">
        <Reveal><h2 className="display text-[clamp(2rem,4vw,3.25rem)]">Credentials.</h2></Reveal>
        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
          <Reveal className="bg-ground p-8 md:p-10">
            <p className="eyebrow mb-6">Education</p>
            <ul className="space-y-5">
              {education.map((c) => (
                <li key={c.label}>
                  <p className="text-[16px] leading-snug text-fg">{c.label}</p>
                  <p className="mt-1 text-[13px] text-fg-3">{c.meta}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="bg-ground p-8 md:p-10">
            <p className="eyebrow mb-6">Admitted to practice</p>
            <ul className="space-y-2 text-[16px] leading-snug text-fg">
              {stateBars.map((a) => <li key={a.court}>{a.court}</li>)}
            </ul>
            <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[14px] leading-snug text-fg-2">
              {federal.map((a) => <li key={a.court}>{a.court}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.16} className="bg-ground p-8 md:p-10">
            <p className="eyebrow mb-6">Practicing in</p>
            <ul className="space-y-3">
              {markets.map((m) => (
                <li key={m.slug}>
                  <Link href={`/locations/${m.slug}`} className="link-draw text-[16px] text-fg hover:text-accent">{m.city}, {m.state}</Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Off the clock: the photograph and the three notes side by side, centred on each other */}
      <section className="border-y border-line bg-ground-2">
        <div className="shell grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Figure src="/media/photos/brick-chair-pen.jpg" alt={`${attorney.name}, ${attorney.suffix}, seated in a leather chair`} ratio="4 / 5" />
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal><h2 className="display text-[clamp(2rem,4vw,3.25rem)]">Off the clock.</h2></Reveal>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {attorney.human.map((h, i) => (
                <Reveal as="li" key={h.title} delay={0.06 * i} className="grid gap-3 py-7 md:grid-cols-12 md:gap-8">
                  <p className="display text-[1.125rem] leading-tight md:col-span-3">{h.title}</p>
                  <p className="text-[15px] leading-relaxed text-fg-2 md:col-span-9">{h.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The motto, once, centred */}
      <section className="shell py-20 text-center md:py-28">
        <Reveal><p className="display text-[clamp(2rem,4.4vw,3.75rem)]">{brand.motto.latin}</p></Reveal>
        <Reveal delay={0.1}><p className="h2-soft mt-4 text-[clamp(1.125rem,1.8vw,1.5rem)] text-fg-2">{brand.motto.english}</p></Reveal>
      </section>

      <CTA />
    </>
  );
}
