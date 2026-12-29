import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LivePulseDeepDive } from "@/components/LivePulseDeepDive";
import { scrollToSection } from "@/lib/scroll";

const CARD_COLORS = ["bg-pop-red", "bg-pop-blue", "bg-pop-yellow"];

const WorkCard = ({ project, color }) => (
  <article className={`work-card ${color}`} aria-label={project.title}>
    <div className={`work-card__visual ${project.screenshot ? "" : "halftone"}`}>
      {project.screenshot ? (
        <img src={project.screenshot} alt={`${project.name} screenshot`} loading="lazy" />
      ) : (
        <p className="work-card__fact">
          <b>{project.fact.value}</b>
          <span className="font-mono text-[13px] font-bold">{project.fact.label}</span>
        </p>
      )}
    </div>

    <h3 className="work-card__name mt-6">{project.name}</h3>
    <p className="mt-2 text-[17px] font-semibold leading-snug">{project.kind}</p>
    <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{project.description}</p>

    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Built with">
      {project.tags.map((tag) => (
        <li key={tag} className="pill pill--sm">
          {tag}
        </li>
      ))}
    </ul>

    <div className="mt-auto pt-6">
      {project.note && <p className="mb-3 font-mono text-[12.5px] text-muted">{project.note}</p>}
      <div className="flex flex-wrap gap-2">
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-system btn-system-ink">
            Live demo
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-system">
            Source
          </a>
        )}
        {project.deepDive && (
          <button type="button" onClick={() => scrollToSection(project.deepDive)} className="btn-system">
            How it works
          </button>
        )}
      </div>
    </div>
  </article>
);

export const ProjectsSection = () => {
  const railRef = useRef(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setEnds({ start: rail.scrollLeft < 8, end: rail.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: dir * (card.offsetWidth + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="band !pt-0">
        <div className="wrap">
          <SectionHeading
            kicker="Case files"
            title="Selected work"
            sub="Three flagships first: real-time infrastructure, AI code review and document intelligence. Then four more builds."
          />
        </div>

        <div
          ref={railRef}
          className="rail"
          onScroll={measure}
          tabIndex={0}
          role="region"
          aria-label="Projects, scrolls sideways"
        >
          {projects.map((project, i) => (
            <WorkCard key={project.id} project={project} color={CARD_COLORS[i % CARD_COLORS.length]} />
          ))}
        </div>

        <div className="wrap mt-5 flex items-center justify-between gap-4">
          <a
            href={site.social.github}
            target="_blank"
            rel="noreferrer"
            className="text-link font-mono text-[14px] font-medium"
          >
            More on GitHub
          </a>
          <div className="flex gap-2">
            <button
              type="button"
              className="round-btn"
              onClick={() => step(-1)}
              disabled={ends.start}
              aria-label="Previous project"
            >
              <ArrowLeft size={22} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              className="round-btn"
              onClick={() => step(1)}
              disabled={ends.end}
              aria-label="Next project"
            >
              <ArrowRight size={22} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      <LivePulseDeepDive />
    </section>
  );
};
