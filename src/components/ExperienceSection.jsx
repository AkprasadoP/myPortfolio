import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { experiences } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ROLE_COLORS = ["var(--pop-yellow)", "var(--pop-blue)", "var(--pop-red)"];

export const ExperienceSection = () => {
  const [openId, setOpenId] = useState(experiences[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="band">
      <div className="wrap">
        <SectionHeading
          kicker="Patrol log"
          title="Experience"
          sub="SDE-1 at Classplus, after internships in backend, AI and security."
        />
        <div>
          {experiences.map((exp, i) => {
            const open = openId === exp.id;
            return (
              <article
                key={exp.id}
                className={cn("role", open && "role--open")}
                style={{ "--role-color": ROLE_COLORS[i % ROLE_COLORS.length] }}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(exp.id)}
                    aria-expanded={open}
                    aria-controls={`role-${exp.id}`}
                    className="role__bar"
                  >
                    <span className="role__company">{exp.company}</span>
                    <span className="role__facts">
                      <b>{exp.title}</b>
                      <br />
                      {exp.duration} · {exp.location}
                    </span>
                    <span className="role__toggle" aria-hidden="true">
                      <Plus size={24} strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`role-${exp.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="role__body">
                        <div>
                          <p className="max-w-[38ch] text-xl font-medium leading-snug tracking-tight">
                            {exp.summary}
                          </p>
                          <ul className="mt-6 flex flex-wrap gap-2">
                            {exp.annotations.map((ann) => (
                              <li key={ann.label} className="pill pill--sm">
                                {ann.label}: <b className="font-bold">{ann.value}</b>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <ul className="space-y-3 text-[16px] leading-relaxed">
                            {exp.achievements.map((item) => (
                              <li key={item.area} className="flex gap-3">
                                <span className="mt-[0.62em] h-2 w-2 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                                <span>
                                  <b className="font-bold">{item.area}.</b> {item.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-5 font-mono text-[13px] text-muted">
                            {exp.technologies.join(" / ")}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
