import { LineReveal, Reveal } from "@/components/Motion";
import { Figure } from "@/components/Figure";

export function PageHeader({ eyebrow, lines, lede, photo, photoAlt = "", photoClassName = "", compact = false }: {
  eyebrow?: string; lines: (string | React.ReactNode)[]; lede?: string; photo?: string;
  photoAlt?: string; photoClassName?: string;
  /** A smaller heading with the same space above it as below it. */
  compact?: boolean;
}) {
  return (
    <header className={`shell grid gap-10 lg:grid-cols-12 lg:items-end ${compact ? "pb-16 pt-[8.75rem] md:pb-20 md:pt-[10.75rem]" : "pb-16 pt-32 md:pb-24 md:pt-44"}`}>
      <div className={photo ? "lg:col-span-7" : "lg:col-span-10"}>
        {eyebrow && <Reveal><p className="eyebrow mb-8">{eyebrow}</p></Reveal>}
        <LineReveal as="h1" className={`display display-xl ${compact ? "max-w-[24ch] text-[clamp(2rem,4.4vw,4rem)]" : "max-w-[18ch] text-[clamp(2.25rem,6vw,5.5rem)]"}`} lines={lines} />
        {lede && <Reveal delay={0.25}><p className="mt-9 max-w-[56ch] text-[1.0625rem] leading-relaxed text-fg-2 text-pretty md:text-[1.1875rem]">{lede}</p></Reveal>}
      </div>
      {photo && (
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <Figure src={photo} alt={photoAlt} ratio="4 / 5" wipe="x" priority imgClassName={photoClassName} />
        </Reveal>
      )}
    </header>
  );
}
