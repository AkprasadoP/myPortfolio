import { site } from "@/data/site";
import { MixtapePlayer } from "@/components/MixtapePlayer";
import { SpideyEmblem } from "@/components/ui/SpideyEmblem";

/**
 * The Walkman lives here: on small screens it sits in the footer's flow so it
 * never covers content; on wide screens its own CSS floats it in the gutter.
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="theme-ink">
      <div className="wrap flex flex-col gap-6 py-9 font-mono text-[14px] text-muted lg:flex-row lg:items-center lg:justify-between">
        <MixtapePlayer />
        <p className="inline-flex items-center gap-3">
          <SpideyEmblem size={20} fill="var(--pop-red)" />
          © {currentYear} {site.name}, {site.location}
        </p>
        <p>With great power comes great uptime.</p>
        <p className="flex gap-6 text-fg">
          <a href={site.social.github} target="_blank" rel="noreferrer" className="text-link">
            GitHub
          </a>
          <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="text-link">
            LinkedIn
          </a>
          <a href={site.social.x} target="_blank" rel="noreferrer" className="text-link">
            X
          </a>
        </p>
      </div>
    </footer>
  );
};
