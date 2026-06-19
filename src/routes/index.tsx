import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, Users, Briefcase, Calendar, Bell, Star, Quote, GraduationCap, Sparkles, MapPinned, Lightbulb, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeader } from "@/components/site/Section";
import heroImg from "@/assets/hero-campus.jpg";
import labImg from "@/assets/lab.jpg";
import libraryImg from "@/assets/library.jpg";
import convocationImg from "@/assets/convocation.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinayak University — Premier NAAC A++ University in India" },
      { name: "description", content: "Join Vinayak University — 25+ years of academic excellence, 95% placement rate, world-class faculty, and 150+ programs across Engineering, Management, Sciences, Arts & Law." },
      { property: "og:title", content: "Vinayak University — Excellence in Education" },
      { property: "og:description", content: "Apply now for 2025-26. 150+ programs. 95% placement rate. NAAC A++ accredited." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const stats = [
  { icon: Users, value: "25,000+", label: "Students" },
  { icon: GraduationCap, value: "1,200+", label: "Faculty" },
  { icon: BookOpen, value: "150+", label: "Courses" },
  { icon: Briefcase, value: "95%", label: "Placement Rate" },
];

const news = [
  { tag: "Admissions", date: "Jun 12, 2026", title: "Applications open for Academic Year 2026-27 across all programs" },
  { tag: "Research", date: "Jun 08, 2026", title: "Vinayak researchers receive ₹4.2 Cr grant from DST for AI in healthcare" },
  { tag: "Placements", date: "Jun 02, 2026", title: "Record-breaking placement season: Highest package of ₹62 LPA" },
];

const events = [
  { date: "28", month: "JUN", title: "Vinayak Tech Summit 2026", time: "9:00 AM · Main Auditorium" },
  { date: "05", month: "JUL", title: "International Research Conclave", time: "10:00 AM · Convention Hall" },
  { date: "15", month: "JUL", title: "Annual Cultural Fest — Pratibimb", time: "6:00 PM · Open Grounds" },
];

const courses = [
  { title: "B.Tech Computer Science", duration: "4 Years", category: "Engineering", img: labImg },
  { title: "MBA — Strategy & Analytics", duration: "2 Years", category: "Management", img: libraryImg },
  { title: "LLB Integrated Honours", duration: "5 Years", category: "Law", img: convocationImg },
];

const why = [
  { icon: Award, title: "NAAC A++ Accredited", text: "Ranked among India's top private universities by NIRF and QS." },
  { icon: Users, title: "World-Class Faculty", text: "85% of our faculty hold doctorates from leading institutions globally." },
  { icon: Briefcase, title: "Industry Partnerships", text: "MOUs with 400+ companies including Google, TCS, Infosys, Microsoft." },
  { icon: Sparkles, title: "Research Excellence", text: "₹120 Cr+ in active research grants across emerging technologies." },
];

const testimonials = [
  { name: "Aarav Sharma", role: "B.Tech CSE '24 · Software Engineer @ Google", text: "Vinayak gave me the perfect blend of academic rigor and real-world exposure. The placement support was exceptional." },
  { name: "Priya Menon", role: "MBA '23 · Strategy Consultant @ McKinsey", text: "The mentorship and global immersion programs reshaped how I think about business and leadership." },
  { name: "Rohan Verma", role: "LLB '24 · Junior Associate @ AZB Partners", text: "World-class faculty, moot courts and clinical training — Vinayak Law School is genuinely top-tier." },
];

const recruiters = ["Google","Microsoft","Amazon","TCS","Infosys","Deloitte","Accenture","Wipro","JP Morgan","Goldman Sachs","Adobe","IBM"];

const notices = [
  "Odd semester registration opens on July 1, 2026",
  "Scholarship applications close on August 15, 2026",
  "Hostel allotment list will be published on July 20, 2026",
];

const research = [
  { icon: Lightbulb, title: "AI for Healthcare", metric: "42 funded projects", text: "Interdisciplinary work across medical imaging, diagnostics and public health analytics." },
  { icon: Sparkles, title: "Sustainable Futures", metric: "18 patents filed", text: "Clean energy, water systems and climate-resilient infrastructure research." },
  { icon: BookOpen, title: "Policy & Society", metric: "120+ papers", text: "Humanities, law and economics research with real policy impact." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Vinayak University Campus" className="h-full w-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-24 w-full">
          <div className="max-w-3xl">
            <Badge className="bg-gold text-primary hover:bg-gold mb-5 animate-fade-in-up">⭐ Admissions Open 2026-27</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] animate-fade-in-up">
              Shape Tomorrow.<br />
              <span className="gradient-text-gold">Learn at Vinayak.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-foreground/85 max-w-2xl animate-fade-in-up">
              A NAAC A++ accredited university where 25,000+ students from 45 countries pursue excellence across 150+ globally-recognized programs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up">
              <Link to="/admissions">
                <Button size="lg" className="bg-gold text-primary hover:opacity-90 shadow-gold">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent">
                  Explore Courses
                </Button>
              </Link>
              <a href="#virtual-tour">
                <Button size="lg" variant="outline" className="border-gold/70 bg-white/5 text-white hover:bg-gold hover:text-primary">
                  <MapPinned className="mr-2 h-4 w-4" /> Virtual Campus Tour
                </Button>
              </a>
              <Link to="/student-portal">
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">
                  Student Portal <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center group">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-gold/15 text-primary group-hover:bg-gold group-hover:scale-110 transition mb-3">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl md:text-4xl font-bold font-serif text-primary">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section className="!py-10">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-l-4 border-l-gold shadow-soft">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <Bell className="h-5 w-5 text-gold" />
                <h2 className="font-serif text-2xl font-bold">Notice Board</h2>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {notices.map((notice) => (
                  <div key={notice} className="rounded-lg border border-border bg-muted/40 p-4 text-sm font-medium">
                    {notice}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card id="virtual-tour" className="overflow-hidden border-0 bg-navy text-primary-foreground shadow-elegant">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-gold">
                <MapPinned className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em]">Virtual Tour</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-bold">Explore the 120-acre smart campus</h2>
              <p className="mt-2 text-sm text-primary-foreground/75">Preview hostels, labs, library, sports complex and innovation studios.</p>
              <Link to="/gallery" className="mt-5 inline-flex">
                <Button className="bg-gold text-primary hover:opacity-90">Open Gallery <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* NEWS & EVENTS */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6"><Bell className="h-5 w-5 text-gold" /><h2 className="text-2xl md:text-3xl font-bold">Latest News & Announcements</h2></div>
            <div className="space-y-4">
              {news.map((n, i) => (
                <Card key={i} className="hover:shadow-elegant transition border-l-4 border-l-gold">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                      <Badge variant="secondary">{n.tag}</Badge>
                      <span>{n.date}</span>
                    </div>
                    <h3 className="font-serif font-semibold text-lg hover:text-primary cursor-pointer">{n.title}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-6"><Calendar className="h-5 w-5 text-gold" /><h2 className="text-2xl md:text-3xl font-bold">Upcoming Events</h2></div>
            <div className="space-y-4">
              {events.map((e, i) => (
                <Card key={i} className="hover:shadow-elegant transition">
                  <CardContent className="p-5 flex gap-5">
                    <div className="grid place-items-center bg-navy text-primary-foreground rounded-lg w-20 shrink-0">
                      <div className="text-2xl font-bold font-serif">{e.date}</div>
                      <div className="text-xs tracking-widest text-gold">{e.month}</div>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif font-semibold text-lg">{e.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{e.time}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* FEATURED COURSES */}
      <section className="bg-muted/40">
        <Section className="!py-20">
          <SectionHeader eyebrow="Programs" title="Featured Courses" subtitle="Globally-benchmarked curriculum, designed with industry leaders." />
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((c, i) => (
              <Card key={i} className="overflow-hidden group hover:shadow-elegant transition border-0 shadow-soft pt-0">
                <div className="relative h-48 overflow-hidden">
                  <img src={c.img} alt={c.title} className="h-full w-full object-cover group-hover:scale-110 transition duration-700" loading="lazy" width={1280} height={800} />
                  <Badge className="absolute top-3 left-3 bg-gold text-primary">{c.category}</Badge>
                </div>
                <CardContent className="p-6">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.duration}</div>
                  <h3 className="font-serif font-bold text-xl mt-1">{c.title}</h3>
                  <Link to="/courses" className="inline-flex items-center text-sm font-semibold text-primary mt-4 hover:text-gold transition">
                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/courses"><Button variant="outline" size="lg">View All 150+ Courses</Button></Link>
          </div>
        </Section>
      </section>

      {/* WHY CHOOSE */}
      <Section>
        <SectionHeader eyebrow="Why Vinayak" title="Why Choose Vinayak University" subtitle="Excellence isn't a claim — it's a commitment we live every day." />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {why.map((w, i) => (
            <Card key={i} className="text-center hover:shadow-elegant hover:-translate-y-1 transition border-t-4 border-t-gold">
              <CardContent className="p-6">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground mb-4">
                  <w.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif font-bold text-lg">{w.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{w.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <SectionHeader eyebrow="Research" title="Research & Innovation Highlights" subtitle="Faculty, students and industry partners solve consequential problems through applied research." />
          <div className="grid gap-6 md:grid-cols-3">
            {research.map((item) => (
              <Card key={item.title} className="hover:-translate-y-1 hover:shadow-elegant transition">
                <CardContent className="p-6">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{item.metric}</div>
                  <h3 className="mt-2 font-serif text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </section>

      <Section>
        <div className="grid gap-8 rounded-2xl bg-navy p-6 text-primary-foreground shadow-elegant md:grid-cols-[0.8fr_1.2fr] md:p-10">
          <div>
            <div className="mb-3 flex items-center gap-2 text-gold">
              <TrendingUp className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em]">Placements</span>
            </div>
            <h2 className="font-serif text-3xl font-bold">Career outcomes with global momentum</h2>
            <p className="mt-3 text-primary-foreground/75">Dedicated career services, recruiter partnerships, internships and interview preparation help students launch with confidence.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[["95%", "Placement rate"], ["62 LPA", "Highest package"], ["11.8 LPA", "Average CSE package"]].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/10 p-5">
                <div className="font-serif text-3xl font-bold text-gold">{value}</div>
                <div className="mt-1 text-sm text-primary-foreground/75">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <section className="bg-navy text-primary-foreground">
        <Section className="!py-20">
          <div className="text-center mb-12">
            <div className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">Voices</div>
            <h2 className="text-3xl md:text-4xl font-bold">Student Testimonials</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass rounded-2xl p-6 hover:bg-white/10 transition">
                <Quote className="h-8 w-8 text-gold mb-3" />
                <p className="text-primary-foreground/90 leading-relaxed">"{t.text}"</p>
                <div className="flex mt-4 text-gold">{[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}</div>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-primary-foreground/70">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* RECRUITERS */}
      <Section>
        <SectionHeader eyebrow="Trusted by" title="Our Recruiters & Placement Partners" subtitle="400+ companies hire Vinayak graduates every year." />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {recruiters.map((r) => (
            <div key={r} className="aspect-[3/2] grid place-items-center rounded-xl border border-border bg-card hover:shadow-soft hover:border-gold transition font-serif font-bold text-primary text-lg">
              {r}
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, white, transparent 60%)" }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Ready to begin your journey?</h2>
            <p className="mt-3 text-primary/80 text-lg">Applications for 2026-27 close September 30. Secure your seat today.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link to="/admissions"><Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">Apply Now <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            <Link to="/contact"><Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">Contact</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
