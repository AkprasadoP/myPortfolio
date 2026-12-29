import { motion } from "framer-motion";
import { about } from "@/data/site";
import { ComicReveal } from "@/components/ui/ComicReveal";
import { CornerWeb } from "@/components/ui/CornerWeb";

const LINES = [
  { verb: "build", color: "var(--pop-blue)", tilt: -1.6 },
  { verb: "break", color: "var(--pop-red)", tilt: 1.4 },
  { verb: "fix", color: "var(--pop-yellow)", tilt: -1.2 },
];

/* Driven from the heading, not from each block: a block starts at zero width,
   and an element with no area never reliably counts as "in view". */
const wipe = {
  hidden: { scaleX: 0 },
  shown: (i) => ({
    scaleX: 1,
    transition: { duration: 0.55, delay: 0.1 + i * 0.14, ease: [0.65, 0, 0.35, 1] },
  }),
};

const PANEL_COLORS = ["bg-pop-yellow", "bg-paper", "bg-pop-red", "bg-pop-blue"];

export const AboutSection = () => {
  return (
    <section id="notes" className="band theme-ink manifesto">
      <CornerWeb className="manifesto__web" />
      <div className="wrap relative">
        <p className="caption-box mb-8">Civilian file</p>

        <motion.h2
          className="manifesto__lines"
          aria-label="I build it. I break it. I fix it."
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.25 }}
        >
          {LINES.map(({ verb, color, tilt }, i) => (
            <span key={verb} className="manifesto__line">
              I{" "}
              <motion.span className="hl" style={{ rotate: tilt }}>
                <motion.span
                  className="hl__block"
                  style={{ background: color }}
                  variants={wipe}
                  custom={i}
                />
                {verb}
              </motion.span>{" "}
              it.
            </span>
          ))}
        </motion.h2>

        <ComicReveal className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <p className="max-w-[34ch] text-2xl font-medium leading-snug tracking-tight text-fg sm:text-[1.75rem]">
            I&apos;m Ashish. I build backend systems and AI tooling, and I
            like taking complicated systems apart to see why they work.
          </p>
          <div className="max-w-[60ch] text-[17px] leading-relaxed text-muted">
            <p>
              {about.education}. Now{" "}
              <span className="text-fg">SDE-1 at Classplus</span> in Noida,
              where I started as an intern and work across backend, AI, web and
              Android. Before that,{" "}
              <span className="text-fg">AI Talent Force (Japan)</span> and{" "}
              <span className="text-fg">BlueStack</span>: AI security
              pipelines, APIs, and systems that hold up after deploy.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-fg" aria-label="Currently interested in">
              {about.interests.map((item) => (
                <li key={item} className="pill">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ComicReveal>

        <dl className="strip mt-16 lg:mt-24">
          {about.stats.map((stat, i) => (
            <ComicReveal
              key={stat.key}
              delay={i * 0.07}
              className={`strip__panel halftone ${PANEL_COLORS[i % PANEL_COLORS.length]}`}
            >
              <dt className="order-2 text-[15px] font-semibold leading-snug sm:text-[17px]">
                {stat.label}
                <span className="mt-1 block font-mono text-[12.5px] font-medium">
                  {stat.source}
                </span>
              </dt>
              <dd className="strip__value order-1">{stat.value}</dd>
            </ComicReveal>
          ))}
        </dl>
      </div>
    </section>
  );
};
