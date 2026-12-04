import Link from "next/link";
import { attorney, site } from "@/lib/site";

/* The profile page header. One dark frame, like the home hero: the
   headshot runs to the right edge at its own landscape shape and its
   charcoal wall dissolves into the ink behind the name, so photo and type
   read as one picture. On phones the photograph leads and the words follow. */

const PHOTO = "/media/photos/headshot-smiling-2x.jpg";

export function AboutHero() {
  return (
    <section className="dark grain-on relative overflow-hidden bg-ink text-paper lg:h-[min(86svh,820px)] lg:min-h-[640px]">
      <div className="relative h-[52svh] min-h-[360px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PHOTO}
          alt="Shaheen Wallace, Esq., smiling, in a navy suit against a dark wall"
          className="h-full w-full object-cover object-[52%_30%] lg:object-[46%_32%]"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink to-transparent lg:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-ink via-ink/60 to-transparent lg:block" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/70 to-transparent" />
      </div>

      <div className="shell relative flex flex-col pb-14 pt-2 lg:h-full lg:justify-center lg:pb-0 lg:pt-[92px]">
        <div className="lg:w-[44%]">
          <p className="hero-meta eyebrow mb-6 !text-[#E3A6C4]" style={{ animationDelay: "0.2s" }}>Founder &amp; trial attorney</p>
          <h1 className="display display-xl text-[clamp(2.5rem,4.6vw,4.25rem)] text-paper">
            <span className="line-mask"><span className="hero-line block" style={{ animationDelay: "0.25s" }}>Shaheen</span></span>
            <span className="line-mask"><span className="hero-line block" style={{ animationDelay: "0.37s" }}>Wallace, <span className="text-accent">Esq.</span></span></span>
          </h1>
          <p className="hero-meta mt-7 max-w-[40ch] text-[1.0625rem] leading-relaxed text-paper/75 text-pretty md:text-[1.1875rem]" style={{ animationDelay: "0.9s" }}>
            {attorney.lede}
          </p>
          <div className="hero-meta mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "1.1s" }}>
            <Link href="/contact" className="btn btn-wine">Start your case</Link>
            <a href={`tel:${site.phoneRaw}`} className="btn border border-paper/60 text-paper transition-colors hover:bg-paper hover:text-ink">{site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
