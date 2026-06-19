import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search, FileText } from "lucide-react";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results — Vinayak University" },
      { name: "description", content: "Check semester results and download marksheets at Vinayak University." },
      { property: "og:title", content: "Results — Vinayak University" },
      { property: "og:url", content: "/results" },
    ],
    links: [{ rel: "canonical", href: "/results" }],
  }),
  component: Results,
});

function Results() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <PageHero eyebrow="Examinations" title="Check your results" subtitle="Enter your roll number and semester to view results and download your marksheet." />

      <Section>
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1 shadow-elegant">
            <CardContent className="p-6">
              <h3 className="font-serif font-bold text-lg mb-4 flex items-center gap-2"><Search className="h-5 w-5 text-gold" /> Result Search</h3>
              <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); setShown(true); }}>
                <div><Label htmlFor="r">Roll Number</Label><Input id="r" placeholder="VU-22-CSE-018" required className="mt-1.5" /></div>
                <div>
                  <Label>Semester</Label>
                  <Select defaultValue="6"><SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>{[1,2,3,4,5,6,7,8].map((s) => <SelectItem key={s} value={String(s)}>Semester {s}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div><Label htmlFor="d">Date of Birth</Label><Input id="d" type="date" required className="mt-1.5" /></div>
                <Button type="submit" className="bg-gold text-primary hover:opacity-90 shadow-gold">View Result</Button>
              </form>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              {!shown ? (
                <div className="text-center py-16 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-3 text-muted-foreground/40" />
                  Enter your details to view results
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-serif font-bold text-xl">Aarav Sharma</h3>
                      <div className="text-sm text-muted-foreground">VU-22-CSE-018 · Semester 6 · B.Tech CSE</div>
                    </div>
                    <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Download Marksheet</Button>
                  </div>
                  <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-sm">
                      <thead className="bg-muted">
                        <tr className="text-left">
                          <th className="p-3">Subject Code</th>
                          <th className="p-3">Subject</th>
                          <th className="p-3 text-center">Credits</th>
                          <th className="p-3 text-center">Marks</th>
                          <th className="p-3 text-center">Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {[
                          ["CSE301","Data Structures & Algorithms","4","92","A+"],
                          ["CSE302","Database Management Systems","4","85","A"],
                          ["CSE303","Computer Networks","3","78","B+"],
                          ["CSE304","Operating Systems","4","88","A"],
                          ["CSE305","Software Engineering","3","94","A+"],
                          ["CSE306","Web Tech Lab","2","90","A+"],
                        ].map((r) => (
                          <tr key={r[0]}><td className="p-3 font-mono text-xs">{r[0]}</td><td className="p-3">{r[1]}</td><td className="p-3 text-center">{r[2]}</td><td className="p-3 text-center font-semibold">{r[3]}</td><td className="p-3 text-center"><span className="px-2 py-0.5 rounded bg-gold/20 text-primary font-semibold text-xs">{r[4]}</span></td></tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-muted/60 font-semibold">
                        <tr><td colSpan={2} className="p-3">SGPA</td><td colSpan={3} className="p-3 text-center text-primary text-lg">8.94</td></tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 mt-10">
          {[
            { label: "Pass Percentage", val: "94.2%" },
            { label: "Distinction (>75%)", val: "62%" },
            { label: "Results Declared", val: "12 Programs" },
          ].map((s, i) => (
            <Card key={i} className="text-center"><CardContent className="p-6">
              <div className="text-3xl font-bold font-serif text-primary">{s.val}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </CardContent></Card>
          ))}
        </div>
      </Section>
    </>
  );
}
