import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { Home, Trophy, BookOpen, Coffee, Music, Sparkles, Calendar, Award } from "lucide-react";
import hostel from "@/assets/hostel.jpg";
import sports from "@/assets/sports.jpg";
import library from "@/assets/library.jpg";

export const Route = createFileRoute("/campus-life")({
  head: () => ({
    meta: [
      { title: "Campus Life — Vinayak University" },
      { name: "description", content: "Hostels, sports, library, clubs, cultural festivals — discover the vibrant campus life at Vinayak." },
      { property: "og:title", content: "Campus Life — Vinayak University" },
      { property: "og:url", content: "/campus-life" },
    ],
    links: [{ rel: "canonical", href: "/campus-life" }],
  }),
  component: CampusLife,
});

const facilities = [
  { icon: Home, title: "Modern Hostels", text: "12 hostel blocks, AC & non-AC rooms, dining, 24/7 security, Wi-Fi.", img: hostel },
  { icon: Trophy, title: "Sports Complex", text: "Cricket, football, athletics track, indoor halls, swimming pool.", img: sports },
  { icon: BookOpen, title: "Central Library", text: "300K+ books, 50K e-journals, silent zones, 24/7 study halls.", img: library },
];

const clubs = ["Coding Club","Robotics Society","Debating Society","Dance Crew","Music Society","Photography Club","Entrepreneurship Cell","Literary Society","Drama Club","Eco Club"];

const events = [
  { name: "Pratibimb — Cultural Fest", date: "Annual · January", desc: "5-day extravaganza with 200+ events and celebrity nights." },
  { name: "Tech Summit", date: "Annual · March", desc: "Hackathons, workshops and industry keynotes." },
  { name: "Sportsfest", date: "Annual · November", desc: "Inter-university tournaments across 15 sports." },
  { name: "TEDxVinayak", date: "Annual · September", desc: "Ideas worth spreading from across India." },
];

function CampusLife() {
  return (
    <>
      <PageHero eyebrow="Campus" title="Where learning meets living" subtitle="Beyond classrooms, Vinayak is a 120-acre canvas of culture, sport, friendship and self-discovery." />

      <Section>
        <SectionHeader eyebrow="Facilities" title="World-class infrastructure" />
        <div className="grid md:grid-cols-3 gap-6">
          {facilities.map((f) => (
            <Card key={f.title} className="overflow-hidden group hover:shadow-elegant transition pt-0">
              <div className="h-52 overflow-hidden"><img src={f.img} alt={f.title} className="h-full w-full object-cover group-hover:scale-110 transition duration-700" loading="lazy" width={1280} height={800} /></div>
              <CardContent className="p-6">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-gold text-primary mb-3"><f.icon className="h-5 w-5" /></div>
                <h3 className="font-serif font-bold text-lg">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{f.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40">
        <Section className="!py-20">
          <div className="grid lg:grid-cols-3 gap-10">
            {[
              { icon: Coffee, title: "Dining & Cafés", items: ["Multi-cuisine food court","Vegetarian & non-veg messes","Cafés across all blocks","Late-night canteens"] },
              { icon: Music, title: "Student Clubs", items: clubs.slice(0,5) },
              { icon: Sparkles, title: "Wellness", items: ["On-campus health center","24/7 ambulance","Counseling services","Yoga & meditation"] },
            ].map((c) => (
              <Card key={c.title}>
                <CardContent className="p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground mb-4"><c.icon className="h-6 w-6" /></div>
                  <h3 className="font-serif font-bold text-lg mb-3">{c.title}</h3>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {c.items.map((i) => <li key={i}>• {i}</li>)}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </section>

      <Section>
        <SectionHeader eyebrow="Calendar" title="Signature events & festivals" />
        <div className="grid md:grid-cols-2 gap-5">
          {events.map((e) => (
            <Card key={e.name} className="hover:shadow-elegant transition border-l-4 border-l-gold">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gold mb-2"><Calendar className="h-4 w-4" />{e.date}</div>
                <h3 className="font-serif font-bold text-xl">{e.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{e.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-navy text-primary-foreground">
        <Section className="!py-20">
          <SectionHeader eyebrow="Pride" title="Student Achievements" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { stat: "240+", text: "National hackathon prizes" },
              { stat: "85", text: "Patents filed by students" },
              { stat: "12", text: "Startups incubated" },
              { stat: "45", text: "Sports medals (national)" },
            ].map((a, i) => (
              <div key={i} className="glass rounded-2xl p-6 text-center">
                <Award className="h-8 w-8 text-gold mx-auto mb-3" />
                <div className="text-3xl font-bold font-serif">{a.stat}</div>
                <div className="text-sm text-primary-foreground/75 mt-1">{a.text}</div>
              </div>
            ))}
          </div>
        </Section>
      </section>
    </>
  );
}
