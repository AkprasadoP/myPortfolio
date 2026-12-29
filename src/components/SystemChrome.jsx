import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems, site } from "@/data/site";
import { SpideyEmblem } from "@/components/ui/SpideyEmblem";
import { emitSystem, EV } from "@/lib/system-bus";
import { scrollToSection } from "@/lib/scroll";

const barItems = navItems.filter((n) => n.id !== "home" && n.id !== "contact");

export const SystemChrome = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      {
        rootMargin: "-18% 0px -62% 0px",
        threshold: 0,
      }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const onNavClick = (e, href) => {
    e.preventDefault();
    const id = href.slice(1);
    scrollToSection(id);
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <header
      id="system-chrome"
      className={cn("site-header", (solid || isMenuOpen) && "site-header--solid")}
    >
      <div className="wrap site-header__bar">
        <a href="#home" onClick={(e) => onNavClick(e, "#home")} className="site-header__brand">
          <SpideyEmblem size={26} fill="var(--ink)" />
          {site.name}
        </a>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Sections">
          {barItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => onNavClick(e, item.href)}
                aria-current={active ? "true" : undefined}
                className={cn("nav-link", active && "nav-link--active")}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            title="Open command palette"
            aria-label="Open command palette"
            onClick={() => emitSystem(EV.PALETTE_OPEN)}
            className="nav-link hidden lg:block"
          >
            ⌘K
          </button>
          <a
            href="#contact"
            onClick={(e) => onNavClick(e, "#contact")}
            className="btn-system btn-system-primary !hidden sm:!inline-flex"
          >
            Say hello
          </a>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-pop-yellow xl:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="site-menu" className="site-menu xl:hidden" aria-label="Sections">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => onNavClick(e, item.href)}
              aria-current={activeSection === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
