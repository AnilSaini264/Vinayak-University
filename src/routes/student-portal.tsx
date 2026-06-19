import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileText,
  LayoutDashboard,
  User,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";

export const Route = createFileRoute("/student-portal")({
  head: () => ({
    meta: [
      { title: "Student Portal - Vinayak University" },
      { name: "description", content: "Access attendance, assignments, fee payments, course materials, exam forms, results and profile from the Vinayak Student Portal." },
      { property: "og:title", content: "Student Portal - Vinayak University" },
      { property: "og:url", content: "/student-portal" },
    ],
    links: [{ rel: "canonical", href: "/student-portal" }],
  }),
  component: Portal,
});

const nav = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: CalendarDays, label: "Attendance" },
  { icon: ClipboardList, label: "Assignments" },
  { icon: BookOpen, label: "Materials" },
  { icon: CreditCard, label: "Fees" },
  { icon: FileText, label: "Exam Forms" },
  { icon: Award, label: "Results" },
  { icon: User, label: "Profile" },
];

const attendance = [
  { sub: "DSA", pct: 92 },
  { sub: "DBMS", pct: 88 },
  { sub: "Networks", pct: 79 },
  { sub: "OS", pct: 84 },
  { sub: "SE", pct: 95 },
];

const performance = [
  { sem: "S1", cgpa: 8.1 },
  { sem: "S2", cgpa: 8.3 },
  { sem: "S3", cgpa: 8.5 },
  { sem: "S4", cgpa: 8.4 },
  { sem: "S5", cgpa: 8.7 },
  { sem: "S6", cgpa: 8.74 },
];

function Portal() {
  return (
    <>
      <PageHero eyebrow="Dashboard" title="Welcome back, Aarav" subtitle="B.Tech CSE - Semester 6 - Roll No. VU-22-CSE-018" />

      <Section className="!py-12">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit rounded-xl border border-border bg-card p-3 shadow-soft lg:sticky lg:top-32">
            <div className="px-3 py-2">
              <div className="font-serif text-lg font-bold">Student Portal</div>
              <div className="text-xs text-muted-foreground">Secure academic workspace</div>
            </div>
            <div className="mt-3 grid gap-1">
              {nav.map((item, index) => (
                <button key={item.label} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${index === 0 ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          <div>
            <div className="mb-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { icon: Award, label: "CGPA", value: "8.74", sub: "+0.12 this sem" },
                { icon: CalendarDays, label: "Attendance", value: "87%", sub: "Above 75% required" },
                { icon: ClipboardList, label: "Pending Tasks", value: "3", sub: "Due this week" },
                { icon: CreditCard, label: "Fee Status", value: "Paid", sub: "Next due: Dec 15" },
              ].map((stat) => (
                <Card key={stat.label} className="transition hover:shadow-elegant">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <stat.icon className="h-5 w-5 text-gold" />
                      <Badge variant="secondary" className="text-xs">{stat.label}</Badge>
                    </div>
                    <div className="mt-3 font-serif text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{stat.sub}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardContent className="p-6">
                  <h3 className="mb-5 flex items-center gap-2 font-serif text-lg font-bold"><CalendarDays className="h-5 w-5 text-gold" /> Subject-wise Attendance</h3>
                  <div className="space-y-4">
                    {attendance.map((item) => (
                      <div key={item.sub}>
                        <div className="mb-1.5 flex justify-between text-sm">
                          <span className="font-medium">{item.sub}</span>
                          <span className="font-semibold text-primary">{item.pct}%</span>
                        </div>
                        <Progress value={item.pct} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold"><Bell className="h-5 w-5 text-gold" /> Notifications</h3>
                  <div className="space-y-3">
                    {[
                      ["Exam", "Mid-sem date sheet published"],
                      ["Assignment", "DBMS Lab 4 due tomorrow"],
                      ["Event", "Tech Summit registration open"],
                      ["Fees", "Semester 7 fees due Dec 15"],
                    ].map(([tag, text]) => (
                      <div key={text} className="flex gap-3 text-sm">
                        <Badge variant="outline" className="h-fit shrink-0">{tag}</Badge>
                        <div className="font-medium">{text}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="xl:col-span-2">
                <CardContent className="p-6">
                  <h3 className="mb-4 font-serif text-lg font-bold">CGPA Trend</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={performance}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="sem" />
                        <YAxis domain={[7.5, 9]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="cgpa" stroke="#2563EB" strokeWidth={3} dot={{ fill: "#F59E0B", strokeWidth: 2 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-4 font-serif text-lg font-bold">Weekly Learning Hours</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[{ day: "Mon", h: 4 }, { day: "Tue", h: 5 }, { day: "Wed", h: 3 }, { day: "Thu", h: 6 }, { day: "Fri", h: 5 }]}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="h" fill="#F59E0B" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="xl:col-span-2">
                <CardContent className="p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold"><ClipboardList className="h-5 w-5 text-gold" /> Active Assignments</h3>
                  <div className="divide-y divide-border">
                    {[
                      ["DBMS Lab 4 - Normalization", "Jun 19", "Pending"],
                      ["OS Project - CPU Scheduler Sim", "Jun 25", "In Progress"],
                      ["SE - Sprint 3 Report", "Jun 28", "Pending"],
                    ].map(([name, due, status]) => (
                      <div key={name} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <div className="truncate font-medium">{name}</div>
                          <div className="text-xs text-muted-foreground">Due {due}</div>
                        </div>
                        <Badge variant={status === "Pending" ? "destructive" : "secondary"}>{status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-4 font-serif text-lg font-bold">Quick Actions</h3>
                  <div className="grid gap-2">
                    <Button variant="outline" className="justify-start"><CreditCard className="mr-2 h-4 w-4 text-gold" /> Online Fee Payment</Button>
                    <Button variant="outline" className="justify-start"><BookOpen className="mr-2 h-4 w-4 text-gold" /> Course Materials</Button>
                    <Button variant="outline" className="justify-start"><FileText className="mr-2 h-4 w-4 text-gold" /> Exam Forms</Button>
                    <Link to="/results"><Button variant="outline" className="w-full justify-start"><Award className="mr-2 h-4 w-4 text-gold" /> Result Access</Button></Link>
                    <Button variant="outline" className="justify-start"><User className="mr-2 h-4 w-4 text-gold" /> Profile Management</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
