import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BriefcaseBusiness, Clock, GraduationCap, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses & Programs - Vinayak University" },
      { name: "description", content: "Explore undergraduate and postgraduate programs at Vinayak University with eligibility, fees, duration and career opportunities." },
      { property: "og:title", content: "Courses - Vinayak University" },
      { property: "og:url", content: "/courses" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
  }),
  component: Courses,
});

type Course = {
  name: string;
  cat: "Undergraduate" | "Postgraduate";
  duration: string;
  eligibility: string;
  fees: string;
  desc: string;
  careers: string;
};

const allCourses: Course[] = [
  { name: "B.Tech", cat: "Undergraduate", duration: "4 Years", eligibility: "10+2 with PCM, 60%+", fees: "Rs. 1.85 L / yr", desc: "Engineering foundations with AI, robotics, data systems and industry capstones.", careers: "Software engineer, design engineer, analyst, product developer" },
  { name: "BCA", cat: "Undergraduate", duration: "3 Years", eligibility: "10+2 any stream, 50%+", fees: "Rs. 95 K / yr", desc: "Programming, web technologies, databases and modern software practice.", careers: "App developer, QA analyst, cloud support, systems associate" },
  { name: "BBA", cat: "Undergraduate", duration: "3 Years", eligibility: "10+2 any stream, 50%+", fees: "Rs. 1.40 L / yr", desc: "Business foundations, entrepreneurship, analytics and leadership studios.", careers: "Business analyst, founder, sales manager, operations executive" },
  { name: "B.Com", cat: "Undergraduate", duration: "3 Years", eligibility: "10+2 with 50%+", fees: "Rs. 85 K / yr", desc: "Accounting, finance, taxation, audit and corporate law fundamentals.", careers: "Accountant, auditor, tax associate, finance executive" },
  { name: "BA", cat: "Undergraduate", duration: "3 Years", eligibility: "10+2 with 50%+", fees: "Rs. 75 K / yr", desc: "Humanities pathways across economics, psychology, English and public policy.", careers: "Civil services, researcher, journalist, policy associate" },
  { name: "B.Sc", cat: "Undergraduate", duration: "3 Years", eligibility: "10+2 with PCM/PCB, 55%+", fees: "Rs. 1.10 L / yr", desc: "Laboratory-led study in physics, chemistry, biotechnology and data science.", careers: "Lab scientist, research assistant, data analyst, educator" },
  { name: "M.Tech", cat: "Postgraduate", duration: "2 Years", eligibility: "B.Tech / BE with 55%+", fees: "Rs. 1.65 L / yr", desc: "Advanced engineering specialization with thesis and sponsored research.", careers: "Research engineer, technical architect, R&D specialist" },
  { name: "MCA", cat: "Postgraduate", duration: "2 Years", eligibility: "Bachelor's with Math, 55%+", fees: "Rs. 1.25 L / yr", desc: "Advanced computing, cloud platforms, AI systems and software architecture.", careers: "Software architect, data engineer, cloud engineer, AI developer" },
  { name: "MBA", cat: "Postgraduate", duration: "2 Years", eligibility: "Bachelor's 50%+ with CAT/MAT/VUEE", fees: "Rs. 3.50 L / yr", desc: "Strategy, analytics, finance, marketing and global immersion projects.", careers: "Consultant, product manager, finance manager, entrepreneur" },
  { name: "M.Com", cat: "Postgraduate", duration: "2 Years", eligibility: "B.Com / equivalent, 55%+", fees: "Rs. 95 K / yr", desc: "Corporate finance, markets, accounting analytics and taxation.", careers: "Financial analyst, tax consultant, lecturer, audit specialist" },
  { name: "MA", cat: "Postgraduate", duration: "2 Years", eligibility: "Bachelor's degree, 50%+", fees: "Rs. 80 K / yr", desc: "Advanced humanities and social sciences with research dissertation.", careers: "Researcher, educator, policy analyst, communications lead" },
  { name: "M.Sc", cat: "Postgraduate", duration: "2 Years", eligibility: "B.Sc / equivalent, 55%+", fees: "Rs. 1.05 L / yr", desc: "Specialized science pathways with computational and laboratory research.", careers: "Scientist, data analyst, PhD scholar, lab manager" },
];

const cats = ["All", "Undergraduate", "Postgraduate"] as const;

function Courses() {
  const [filter, setFilter] = useState<(typeof cats)[number]>("All");
  const list = filter === "All" ? allCourses : allCourses.filter((course) => course.cat === filter);

  return (
    <>
      <PageHero eyebrow="Programs" title="Find your program. Shape your future." subtitle="Professional undergraduate and postgraduate pathways with transparent fees, modern curriculum and clear career outcomes." />

      <Section>
        <SectionHeader eyebrow="Course Finder" title="Undergraduate & Postgraduate Programs" subtitle="Every card includes duration, eligibility, fees, career opportunities and a direct application path." />
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {cats.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                filter === cat ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-gold hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((course) => (
            <Card key={course.name} className="group flex flex-col border-t-4 border-t-gold transition hover:-translate-y-1 hover:shadow-elegant">
              <CardContent className="flex h-full flex-col p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <Badge className="border-0 bg-gold/15 text-primary">{course.cat}</Badge>
                  <GraduationCap className="h-5 w-5 text-gold" />
                </div>
                <h3 className="font-serif text-2xl font-bold">{course.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{course.desc}</p>
                <div className="mt-5 space-y-2 text-sm">
                  <div className="flex gap-2 text-muted-foreground"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span><strong className="text-foreground">Duration:</strong> {course.duration}</span></div>
                  <div className="flex gap-2 text-muted-foreground"><GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span><strong className="text-foreground">Eligibility:</strong> {course.eligibility}</span></div>
                  <div className="flex gap-2 text-muted-foreground"><IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span><strong className="text-foreground">Fees:</strong> {course.fees}</span></div>
                  <div className="flex gap-2 text-muted-foreground"><BriefcaseBusiness className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span><strong className="text-foreground">Careers:</strong> {course.careers}</span></div>
                </div>
                <Link to="/admissions" className="mt-6">
                  <Button className="w-full bg-primary hover:bg-primary/90">Apply Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
