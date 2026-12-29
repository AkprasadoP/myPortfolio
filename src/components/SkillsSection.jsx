import { stack } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const groups = [
  { key: "languages", label: "Languages", items: stack.languages, color: "var(--pop-yellow)" },
  { key: "backend", label: "Backend", items: stack.backend, color: "var(--pop-red)" },
  { key: "data", label: "Data", items: stack.data, color: "var(--pop-blue)" },
  { key: "infra", label: "Infra", items: stack.infra, color: "var(--pop-yellow)" },
  { key: "frontend", label: "Frontend", items: stack.frontend, color: "var(--pop-red)" },
];

export const SkillsSection = () => {
  return (
    <section id="stack" className="band">
      <div className="wrap">
        <SectionHeading
          kicker="Gadgets"
          title="Stack"
          sub="What I reach for when building. No skill meters."
        />
        <div>
          {groups.map((group) => (
            <div key={group.key} className="stack-row" style={{ "--row-color": group.color }}>
              <h3 className="stack-row__name">{group.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
