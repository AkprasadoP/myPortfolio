import { openSource } from "@/data/site";
import { ComicReveal } from "@/components/ui/ComicReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const OpenSourceSection = () => {
  return (
    <section id="oss" className="band band--yellow">
      <div className="wrap">
        <SectionHeading
          kicker="Team-ups"
          title="Open source"
          sub="Fixes merged upstream: real bugs in projects other teams depend on."
        />
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-7">
          {openSource.map((c, i) => (
            <ComicReveal key={c.url} delay={i * 0.08} className="flex">
              <article className="card flex w-full flex-col p-6 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-5xl uppercase leading-none sm:text-6xl">
                      {c.project}
                    </h3>
                    <p className="mt-3 text-[16px] text-muted">{c.blurb}</p>
                  </div>
                  <p className="merged-stamp mt-1 shrink-0">
                    Merged
                    <br />
                    {c.merged}
                  </p>
                </div>

                <p className="mt-8 text-xl font-semibold leading-snug tracking-tight">{c.title}</p>

                <dl className="mt-6 grid gap-6 text-[16px] leading-relaxed sm:grid-cols-2">
                  <div>
                    <dt className="font-bold">The bug</dt>
                    <dd className="mt-1 text-muted">{c.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-bold">The fix</dt>
                    <dd className="mt-1 text-muted">{c.fix}</dd>
                  </div>
                </dl>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                  <p className="font-mono text-[13px] text-muted">
                    {c.repo} · {c.stars} stars
                  </p>
                  <a href={c.url} target="_blank" rel="noreferrer" className="btn-system">
                    View PR #{c.pr}
                  </a>
                </div>
              </article>
            </ComicReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
