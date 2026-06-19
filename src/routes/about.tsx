import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { Award, Target, Eye, Building2, Users, BookOpen } from "lucide-react";
import convocation from "@/assets/convocation.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Vinayak University — Vision, Mission & Leadership" },
      { name: "description", content: "Founded in 1998, Vinayak University is a NAAC A++ accredited institution committed to academic excellence, research, and holistic student development." },
      { property: "og:title", content: "About — Vinayak University" },
      { property: "og:description", content: "Vision, mission, leadership and 25+ years of academic legacy." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const leadership = [
  { name: "Dr. R. K. Vinayak", role: "Chancellor", bio: "Padma Shri laureate, 40+ years in higher education." },
  { name: "Prof. Anjali Mehrotra", role: "Vice Chancellor", bio: "Former Dean IIM-A, PhD Stanford." },
  { name: "Dr. Suresh Iyer", role: "Pro Vice Chancellor", bio: "Researcher, 200+ international publications." },
  { name: "Ms. Kavita Rao", role: "Registrar", bio: "20+ years in academic administration." },
];

const accreditations = ["NAAC A++", "NIRF Top 50", "UGC Recognized", "AICTE Approved", "ISO 9001:2015", "QS Asia Ranked"];

function About() {
  return (
    <>
      <PageHero eyebrow="Our Story" title="A legacy of excellence since 1998" subtitle="From a vision of accessible quality education to a globally-ranked university shaping leaders across 45 countries." />

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">Introduction</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-5">Where ambition meets opportunity</h2>
            <p className="text-muted-foreground leading-relaxed">Vinayak University was founded on the belief that education should empower individuals to lead, innovate, and serve. Over 25 years, we have grown from a single college to a multi-campus university hosting 25,000+ students across nine faculties.</p>
            <p className="text-muted-foreground leading-relaxed mt-4">Our commitment to interdisciplinary learning, research-led teaching, and global exposure makes Vinayak one of India's most respected private universities.</p>
          </div>
          <div className="relative">
            <img src={convocation} alt="Vinayak convocation" className="rounded-2xl shadow-elegant" loading="lazy" width={1280} height={800} />
            <div className="absolute -bottom-6 -left-6 bg-gold text-primary rounded-2xl p-5 shadow-gold hidden md:block">
              <div className="text-3xl font-bold font-serif">25+</div>
              <div className="text-xs uppercase tracking-wider">Years of Excellence</div>
            </div>
          </div>
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-t-4 border-t-gold">
              <CardContent className="p-8">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground mb-4"><Eye className="h-6 w-6" /></div>
                <h3 className="font-serif text-2xl font-bold">Our Vision</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">To be a globally recognized university that nurtures intellectually curious, ethically grounded, and socially responsible leaders.</p>
              </CardContent>
            </Card>
            <Card className="border-t-4 border-t-gold">
              <CardContent className="p-8">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground mb-4"><Target className="h-6 w-6" /></div>
                <h3 className="font-serif text-2xl font-bold">Our Mission</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">To deliver transformative education through world-class faculty, research-driven curricula, and an inclusive campus that celebrates diversity of thought.</p>
              </CardContent>
            </Card>
          </div>
        </Section>
      </section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-8">
          {[
            { title: "Chairman's Message", name: "Dr. R. K. Vinayak", text: "At Vinayak, we don't just teach subjects — we shape mindsets. Our students leave with the courage to question, the rigor to research, and the compassion to lead." },
            { title: "Vice Chancellor's Message", name: "Prof. Anjali Mehrotra", text: "The future belongs to those who can think across disciplines. Our reimagined curriculum equips every student with the breadth and depth to thrive in a rapidly changing world." },
          ].map((m, i) => (
            <Card key={i} className="bg-navy text-primary-foreground border-0">
              <CardContent className="p-8">
                <div className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">{m.title}</div>
                <p className="text-lg leading-relaxed font-serif italic">"{m.text}"</p>
                <div className="mt-6 font-semibold">— {m.name}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <SectionHeader eyebrow="Recognition" title="Accreditations & Rankings" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {accreditations.map((a) => (
              <div key={a} className="aspect-square grid place-items-center text-center rounded-2xl bg-card border border-border hover:border-gold hover:shadow-gold transition p-4">
                <div>
                  <Award className="h-8 w-8 text-gold mx-auto mb-2" />
                  <div className="font-serif font-bold text-primary text-sm">{a}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </section>

      <Section>
        <SectionHeader eyebrow="Leadership" title="Meet our leadership team" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadership.map((l) => (
            <Card key={l.name} className="text-center hover:shadow-elegant transition pt-0">
              <div className="aspect-square bg-gradient-to-br from-primary to-primary/60 grid place-items-center text-primary-foreground rounded-t-xl">
                <Users className="h-16 w-16 opacity-50" />
              </div>
              <CardContent className="p-5">
                <h3 className="font-serif font-bold">{l.name}</h3>
                <div className="text-xs text-gold uppercase tracking-wider mt-1">{l.role}</div>
                <p className="text-sm text-muted-foreground mt-2">{l.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <SectionHeader eyebrow="Campus" title="World-class infrastructure" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Building2, title: "120-acre Campus", text: "Smart classrooms, 12 academic blocks, modern hostels and recreational zones." },
              { icon: BookOpen, title: "Central Library", text: "300,000+ books, 50,000 e-journals, 24/7 study zones and digital archives." },
              { icon: Users, title: "Research Centers", text: "18 specialized research centers across AI, biotech, sustainability and law." },
            ].map((f, i) => (
              <Card key={i} className="hover:shadow-elegant transition">
                <CardContent className="p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold text-primary mb-4"><f.icon className="h-6 w-6" /></div>
                  <h3 className="font-serif font-bold text-lg">{f.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{f.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </section>
    </>
  );
}
