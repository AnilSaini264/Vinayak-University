import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Beaker, BookOpen, Calendar, FileText, Download, GraduationCap, Microscope, Scale } from "lucide-react";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics — Vinayak University" },
      { name: "description", content: "Explore 9 faculties, 40+ departments, cutting-edge research and academic resources at Vinayak University." },
      { property: "og:title", content: "Academics — Vinayak University" },
      { property: "og:url", content: "/academics" },
    ],
    links: [{ rel: "canonical", href: "/academics" }],
  }),
  component: Academics,
});

const departments = [
  { icon: Microscope, name: "School of Engineering & Technology", dept: 8 },
  { icon: GraduationCap, name: "School of Management Studies", dept: 5 },
  { icon: Beaker, name: "School of Sciences", dept: 6 },
  { icon: BookOpen, name: "School of Humanities & Arts", dept: 7 },
  { icon: Scale, name: "School of Law", dept: 4 },
  { icon: FileText, name: "School of Commerce", dept: 3 },
  { icon: GraduationCap, name: "School of Education", dept: 3 },
  { icon: Microscope, name: "School of Pharmacy", dept: 4 },
];

const faculty = [
  { name: "Prof. Anil Sharma", dept: "Computer Science", expertise: "Artificial Intelligence" },
  { name: "Dr. Neha Kapoor", dept: "Management", expertise: "Strategy & Innovation" },
  { name: "Prof. Vikram Singh", dept: "Mechanical Engg", expertise: "Robotics" },
  { name: "Dr. Aditi Roy", dept: "Biotechnology", expertise: "Genomics" },
  { name: "Prof. Suresh Patel", dept: "Law", expertise: "Constitutional Law" },
  { name: "Dr. Priya Nair", dept: "Economics", expertise: "Behavioral Economics" },
];

const calendar = [
  { date: "Jul 15, 2026", event: "Academic session begins (Odd Semester)" },
  { date: "Aug 28, 2026", event: "Mid-semester examinations" },
  { date: "Oct 02, 2026", event: "Foundation Week" },
  { date: "Nov 25, 2026", event: "End-semester examinations" },
  { date: "Dec 20, 2026", event: "Winter break" },
];

function Academics() {
  return (
    <>
      <PageHero eyebrow="Academics" title="Rigorous. Interdisciplinary. Future-ready." subtitle="9 schools, 40+ departments, and a curriculum designed with industry and global academic partners." />

      <Section>
        <SectionHeader eyebrow="Faculties" title="Schools & Departments" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {departments.map((d, i) => (
            <Card key={i} className="hover:shadow-elegant hover:border-gold transition group">
              <CardContent className="p-6">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground mb-4 group-hover:bg-gold group-hover:text-primary transition"><d.icon className="h-6 w-6" /></div>
                <h3 className="font-serif font-bold">{d.name}</h3>
                <div className="text-xs text-muted-foreground mt-1">{d.dept} Departments</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <Tabs defaultValue="calendar">
            <SectionHeader eyebrow="Resources" title="Academic Information" />
            <TabsList className="mx-auto flex w-full max-w-2xl mb-8">
              <TabsTrigger value="calendar" className="flex-1">Calendar</TabsTrigger>
              <TabsTrigger value="exams" className="flex-1">Examinations</TabsTrigger>
              <TabsTrigger value="research" className="flex-1">Research</TabsTrigger>
              <TabsTrigger value="downloads" className="flex-1">Downloads</TabsTrigger>
            </TabsList>
            <TabsContent value="calendar">
              <Card><CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4"><Calendar className="h-5 w-5 text-gold" /><h3 className="font-serif text-xl font-bold">Academic Calendar 2026-27</h3></div>
                <div className="divide-y divide-border">
                  {calendar.map((c, i) => (
                    <div key={i} className="py-3 flex items-center justify-between gap-4">
                      <div className="text-sm font-medium">{c.event}</div>
                      <div className="text-sm text-muted-foreground shrink-0">{c.date}</div>
                    </div>
                  ))}
                </div>
              </CardContent></Card>
            </TabsContent>
            <TabsContent value="exams">
              <Card><CardContent className="p-6 space-y-3">
                <h3 className="font-serif text-xl font-bold">Examination Information</h3>
                <p className="text-muted-foreground">Semester examinations are conducted twice yearly. Mid-semester carries 30% weightage; end-semester 50%; internal assessments 20%.</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5">
                  <li>Date sheets published 30 days in advance</li>
                  <li>Online hall ticket download via Student Portal</li>
                  <li>Re-evaluation window: 15 days post-result</li>
                  <li>Grievance redressal cell available</li>
                </ul>
              </CardContent></Card>
            </TabsContent>
            <TabsContent value="research">
              <Card><CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold">Research & Innovation</h3>
                <p className="text-muted-foreground mt-2">₹120 Cr+ active research grants. 18 specialized centers. 800+ publications annually in indexed journals.</p>
                <div className="grid sm:grid-cols-3 gap-4 mt-5">
                  {[["AI & Data Science","45 active projects"],["Sustainability","28 active projects"],["Biotech & Health","32 active projects"]].map(([t,s]) => (
                    <div key={t} className="rounded-xl bg-muted p-4"><div className="font-semibold">{t}</div><div className="text-xs text-muted-foreground mt-1">{s}</div></div>
                  ))}
                </div>
              </CardContent></Card>
            </TabsContent>
            <TabsContent value="downloads">
              <Card><CardContent className="p-6 grid sm:grid-cols-2 gap-3">
                {["Academic Regulations 2026","Course Catalog","Examination Manual","Scholarship Handbook","Anti-Ragging Policy","Code of Conduct"].map((d) => (
                  <Button key={d} variant="outline" className="justify-between"><span>{d}</span><Download className="h-4 w-4" /></Button>
                ))}
              </CardContent></Card>
            </TabsContent>
          </Tabs>
        </Section>
      </section>

      <Section>
        <SectionHeader eyebrow="People" title="Faculty Directory" subtitle="A glimpse of our 1,200+ scholars across disciplines." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {faculty.map((f) => (
            <Card key={f.name} className="hover:shadow-soft transition">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold text-primary font-serif font-bold">
                  {f.name.split(" ").slice(-1)[0][0]}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold truncate">{f.name}</div>
                  <div className="text-xs text-muted-foreground">{f.dept}</div>
                  <div className="text-xs text-gold mt-1">{f.expertise}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
