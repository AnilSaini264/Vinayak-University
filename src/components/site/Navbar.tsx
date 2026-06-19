import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Building2,
  CalendarDays,
  ChevronDown,
  GraduationCap,
  Languages,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/courses", label: "Courses" },
  { to: "/admissions", label: "Admissions" },
  { to: "/campus-life", label: "Campus" },
  { to: "/placements", label: "Placements" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const megaSections = [
  {
    title: "Study at Vinayak",
    icon: BookOpen,
    links: [
      ["Undergraduate Programs", "/courses"],
      ["Postgraduate Programs", "/courses"],
      ["Admissions 2026-27", "/admissions"],
      ["Scholarships", "/admissions"],
    ],
  },
  {
    title: "University Life",
    icon: Building2,
    links: [
      ["Hostels and Dining", "/campus-life"],
      ["Sports Complex", "/campus-life"],
      ["Student Clubs", "/campus-life"],
      ["Campus Gallery", "/gallery"],
    ],
  },
  {
    title: "Outcomes",
    icon: ShieldCheck,
    links: [
      ["Placements", "/placements"],
      ["Recruiter Portal", "/placements"],
      ["Results", "/results"],
      ["Student Login", "/login"],
    ],
  },
];

const searchable = [
  ...nav,
  { to: "/student-portal", label: "Student Portal" },
  { to: "/results", label: "Results" },
  { to: "/login", label: "Login" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<"EN" | "HI">("EN");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("vu-theme");
    setDark(stored === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("vu-theme", dark ? "dark" : "light");
  }, [dark]);

  const results = useMemo(() => {
    if (!query.trim()) return searchable;
    return searchable.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "glass-light shadow-soft border-b border-border/60" : "bg-background/85 backdrop-blur"
      }`}
    >
      <div className="border-b border-border/60 bg-primary text-primary-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs sm:px-6">
          <div className="hidden gap-4 sm:flex">
            <span>Admissions helpline: +91 121 4567 890</span>
            <span className="text-primary-foreground/70">Applications open for 2026-27</span>
          </div>
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <Link to="/results" className="transition hover:text-gold">Results</Link>
            <Link to="/student-portal" className="transition hover:text-gold">Student Portal</Link>
            <button
              className="inline-flex items-center gap-1 transition hover:text-gold"
              onClick={() => setLang((value) => (value === "EN" ? "HI" : "EN"))}
              aria-label="Toggle language"
            >
              <Languages className="h-3.5 w-3.5" />
              {lang === "EN" ? "English" : "Hindi"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-[68px] items-center justify-between gap-4">
          <Link to="/" className="flex min-w-0 shrink-0 items-center gap-2.5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gold shadow-gold">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate font-serif text-lg font-bold text-primary">Vinayak University</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Est. 1998 - NAAC A++</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <div className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
              <button className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
                Explore <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {mega && (
                <div className="absolute left-0 top-full w-[760px] rounded-b-xl border border-border bg-card p-5 shadow-elegant">
                  <div className="grid grid-cols-3 gap-5">
                    {megaSections.map((section) => (
                      <div key={section.title}>
                        <div className="mb-3 flex items-center gap-2 font-serif font-bold text-primary">
                          <section.icon className="h-5 w-5 text-gold" />
                          {section.title}
                        </div>
                        <div className="grid gap-2">
                          {section.links.map(([label, href]) => (
                            <Link key={label} to={href} className="rounded-md px-2 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-primary">
                              {label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-lg bg-muted p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                      <Sparkles className="h-4 w-4 text-gold" />
                      Research, innovation labs, placement support, and global learning pathways.
                    </div>
                  </div>
                </div>
              )}
            </div>
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="relative px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className="hidden h-9 w-9 place-items-center rounded-md text-foreground/70 hover:bg-accent sm:grid">
              <Search className="h-4 w-4" />
            </button>
            <button aria-label="Toggle theme" onClick={() => setDark((d) => !d)} className="hidden h-9 w-9 place-items-center rounded-md text-foreground/70 hover:bg-accent sm:grid">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="hidden md:inline-flex"><Button variant="outline" size="sm">Login</Button></Link>
            <Link to="/admissions" className="hidden md:inline-flex"><Button size="sm" className="bg-gold text-primary shadow-gold hover:opacity-90">Apply Now</Button></Link>
            <button className="grid h-10 w-10 place-items-center rounded-md hover:bg-accent lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-card lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 px-4 py-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-accent" activeProps={{ className: "bg-accent text-primary" }}>
                {n.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <button onClick={() => setSearchOpen(true)} className="flex-1 rounded-md border border-border px-3 py-2 text-sm font-medium">Search</button>
              <button onClick={() => setDark((d) => !d)} className="flex-1 rounded-md border border-border px-3 py-2 text-sm font-medium">{dark ? "Light" : "Dark"} Mode</button>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-[70] bg-primary/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="mx-auto mt-20 max-w-2xl overflow-hidden rounded-xl border border-border bg-card shadow-elegant">
            <div className="flex items-center gap-3 border-b border-border p-4">
              <Search className="h-5 w-5 text-gold" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} autoFocus placeholder="Search courses, admissions, results..." className="border-0 shadow-none focus-visible:ring-0" />
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="grid h-9 w-9 place-items-center rounded-md hover:bg-muted">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid max-h-80 gap-1 overflow-y-auto p-3">
              {results.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setSearchOpen(false)} className="rounded-lg px-4 py-3 text-sm font-medium transition hover:bg-muted hover:text-primary">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
