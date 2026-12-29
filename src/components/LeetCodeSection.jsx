import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { leetcode } from "@/data/site";
import { readCachedJudge, refreshJudgeData } from "@/lib/leetcode-live";
import { SectionHeading } from "@/components/ui/SectionHeading";
import "./LeetCodeSection.css";

const format = (value, decimals) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

function useCountUp(to, started, { duration = 1300 } = {}) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, to, duration]);
  return value;
}

const StatCount = ({ to, decimals = 0, started, suffix = "" }) => {
  const value = useCountUp(to, started, { decimals });
  return (
    <>
      {format(value, decimals)}
      {suffix}
    </>
  );
};

const LEVEL_NAMES = { EASY: "Easy", MED: "Medium", HARD: "Hard" };

/** Bar length is solved ÷ total, and nothing else. */
const DifficultyBars = ({ difficulty, started }) => (
  <ul className="space-y-6">
    {difficulty.map(({ level, solved, total }, i) => (
      <li key={level}>
        <p className="flex items-baseline justify-between gap-4">
          <span className="text-[17px] font-bold">{LEVEL_NAMES[level] ?? level}</span>
          <span className="font-mono text-[14px]">
            <b className="text-[17px]">{solved}</b> of {total.toLocaleString("en-US")}
          </span>
        </p>
        <div className="judge-track" aria-hidden="true">
          <motion.div
            className="judge-fill"
            style={{ width: `${total > 0 ? (solved / total) * 100 : 0}%` }}
            initial={{ scaleX: 0 }}
            animate={started ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </li>
    ))}
  </ul>
);

const FEED_LABEL = {
  live: "Live from LeetCode",
  cached: "From LeetCode, cached today",
  snapshot: "Saved snapshot, LeetCode unreachable",
};

export const LeetCodeSection = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [data, setData] = useState(leetcode);
  const [source, setSource] = useState("snapshot");

  useEffect(() => {
    let alive = true;
    const cached = readCachedJudge(leetcode);
    if (cached) {
      setData(cached.data);
      setSource(cached.source);
    }
    (async () => {
      const fresh = await refreshJudgeData(leetcode);
      if (alive) {
        setData(fresh.data);
        setSource(fresh.source);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const facts = [
    {
      label: "Contest rating",
      value: <StatCount to={data.contest.rating} started={inView} />,
      note: `Top ${data.contest.topPct} globally, ${data.contest.attended} contests`,
    },
    {
      label: "Acceptance",
      value: <StatCount to={data.acceptance} decimals={1} started={inView} suffix="%" />,
      note: `Across ${data.submissions} submissions`,
    },
    {
      label: "Active days",
      value: <StatCount to={data.activeDays} started={inView} />,
      note: `${data.pastYearSubmissions} submissions this year`,
    },
  ];

  const topics = data.skills.flatMap((tier) => tier.entries).sort((a, b) => b.count - a.count);

  return (
    <section id="judge" ref={sectionRef} className="band band--blue">
      <div className="wrap">
        <SectionHeading
          kicker="Training log"
          title="Problem solving"
          sub="Straight from LeetCode. The automated judge keeps score."
        />

        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <p>
            <span className="judge-total">
              <StatCount to={data.solved} started={inView} />
            </span>
            <span className="mt-4 block text-2xl font-semibold tracking-tight">
              problems solved, nearly all in C++
            </span>
          </p>
          <DifficultyBars difficulty={data.difficulty} started={inView} />
        </div>

        <dl className="mt-14 grid border-2 border-ink bg-panel sm:grid-cols-3 lg:mt-20">
          {facts.map((fact) => (
            <div key={fact.label} className="judge-fact">
              <dt className="text-[16px] font-bold">{fact.label}</dt>
              <dd>
                <span className="judge-fact__value">{fact.value}</span>
                <span className="mt-3 block text-[15px] text-muted">{fact.note}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <h3 className="text-[17px] font-bold">Most practised</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {topics.map(({ name, count }) => (
                <li key={name} className="pill">
                  {name} <b>{count}</b>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[17px] font-bold">Badges</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.badges.map((badge) => (
                <li key={badge} className="pill bg-pop-yellow">
                  {badge.replace(" Badge", "")}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[14px]">
          <a href={data.profileUrl} target="_blank" rel="noreferrer" className="text-link font-bold">
            leetcode.com/u/{data.handle}
          </a>
          <span>Rank {data.rank}</span>
          <span>{FEED_LABEL[source] ?? FEED_LABEL.snapshot}</span>
        </p>
      </div>
    </section>
  );
};
