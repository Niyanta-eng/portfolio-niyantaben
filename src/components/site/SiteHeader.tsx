import { Link } from "@tanstack/react-router";
import { Cloud, Menu, Moon, Sun, X } from "lucide-react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { PROFILE, UI } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";


const LINKS = [
  { to: "/about", label: UI.navAbout },
  { to: "/skills", label: UI.navSkills },
  { to: "/projects", label: UI.navProjects },
  { to: "/contact", label: UI.navContact },
] as const;

export function SiteHeader() {
  const { t, lang, setLang, dark, toggleDark } = usePrefs();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 ring-2 ring-primary/40 text-primary">
          <Cloud className="h-4 w-4" />
        </div>

          <span className="font-display text-base font-semibold tracking-tight sm:text-lg">{PROFILE.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {t(l.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-border p-0.5 font-mono text-xs">
            {(["en", "de"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                  lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle theme"
            className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="rounded-full border border-border p-2 text-muted-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-5 py-3 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-medium text-muted-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {t(l.label)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
