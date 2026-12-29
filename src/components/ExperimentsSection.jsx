import { useEffect, useState } from "react";
import { experiments } from "@/data/site";
import { WebShooterGame } from "@/components/WebShooterGame";
import { ComicReveal } from "@/components/ui/ComicReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpideyEmblem } from "@/components/ui/SpideyEmblem";
import { onSystem, EV } from "@/lib/system-bus";

export const ExperimentsSection = () => {
  // The game is opt-in: nothing loads until someone asks for it.
  const [gameOpen, setGameOpen] = useState(false);

  useEffect(() => onSystem(EV.WEBSHOOTER_START, () => setGameOpen(true)), []);

  return (
    <section id="experiments" className="band">
      <div className="wrap">
        <SectionHeading
          kicker="Lab notes"
          title="Exploring"
          sub="What I’m actively learning and building toward."
        />
        <ComicReveal className="grid gap-x-8 gap-y-9 sm:grid-cols-2 xl:grid-cols-4">
          {experiments.map((exp) => (
            <article key={exp.id} className="border-t-2 border-ink pt-5">
              <h3 className="text-[1.35rem] font-bold">{exp.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">{exp.note}</p>
            </article>
          ))}
        </ComicReveal>

        <div className="mt-14 lg:mt-20">
          {gameOpen ? (
            <div className="theme-ink panel">
              <WebShooterGame autoStart />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setGameOpen(true)}
              className="card halftone group flex w-full flex-wrap items-center justify-between gap-6 !bg-pop-red p-6 text-left sm:p-10"
            >
              <span className="flex min-w-0 items-center gap-6 sm:gap-9">
                <SpideyEmblem
                  size={84}
                  fill="var(--ink)"
                  className="hidden shrink-0 transition-transform duration-500 group-hover:-rotate-12 sm:block"
                />
                <span className="min-w-0">
                  <span className="block font-display text-4xl uppercase leading-none sm:text-6xl">
                    Web shooter
                  </span>
                  <span className="mt-3 block text-[17px] leading-snug">
                    A canvas game I made. Squash bugs before they reach production.
                  </span>
                </span>
              </span>
              <span className="btn-system btn-system-ink">Play</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
