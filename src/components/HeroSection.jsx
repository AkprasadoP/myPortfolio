import { motion } from "framer-motion";
import { site } from "@/data/site";
import { scrollToSection as scrollTo } from "@/lib/scroll";
import { RoundStamp } from "@/components/ui/RoundStamp";

const EASE = [0.22, 1, 0.36, 1];

const fade = (delay) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

/** One line of the name, sliding up from behind its own baseline. */
const NameLine = ({ children, delay, className = "" }) => (
  <span className={`hero__line ${className}`}>
    <motion.span
      initial={{ y: "102%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  </span>
);

export const HeroSection = () => {
  const [first, ...rest] = site.name.split(" ");

  return (
    <section id="home" className="hero wrap">
      <div className="hero__stage">
        <motion.p {...fade(0.1)} className="hero__meta">
          <span>{site.currentRole}</span>
          <span>{site.college}</span>
          <span>{site.location}</span>
        </motion.p>

        <h1 className="hero__name" aria-label={site.name}>
          <NameLine delay={0.1}>{first}</NameLine>
          <NameLine delay={0.2} className="hero__line--last">
            {rest.join(" ")}
          </NameLine>
        </h1>

        <div className="hero__art">
          <motion.figure
            className="hero__portrait"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 20px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            <img src={site.portraitImage} alt={`Portrait of ${site.name}`} width="864" height="1376" />
            <figcaption className="hero__tag">
              <span>SDE-1</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-crt" aria-hidden="true" />
                Classplus
              </span>
            </figcaption>
          </motion.figure>
          <RoundStamp className="hero__stamp" text={site.stamp} />
        </div>

        <motion.p {...fade(0.5)} className="hero__blurb">
          <strong>
            {site.headline[0]} <span className="inline-block">{site.headline[1]}</span>
          </strong>
          {site.pitch}
        </motion.p>

        <motion.div {...fade(0.6)} className="hero__cta">
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="btn-system btn-system-primary"
          >
            View my work
          </button>
          <button type="button" onClick={() => scrollTo("contact")} className="btn-system">
            {site.openToProjects ? "Discuss a project" : "Get in touch"}
          </button>
          <a href={site.resumeUrl} download className="btn-system">
            Résumé
          </a>
        </motion.div>
      </div>
    </section>
  );
};
