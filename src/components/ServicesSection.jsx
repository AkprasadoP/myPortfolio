import { services } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ComicReveal } from "@/components/ui/ComicReveal";
import { scrollToSection } from "@/lib/scroll";

const CARD_COLORS = ["bg-pop-red", "bg-pop-blue", "bg-pop-yellow"];

/** Rendered only while `site.openToProjects` is true (see src/data/site.js). */
export const ServicesSection = () => (
  <section id="work-with-me" className="band">
    <div className="wrap">
      <SectionHeading
        kicker="Team-up"
        title="Work with me"
        sub="Bring one well-defined engineering problem. I can take it from design to deployment on my own."
      />

      <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {services.map((service, i) => (
          <li key={service.title}>
            <ComicReveal
              delay={i * 0.07}
              className={`card halftone flex h-full flex-col p-6 sm:p-8 ${CARD_COLORS[i % CARD_COLORS.length]}`}
            >
              <h3 className="font-display text-[clamp(2.2rem,3.4vw,3.2rem)] uppercase leading-none">
                {service.title}
              </h3>
              <ul className="mb-8 mt-6 text-[18px] font-semibold leading-relaxed">
                {service.items.map((item) => (
                  <li key={item} className="border-b-2 border-ink py-2 first:border-t-2">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-auto font-mono text-[13px] font-medium">See it in {service.proof}</p>
            </ComicReveal>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => scrollToSection("contact")}
        className="btn-system btn-system-primary mt-8"
      >
        Discuss a project
      </button>
    </div>
  </section>
);
