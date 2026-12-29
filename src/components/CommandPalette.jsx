import { useEffect, useMemo, useRef, useState } from "react";
import { navItems, site } from "@/data/site";
import { emitSystem, onSystem, EV } from "@/lib/system-bus";
import { scrollToSection } from "@/lib/scroll";

const scrollToId = scrollToSection;

const GOTO_NICE = {
  home: "home",
  notes: "about",
  experience: "experience",
  stack: "stack",
  projects: "work",
  oss: "open source",
  "work-with-me": "work with me",
  experiments: "lab",
  judge: "leetcode",
  contact: "contact",
};

const buildCommands = () => [
  ...navItems.map((nav) => {
    const nice = GOTO_NICE[nav.id] ?? nav.id;
    return {
      id: `goto-${nav.id}`,
      label: `goto ${nice}`,
      hint: `Jump to ${nav.label.toLowerCase()}`,
      keywords: `goto ${nice} ${nav.label} ${nav.id} ${nav.code}`,
      run: () => scrollToId(nav.id),
    };
  }),
  {
    id: "play-game",
    label: "play game",
    hint: "Open the lab · start web_shooter.exe",
    keywords: "play game web shooter patrol bugs start",
    run: () => {
      emitSystem(EV.WEBSHOOTER_START);
      window.setTimeout(() => scrollToId("experiments"), 60);
    },
  },
  {
    id: "play-music",
    label: "play music",
    hint: "Start Walkman playback",
    keywords: "play music walkman mixtape audio",
    run: () => emitSystem(EV.WALKMAN_PLAY),
  },
  {
    id: "pause-music",
    label: "pause music",
    hint: "Pause Walkman playback",
    keywords: "pause music walkman mixtape stop",
    run: () => emitSystem(EV.WALKMAN_PAUSE),
  },
  {
    id: "download-resume",
    label: "download resume",
    hint: site.resumeUrl,
    keywords: "download resume cv pdf",
    run: () => {
      const a = document.createElement("a");
      a.href = site.resumeUrl;
      a.download = "";
      a.rel = "noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    },
  },
  {
    id: "email-me",
    label: "email me",
    hint: site.email,
    keywords: "email me mail contact mailto",
    run: () => {
      window.location.href = `mailto:${site.email}`;
    },
  },
];

const scoreCommand = (cmd, query) => {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const label = cmd.label.toLowerCase();
  const keys = cmd.keywords.toLowerCase();
  if (label === q) return 100;
  if (label.startsWith(q)) return 80;
  if (label.includes(q)) return 60;
  if (keys.includes(q)) return 40;
  const tokens = q.split(/\s+/).filter(Boolean);
  let hit = 0;
  tokens.forEach((t) => {
    if (keys.includes(t)) hit += 12;
  });
  return hit;
};

const isTypingTarget = (el) => {
  if (!el || !(el instanceof HTMLElement)) return false;
  const tag = el.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (el.isContentEditable) return true;
  return false;
};

export const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);
  const commands = useMemo(() => buildCommands(), []);

  const results = useMemo(() => {
    const ranked = commands
      .map((cmd) => ({ cmd, score: scoreCommand(cmd, query) }))
      .filter((r) => r.score > 0)
      .sort(
        (a, b) => b.score - a.score || a.cmd.label.localeCompare(b.cmd.label)
      );
    return ranked.map((r) => r.cmd);
  }, [commands, query]);

  useEffect(() => {
    setSelected(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return undefined;
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => onSystem(EV.PALETTE_OPEN, () => {
    setOpen(true);
    setQuery("");
  }), []);

  useEffect(() => {
    const onKey = (e) => {
      const metaK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (metaK) {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        return;
      }

      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !isTypingTarget(document.activeElement)
      ) {
        e.preventDefault();
        setOpen(true);
        setQuery("");
        return;
      }

      if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const runSelected = (cmd) => {
    if (!cmd) return;
    setOpen(false);
    setQuery("");
    cmd.run();
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runSelected(results[selected]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/60 px-3 pt-[12vh] sm:pt-[16vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="theme-ink w-full max-w-xl overflow-hidden rounded-[20px] border-2 border-ink !bg-panel">
        <div className="flex items-center justify-between border-b border-line bg-inset px-5 py-3 font-mono text-[12px] text-dim">
          <span className="font-bold text-bugle">Jump anywhere</span>
          <span>↑↓ to move, enter to run, esc to close</span>
        </div>

        <div className="border-b border-line px-5 py-4">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Try: goto work, download resume, play game"
            aria-label="Command"
            className="w-full border-0 bg-transparent font-mono text-base text-cream outline-none placeholder:text-dim"
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <ul className="max-h-[46vh] overflow-y-auto py-1">
          {results.length === 0 && (
            <li className="px-5 py-4 font-mono text-sm text-dim">
              no matching commands
            </li>
          )}
          {results.map((cmd, idx) => {
            const active = idx === selected;
            return (
              <li key={cmd.id}>
                <button
                  type="button"
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => runSelected(cmd)}
                  className={[
                    "flex w-full items-center justify-between gap-3 px-5 py-2.5 text-left font-mono text-sm",
                    active
                      ? "bg-pop-yellow text-ink"
                      : "text-muted hover:bg-inset/60 hover:text-fg",
                  ].join(" ")}
                >
                  <span>
                    {cmd.label}
                  </span>
                  <span className={active ? "truncate text-[12px]" : "truncate text-[12px] text-dim"}>
                    {cmd.hint}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-line px-5 py-3 font-mono text-[12px] text-dim">
          {results.length} matches from your friendly neighborhood CLI
        </div>
      </div>
    </div>
  );
};
