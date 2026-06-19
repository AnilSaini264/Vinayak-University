import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, CheckCircle2, FileText, Award } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions 2026-27 — Vinayak University" },
      { name: "description", content: "Apply to Vinayak University for 2026-27. Eligibility, fee structure, scholarships and online application." },
      { property: "og:title", content: "Admissions — Vinayak University" },
      { property: "og:url", content: "/admissions" },
    ],
    links: [{ rel: "canonical", href: "/admissions" }],
  }),
  component: Admissions,
});

const steps = [
  "Submit online application form",
  "Pay non-refundable application fee",
  "Appear for entrance test / interview",
  "Receive merit-based offer letter",
  "Confirm seat by paying tuition fee",
  "Report to campus for orientation",
];

const scholarships = [
  { name: "Vinayak Merit Scholarship", award: "Up to 100% tuition waiver", eligibility: "Top 1% in qualifying exam" },
  { name: "Sports Excellence Award", award: "50% tuition waiver", eligibility: "State/National level athletes" },
  { name: "Need-based Financial Aid", award: "Up to 75% waiver", eligibility: "Family income < ₹6 LPA" },
  { name: "Women in STEM Scholarship", award: "30% tuition waiver", eligibility: "Female students in engineering/sciences" },
];

function Admissions() {
  return (
    <>
      <PageHero eyebrow="Admissions Open" title="Begin your Vinayak journey" subtitle="Applications for 2026-27 are now open. Discover programs, scholarships and a simple, transparent admissions process.">
        <div className="flex flex-wrap gap-3">
          <Button size="lg" className="bg-gold text-primary hover:opacity-90 shadow-gold">Apply Online</Button>
          <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent"><Download className="mr-2 h-4 w-4" /> Download Prospectus</Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeader eyebrow="Process" title="A simple, 6-step admission journey" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <Card key={i} className="border-l-4 border-l-gold hover:shadow-elegant transition">
              <CardContent className="p-6 flex gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground font-serif font-bold">{i + 1}</div>
                <div className="font-medium pt-1.5">{s}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <div className="grid lg:grid-cols-2 gap-10">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-2 mb-4"><CheckCircle2 className="h-5 w-5 text-gold" /><h3 className="font-serif text-xl font-bold">Eligibility Criteria</h3></div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li><strong className="text-foreground">UG Engineering:</strong> 10+2 with PCM, minimum 60% aggregate. JEE / VUEE score required.</li>
                  <li><strong className="text-foreground">UG Other:</strong> 10+2 in any stream with 50%+ aggregate.</li>
                  <li><strong className="text-foreground">PG Management:</strong> Bachelor's 50%+ with valid CAT / MAT / VUEE-M score.</li>
                  <li><strong className="text-foreground">Law (5-yr):</strong> 10+2 50%+ with valid CLAT score.</li>
                  <li><strong className="text-foreground">PhD:</strong> Master's 55%+ with NET / GATE / entrance + interview.</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-2 mb-4"><FileText className="h-5 w-5 text-gold" /><h3 className="font-serif text-xl font-bold">Required Documents</h3></div>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                  <li>10th & 12th mark sheets and certificates</li>
                  <li>Bachelor's/Master's transcripts (for PG/PhD)</li>
                  <li>Entrance exam scorecard</li>
                  <li>Government-issued photo ID (Aadhaar/Passport)</li>
                  <li>Recent passport-size photographs (4)</li>
                  <li>Category / income certificate (if applicable)</li>
                  <li>Migration & character certificates</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>
      </section>

      <Section>
        <SectionHeader eyebrow="Funding" title="Scholarships & Financial Aid" subtitle="Vinayak awarded ₹18 Cr+ in scholarships last year." />
        <div className="grid md:grid-cols-2 gap-5">
          {scholarships.map((s) => (
            <Card key={s.name} className="hover:shadow-elegant transition border-t-4 border-t-gold">
              <CardContent className="p-6">
                <Award className="h-7 w-7 text-gold mb-3" />
                <h3 className="font-serif font-bold text-lg">{s.name}</h3>
                <div className="text-sm text-primary font-semibold mt-1">{s.award}</div>
                <div className="text-xs text-muted-foreground mt-2">{s.eligibility}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <SectionHeader eyebrow="Apply" title="Online Application Form" center={false} />
              <p className="text-muted-foreground mb-6">Fill the form below — our admissions team will reach out within 24 hours.</p>
            </div>
            <Card className="shadow-elegant">
              <CardContent className="p-6 sm:p-8">
                <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); toast.success("Application submitted! We'll be in touch within 24 hours."); }}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><Label htmlFor="fn">First Name</Label><Input id="fn" required className="mt-1.5" /></div>
                    <div><Label htmlFor="ln">Last Name</Label><Input id="ln" required className="mt-1.5" /></div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><Label htmlFor="em">Email</Label><Input id="em" type="email" required className="mt-1.5" /></div>
                    <div><Label htmlFor="ph">Phone</Label><Input id="ph" type="tel" required className="mt-1.5" /></div>
                  </div>
                  <div>
                    <Label>Program of Interest</Label>
                    <Select><SelectTrigger className="mt-1.5"><SelectValue placeholder="Select program" /></SelectTrigger>
                      <SelectContent>
                        {["Engineering","Management","Commerce","Arts","Science","Law","Education","Diploma"].map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div><Label htmlFor="msg">Message</Label><Textarea id="msg" rows={4} className="mt-1.5" placeholder="Tell us about your interests..." /></div>
                  <Button type="submit" size="lg" className="bg-gold text-primary hover:opacity-90 shadow-gold">Submit Application</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </Section>
      </section>
    </>
  );
}
