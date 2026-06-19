import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TrendingUp, Briefcase, Users, Trophy, Quote } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/placements")({
  head: () => ({
    meta: [
      { title: "Placements — Vinayak University" },
      { name: "description", content: "95% placement rate, ₹62 LPA highest package, 400+ recruiters including Google, Microsoft, Goldman Sachs at Vinayak University." },
      { property: "og:title", content: "Placements — Vinayak University" },
      { property: "og:url", content: "/placements" },
    ],
    links: [{ rel: "canonical", href: "/placements" }],
  }),
  component: Placements,
});

const stats = [
  { icon: TrendingUp, value: "95%", label: "Placement Rate" },
  { icon: Trophy, value: "₹62 LPA", label: "Highest Package" },
  { icon: Briefcase, value: "₹9.4 LPA", label: "Average Package" },
  { icon: Users, value: "400+", label: "Recruiters" },
];

const recruiters = ["Google","Microsoft","Amazon","Goldman Sachs","JP Morgan","Deloitte","TCS","Infosys","Wipro","Accenture","Adobe","IBM","Cognizant","KPMG","EY","PwC"];

const stories = [
  { name: "Ananya Gupta", role: "Software Engineer @ Microsoft", text: "Vinayak's coding clubs and rigorous DSA culture made the Microsoft interview feel like just another mock." },
  { name: "Rahul Bansal", role: "Investment Banking Analyst @ Goldman Sachs", text: "The finance lab and Bloomberg terminal access during my MBA gave me a real edge." },
  { name: "Sneha Kulkarni", role: "Product Manager @ Adobe", text: "I shipped two real products during my final year — that portfolio sealed the offer." },
];

function Placements() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Where Vinayak graduates go" subtitle="From Bengaluru to Boston — our students are hired by the world's most respected employers." />

      <Section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <Card key={i} className="text-center hover:shadow-elegant transition border-t-4 border-t-gold">
              <CardContent className="p-6">
                <s.icon className="h-8 w-8 text-gold mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold font-serif text-primary">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <SectionHeader eyebrow="Partners" title="Top Recruiters" subtitle="A snapshot of the 400+ companies that hire from our campuses." />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {recruiters.map((r) => (
              <div key={r} className="aspect-[3/2] grid place-items-center rounded-xl bg-card border border-border hover:border-gold hover:shadow-soft transition font-serif font-bold text-primary text-sm text-center px-2">
                {r}
              </div>
            ))}
          </div>
        </Section>
      </section>

      <Section>
        <SectionHeader eyebrow="Internships & Industry" title="Real-world experience baked in" />
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { title: "Mandatory Internships", text: "Every UG student completes 2 internships (8-12 weeks each) with our partner companies." },
            { title: "Industry-Embedded Curriculum", text: "30% of senior-year credits are taught or co-taught by industry practitioners." },
            { title: "Live Capstone Projects", text: "Solve real problems sponsored by 80+ industry partners as your final-year capstone." },
          ].map((b, i) => (
            <Card key={i} className="hover:shadow-elegant transition">
              <CardContent className="p-6">
                <div className="text-2xl font-serif font-bold text-gold mb-2">0{i + 1}</div>
                <h3 className="font-serif font-bold text-lg">{b.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{b.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-navy text-primary-foreground">
        <Section className="!py-20">
          <SectionHeader eyebrow="Stories" title="Success Stories" />
          <div className="grid md:grid-cols-3 gap-6">
            {stories.map((s) => (
              <div key={s.name} className="glass rounded-2xl p-6">
                <Quote className="h-7 w-7 text-gold mb-3" />
                <p className="text-primary-foreground/90 italic">"{s.text}"</p>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-xs text-gold">{s.role}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionHeader eyebrow="Recruiters" title="Hire Vinayak talent" center={false} />
            <p className="text-muted-foreground">Register your company to participate in our placement drives. Our placement cell will coordinate everything end-to-end.</p>
          </div>
          <Card className="shadow-elegant">
            <CardContent className="p-6 sm:p-8">
              <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); toast.success("Thank you! Our placement cell will contact you within 48 hours."); }}>
                <div><Label>Company Name</Label><Input required className="mt-1.5" /></div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label>HR Contact Name</Label><Input required className="mt-1.5" /></div>
                  <div><Label>Designation</Label><Input required className="mt-1.5" /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label>Email</Label><Input type="email" required className="mt-1.5" /></div>
                  <div><Label>Phone</Label><Input type="tel" required className="mt-1.5" /></div>
                </div>
                <div><Label>Roles Hiring For</Label><Input className="mt-1.5" placeholder="e.g., Software Engineer, Analyst" /></div>
                <Button type="submit" size="lg" className="bg-gold text-primary hover:opacity-90 shadow-gold">Register for Placement Drive</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
