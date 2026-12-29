import { site } from "@/data/site";
import { SpideyEmblem } from "@/components/ui/SpideyEmblem";

/** Top-of-page ticker. The list is doubled so the loop has no seam. */
export const Ticker = () => {
  const items = [...site.ticker, ...site.ticker];
  return (
    <div className="ticker">
      <p className="sr-only">{site.ticker.join(", ")}</p>
      <div className="ticker__track" aria-hidden="true">
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`} className="ticker__item">
            {item}
            <SpideyEmblem size={16} fill="var(--ink)" />
          </span>
        ))}
      </div>
    </div>
  );
};
